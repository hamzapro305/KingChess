package services

import (
	"encoding/json"
	"errors"
	"testing"

	"github.com/notnil/chess"
)

func newTestGame() Game {
	return Game{
		White: "white-player", Black: "black-player", Turn: "white",
		FEN: chess.NewGame().FEN(), WhiteMS: initialClockMS, BlackMS: initialClockMS,
		TurnStartedAt: 1000,
	}
}

func TestGameRestoresPositionAndClock(t *testing.T) {
	game := newTestGame()
	if _, err := game.apply(game.Black, 1500, gameCommand{kind: "game_move", move: "e7e5"}); !errors.Is(err, errInvalidMove) {
		t.Fatalf("wrong turn: %v", err)
	}
	if _, err := game.apply(game.White, 1500, gameCommand{kind: "game_move", move: "e2e5"}); !errors.Is(err, errInvalidMove) {
		t.Fatalf("illegal move: %v", err)
	}
	if changed, err := game.apply(game.White, 2500, gameCommand{kind: "game_move", move: "e2e4"}); err != nil || !changed {
		t.Fatalf("legal move: changed=%v, err=%v", changed, err)
	}
	data, err := json.Marshal(game)
	if err != nil {
		t.Fatal(err)
	}
	var restored Game
	if err := json.Unmarshal(data, &restored); err != nil {
		t.Fatal(err)
	}
	if restored.Moves[0].SAN != "e4" || restored.FEN != game.FEN || restored.WhiteMS != initialClockMS-1500 || restored.TurnStartedAt != 2500 {
		t.Fatalf("incorrect restored state: %+v", restored)
	}
	if _, err := restored.apply(game.Black, 3000, gameCommand{kind: "game_move", move: "e7e5"}); !errors.Is(err, errInvalidMove) {
		t.Fatalf("stale move: %v", err)
	}
	if _, err := restored.apply(game.Black, 3000, gameCommand{kind: "game_move", move: "e7e5", ply: 1}); err != nil {
		t.Fatal(err)
	}
	if restored.BlackMS != initialClockMS-500 || restored.Turn != "white" || restored.Moves[1].SAN != "e5" {
		t.Fatalf("incorrect resumed state: %+v", restored)
	}
}

func TestGamePersistsTerminalResults(t *testing.T) {
	t.Run("timeout beats a late move", func(t *testing.T) {
		game := newTestGame()
		game.WhiteMS = 300
		if _, err := game.apply(game.White, 1500, gameCommand{kind: "game_move", move: "e2e4"}); err != nil {
			t.Fatal(err)
		}
		if game.Result != "timeout" || game.Winner != game.Black || game.FinishedAt != 1300 || len(game.Moves) != 0 {
			t.Fatalf("incorrect timeout state: %+v", game)
		}
	})
	t.Run("only an opponent can accept a draw", func(t *testing.T) {
		game := newTestGame()
		if _, err := game.apply(game.White, 1200, gameCommand{kind: "draw_offer"}); err != nil {
			t.Fatal(err)
		}
		if _, err := game.apply(game.White, 1400, gameCommand{kind: "draw_accept"}); !errors.Is(err, errInvalidDraw) {
			t.Fatalf("self-accepted draw: %v", err)
		}
		if _, err := game.apply(game.Black, 1600, gameCommand{kind: "draw_accept"}); err != nil {
			t.Fatal(err)
		}
		if game.Result != "draw" || game.WhiteMS != initialClockMS-600 || game.DrawOfferedBy != "" {
			t.Fatalf("incorrect drawn state: %+v", game)
		}
	})
	t.Run("checkmate", func(t *testing.T) {
		game := newTestGame()
		for ply, move := range []string{"f2f3", "e7e5", "g2g4", "d8h4"} {
			userID := []string{game.White, game.Black}[ply%2]
			if _, err := game.apply(userID, 1500+int64(ply)*100, gameCommand{kind: "game_move", move: move, ply: ply}); err != nil {
				t.Fatal(err)
			}
		}
		if game.Result != "checkmate" || game.Winner != game.Black || game.Moves[3].SAN != "Qh4#" {
			t.Fatalf("incorrect checkmate state: %+v", game)
		}
	})
}
