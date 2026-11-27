package services

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"math/rand"
	"regexp"
	"time"

	"github.com/google/uuid"
	"github.com/notnil/chess"
	"github.com/redis/go-redis/v9"
)

const gameTTL = 2 * time.Hour
const initialClockMS = int64(10 * time.Minute / time.Millisecond)

var (
	errGameUnavailable = errors.New("game unavailable")
	errGameFinished    = errors.New("game has finished")
	errInvalidMove     = errors.New("invalid move or out-of-date position")
	errInvalidDraw     = errors.New("no applicable draw offer")
	uciMove            = regexp.MustCompile("^[a-h][1-8][a-h][1-8][qrbn]?$")
)

type GameMove struct {
	UCI string `json:"uci"`
	SAN string `json:"san"`
	At  int64  `json:"at"`
}

type Game struct {
	ID            string     `json:"gameId"`
	White         string     `json:"white"`
	Black         string     `json:"black"`
	WhiteName     string     `json:"whiteName"`
	BlackName     string     `json:"blackName"`
	FEN           string     `json:"fen"`
	Moves         []GameMove `json:"moves"`
	Turn          string     `json:"turn"`
	WhiteMS       int64      `json:"whiteMs"`
	BlackMS       int64      `json:"blackMs"`
	TurnStartedAt int64      `json:"turnStartedAt"`
	CreatedAt     int64      `json:"createdAt"`
	FinishedAt    int64      `json:"finishedAt,omitempty"`
	Revision      int64      `json:"revision"`
	Result        string     `json:"result"`
	Winner        string     `json:"winner"`
	DrawOfferedBy string     `json:"drawOfferedBy"`
}

func (g *Game) WhiteColor(playerID string) string {
	if playerID == g.White {
		return "white"
	}
	return "black"
}

func resolveColors(playerA, prefA, playerB, prefB string) (white, black string) {
	switch {
	case prefA == "white" && prefB != "white":
		return playerA, playerB
	case prefB == "white" && prefA != "white":
		return playerB, playerA
	case prefA == "black" && prefB != "black":
		return playerB, playerA
	case prefB == "black" && prefA != "black":
		return playerA, playerB
	default:
		if rand.Intn(2) == 0 {
			return playerA, playerB
		}
		return playerB, playerA
	}
}

func gameKey(id string) string { return "game:state:" + id }

func CreateGameWithPrefs(rdb *redis.Client, playerA, prefA, nameA, playerB, prefB, nameB string) (*Game, error) {
	white, black := resolveColors(playerA, prefA, playerB, prefB)
	whiteName, blackName := nameA, nameB
	if white == playerB {
		whiteName, blackName = nameB, nameA
	}
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	now, err := rdb.Time(ctx).Result()
	if err != nil {
		return nil, err
	}
	game := &Game{
		ID: uuid.NewString(), White: white, Black: black, WhiteName: whiteName, BlackName: blackName,
		FEN: chess.NewGame().FEN(), Moves: []GameMove{}, Turn: "white",
		WhiteMS: initialClockMS, BlackMS: initialClockMS,
		TurnStartedAt: now.UnixMilli(), CreatedAt: now.UnixMilli(),
	}
	data, err := json.Marshal(game)
	if err != nil {
		return nil, err
	}
	if err := rdb.Set(ctx, gameKey(game.ID), data, gameTTL).Err(); err != nil {
		return nil, err
	}
	return game, nil
}

type gameCommand struct {
	kind string
	move string
	ply  int
}

func (g *Game) activeClock() *int64 {
	if g.Turn == "white" {
		return &g.WhiteMS
	}
	return &g.BlackMS
}

func (g *Game) finish(result, winner string, now int64) {
	g.Result, g.Winner, g.DrawOfferedBy = result, winner, ""
	g.FinishedAt = now
}

