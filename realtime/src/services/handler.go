package services

import (
	"errors"
	"log"
	"math"

	"github.com/google/uuid"
)

func (h *SocketHub) RouteEvent(userID string, event SocketEvent) {
	switch event.Type {
	case "find_match":
		colorPref := "random"
		if payload, ok := event.Payload.(map[string]interface{}); ok {
			if c, ok := payload["color"].(string); ok && (c == "white" || c == "black" || c == "random") {
				colorPref = c
			}
		}
		h.lobby.JoinLobby(userID, colorPref)

	case "cancel_match":
		h.lobby.LeaveLobby(userID)

	case "game_sync", "game_move", "game_resign", "draw_offer", "draw_accept", "draw_decline":
		h.handleGameCommand(userID, event)
	}
}

func (h *SocketHub) handleGameCommand(userID string, event SocketEvent) {
	payload, _ := event.Payload.(map[string]interface{})
	gameID, _ := payload["gameId"].(string)
	sendError := func(message string) {
		h.deliverToUser(userID, SocketEvent{
			Type:    "game_error",
			Payload: map[string]string{"gameId": gameID, "message": message},
		})
	}
	if _, err := uuid.Parse(gameID); err != nil {
		sendError("Game unavailable")
		return
	}
	if h.redis == nil {
		sendError("Game service unavailable")
		return
	}
	cmd := gameCommand{kind: event.Type, ply: -1}
	if event.Type == "game_move" {
		from, _ := payload["from"].(string)
		to, _ := payload["to"].(string)
		promotion, _ := payload["promotion"].(string)
		if len(from) == 2 && len(to) == 2 && len(promotion) <= 1 {
			cmd.move = from + to + promotion
		}
		if ply, ok := payload["ply"].(float64); ok && ply >= 0 && ply <= math.MaxInt32 && math.Trunc(ply) == ply {
			cmd.ply = int(ply)
		}
	}
	game, now, changed, err := updateGame(h.redis, gameID, userID, cmd)
	if err != nil {
		switch {
		case errors.Is(err, errGameUnavailable), errors.Is(err, errGameFinished),
			errors.Is(err, errInvalidMove), errors.Is(err, errInvalidDraw):
			sendError(err.Error())
		default:
			log.Printf("Could not load or update game %s: %v", gameID, err)
			sendError("Game service unavailable")
		}
		return
	}
	if !changed {
		h.deliverToUser(userID, h.gameSnapshot(game, userID, now))
		return
	}
	for _, player := range []string{game.White, game.Black} {
		snapshot := h.gameSnapshot(game, player, now)
		h.deliverToUser(player, snapshot)
		h.publish(snapshot)
	}
}

func (h *SocketHub) gameSnapshot(game *Game, userID string, now int64) SocketEvent {
	opponentID, opponentName := game.White, game.WhiteName
	if userID == game.White {
		opponentID, opponentName = game.Black, game.BlackName
	}
	whiteMS, blackMS := game.WhiteMS, game.BlackMS
	if game.Result == "" {
		elapsed := max(int64(0), now-game.TurnStartedAt)
		if game.Turn == "white" {
			whiteMS = max(int64(0), whiteMS-elapsed)
		} else {
			blackMS = max(int64(0), blackMS-elapsed)
		}
	}
	drawOffer := "none"
	if game.DrawOfferedBy == userID {
		drawOffer = "sent"
	} else if game.DrawOfferedBy != "" {
		drawOffer = "received"
	}
	result := game.Result
	switch result {
	case "checkmate", "timeout":
		if game.Winner == userID {
			result += "_win"
		}
	case "resigned":
		if game.Winner == userID {
			result = "opponent_resigned"
		}
	}
	return SocketEvent{
		Type: "game_state", To: userID, Source: h.id,
		Payload: map[string]interface{}{
			"gameId": game.ID, "myColor": game.WhiteColor(userID),
			"opponentId": opponentID, "opponentName": opponentName,
			"fen": game.FEN, "moves": game.Moves, "drawOffer": drawOffer, "result": result,
			"revision": game.Revision, "serverTime": now, "turn": game.Turn,
			"whiteMs": whiteMS, "blackMs": blackMS,
		},
	}
}
