package services

import (
	"fmt"
	"log"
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

	case "game_move":
		h.handleGameMove(userID, event)

	case "game_resign":
		h.handleGameResign(userID, event)

	case "draw_offer", "draw_accept", "draw_decline":
		h.handleDrawEvent(userID, event)

	default:
		event.From = userID
		event.Source = h.id

		if event.To != "" {
			h.publish(event)
			h.deliverToUser(event.To, event)
			return
		}

		h.broadcastToAll(event)
		h.publish(event)
	}

	log.Printf("Routed event type=%s from user=%s", event.Type, userID)
}

func (h *SocketHub) handleGameMove(userID string, event SocketEvent) {
	payload, ok := event.Payload.(map[string]interface{})
	if !ok {
		return
	}

	gameID, _ := payload["gameId"].(string)
	if gameID == "" || h.redis == nil {
		return
	}

	game, err := GetGame(h.redis, gameID)
	if err != nil {
		log.Println("game_move: game not found:", err)
		return
	}

	var opponentID string
	if game.White == userID {
		opponentID = game.Black
	} else if game.Black == userID {
		opponentID = game.White
	} else {
		log.Println("game_move: user not in game:", userID)
		return
	}

	moveEvent := SocketEvent{
		Type:   "game_move",
		From:   userID,
		To:     opponentID,
		Source: h.id,
		Payload: map[string]interface{}{
			"gameId": gameID,
			"from":   payload["from"],
			"to":     payload["to"],
			"fen":    payload["fen"],
		},
	}

	h.deliverToUser(opponentID, moveEvent)
	h.publish(moveEvent)
}

func (h *SocketHub) handleGameResign(userID string, event SocketEvent) {
	payload, ok := event.Payload.(map[string]interface{})
	if !ok {
		return
	}

	gameID, _ := payload["gameId"].(string)
	if gameID == "" || h.redis == nil {
		return
	}

	game, err := GetGame(h.redis, gameID)
	if err != nil {
		log.Println("game_resign: game not found:", err)
		return
	}

	var opponentID string
	if game.White == userID {
		opponentID = game.Black
	} else if game.Black == userID {
		opponentID = game.White
	} else {
		return
	}

	resignEvent := SocketEvent{
		Type:   "game_resign",
		From:   userID,
		To:     opponentID,
		Source: h.id,
		Payload: map[string]interface{}{
			"gameId":     gameID,
			"resignedBy": userID,
		},
	}

	h.deliverToUser(opponentID, resignEvent)
	h.publish(resignEvent)

	h.deliverToUser(userID, SocketEvent{
		Type:   "game_over",
		Source: h.id,
		Payload: map[string]interface{}{
			"gameId": gameID,
			"result": "resigned",
			"winner": opponentID,
		},
	})
	h.deliverToUser(opponentID, SocketEvent{
		Type:   "game_over",
		From:   userID,
		To:     opponentID,
		Source: h.id,
		Payload: map[string]interface{}{
			"gameId": gameID,
			"result": "opponent_resigned",
			"winner": opponentID,
		},
	})
	h.publish(SocketEvent{
		Type:   "game_over",
		To:     opponentID,
		Source: h.id,
		Payload: map[string]interface{}{
			"gameId": gameID,
			"result": "opponent_resigned",
			"winner": opponentID,
		},
	})
}

func (h *SocketHub) getOpponent(userID string, payload map[string]interface{}) (string, string, error) {
	gameID, _ := payload["gameId"].(string)
	if gameID == "" || h.redis == nil {
		return "", "", fmt.Errorf("missing gameId or redis")
	}

	game, err := GetGame(h.redis, gameID)
	if err != nil {
		return "", "", err
	}

	if game.White == userID {
		return game.Black, gameID, nil
	} else if game.Black == userID {
		return game.White, gameID, nil
	}
	return "", "", fmt.Errorf("user not in game")
}

func (h *SocketHub) handleDrawEvent(userID string, event SocketEvent) {
	payload, ok := event.Payload.(map[string]interface{})
	if !ok {
		return
	}

	opponentID, gameID, err := h.getOpponent(userID, payload)
	if err != nil {
		log.Printf("draw event: %v", err)
		return
	}

	switch event.Type {
	case "draw_offer":
		// Send draw_offer to the recipient only
		h.deliverToUser(opponentID, SocketEvent{
			Type:   "draw_offer",
			From:   userID,
			To:     opponentID,
			Source: h.id,
			Payload: map[string]interface{}{
				"gameId": gameID,
			},
		})
		h.publish(SocketEvent{
			Type:   "draw_offer",
			From:   userID,
			To:     opponentID,
			Source: h.id,
			Payload: map[string]interface{}{
				"gameId": gameID,
			},
		})

		// Confirm to sender that offer was sent
		h.deliverToUser(userID, SocketEvent{
			Type:   "draw_offer_sent",
			Source: h.id,
			Payload: map[string]interface{}{
				"gameId": gameID,
			},
		})

	case "draw_decline":
		// Notify offerer that draw was declined
		h.deliverToUser(opponentID, SocketEvent{
			Type:   "draw_declined",
			From:   userID,
			To:     opponentID,
			Source: h.id,
			Payload: map[string]interface{}{
				"gameId": gameID,
			},
		})
		h.publish(SocketEvent{
			Type:   "draw_declined",
			From:   userID,
			To:     opponentID,
			Source: h.id,
			Payload: map[string]interface{}{
				"gameId": gameID,
			},
		})

		// Confirm to decliner that their decline went through
		h.deliverToUser(userID, SocketEvent{
			Type:   "draw_decline_confirmed",
			Source: h.id,
			Payload: map[string]interface{}{
				"gameId": gameID,
			},
		})

	case "draw_accept":
		// Both get game_over with result draw
		gameOverPayload := map[string]interface{}{
			"gameId": gameID,
			"result": "draw",
		}

		h.deliverToUser(userID, SocketEvent{
			Type:    "game_over",
			Source:  h.id,
			Payload: gameOverPayload,
		})
		h.deliverToUser(opponentID, SocketEvent{
			Type:    "game_over",
			To:      opponentID,
			Source:  h.id,
			Payload: gameOverPayload,
		})
		h.publish(SocketEvent{
			Type:    "game_over",
			To:      opponentID,
			Source:  h.id,
			Payload: gameOverPayload,
		})
	}
}