func (g *Game) apply(userID string, now int64, cmd gameCommand) (bool, error) {
	if g.Result != "" {
		if cmd.kind == "game_sync" {
			return false, nil
		}
		return false, errGameFinished
	}

	clock := g.activeClock()
	elapsed := max(int64(0), now-g.TurnStartedAt)
	if elapsed >= *clock {
		expiredAt := g.TurnStartedAt + *clock
		*clock = 0
		winner := g.Black
		if g.Turn == "black" {
			winner = g.White
		}
		g.finish("timeout", winner, expiredAt)
		return true, nil
	}

	opponent := g.White
	if userID == g.White {
		opponent = g.Black
	}
	switch cmd.kind {
	case "game_sync":
		return false, nil
	case "game_move":
		if g.WhiteColor(userID) != g.Turn || cmd.ply != len(g.Moves) || !uciMove.MatchString(cmd.move) {
			return false, errInvalidMove
		}
		if err := g.play(cmd.move, now); err != nil {
			return false, err
		}
		*clock -= elapsed
		g.Turn = g.WhiteColor(opponent)
		g.TurnStartedAt = now
		if g.DrawOfferedBy == opponent {
			g.DrawOfferedBy = ""
		}
	case "game_resign":
		*clock -= elapsed
		g.finish("resigned", opponent, now)
	case "draw_offer":
		if g.DrawOfferedBy != "" {
			return false, errInvalidDraw
		}
		g.DrawOfferedBy = userID
	case "draw_accept", "draw_decline":
		if g.DrawOfferedBy != opponent {
			return false, errInvalidDraw
		}
		g.DrawOfferedBy = ""
		if cmd.kind == "draw_accept" {
			*clock -= elapsed
			g.finish("draw", "", now)
		}
	}
	return true, nil
}

func (g *Game) play(move string, now int64) error {
	board := chess.NewGame(chess.UseNotation(chess.UCINotation{}))
	for _, previous := range g.Moves {
		if err := board.MoveStr(previous.UCI); err != nil {
			return fmt.Errorf("invalid stored move: %w", err)
		}
	}
	before := board.Position()
	if err := board.MoveStr(move); err != nil {
		return errInvalidMove
	}
	played := board.Moves()
	san := chess.AlgebraicNotation{}.Encode(before, played[len(played)-1])
	g.Moves = append(g.Moves, GameMove{UCI: move, SAN: san, At: now})
	g.FEN = board.FEN()
	switch board.Outcome() {
	case chess.WhiteWon:
		g.finish("checkmate", g.White, now)
	case chess.BlackWon:
		g.finish("checkmate", g.Black, now)
	case chess.Draw:
		result := "board_draw"
		if board.Method() == chess.Stalemate {
			result = "stalemate"
		}
		g.finish(result, "", now)
	}
	return nil
}

// Redis WATCH makes validation and writes retry against the newest state when
// multiple realtime instances process actions for the same game.
func updateGame(rdb *redis.Client, gameID, userID string, cmd gameCommand) (*Game, int64, bool, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 4*time.Second)
	defer cancel()

	key := gameKey(gameID)
	for range 8 {
		var game Game
		var now int64
		var changed bool
		err := rdb.Watch(ctx, func(tx *redis.Tx) error {
			data, err := tx.Get(ctx, key).Bytes()
			if errors.Is(err, redis.Nil) {
				return errGameUnavailable
			}
			if err != nil {
				return err
			}
			if err := json.Unmarshal(data, &game); err != nil {
				return err
			}
			if userID != game.White && userID != game.Black {
				return errGameUnavailable
			}
			serverTime, err := tx.Time(ctx).Result()
			if err != nil {
				return err
			}
			now = serverTime.UnixMilli()
			changed, err = game.apply(userID, now, cmd)
			if err != nil || !changed {
				return err
			}
			game.Revision++
			data, err = json.Marshal(&game)
			if err != nil {
				return err
			}
			_, err = tx.TxPipelined(ctx, func(pipe redis.Pipeliner) error {
				pipe.Set(ctx, key, data, gameTTL)
				return nil
			})
			return err
		}, key)
		if !errors.Is(err, redis.TxFailedErr) {
			return &game, now, changed, err
		}
	}
	return nil, 0, false, redis.TxFailedErr
}
