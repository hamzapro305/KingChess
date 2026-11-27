package services

import (
	"context"
	"log"
	"strings"
	"time"

	"github.com/redis/go-redis/v9"
)

const lobbyKey = "lobby:unranked"

// Stores "userID:colorPref:name" in the queue. Atomically pops or pushes.
var matchmakingScript = redis.NewScript(`
local waiting = redis.call('LPOP', KEYS[1])
if waiting then
  local sep = string.find(waiting, ":")
  local waitingID = string.sub(waiting, 1, sep - 1)
  if waitingID ~= ARGV[1] then
    return waiting
  end
  redis.call('RPUSH', KEYS[1], waiting)
  return nil
else
  redis.call('RPUSH', KEYS[1], ARGV[2])
  return nil
end
`)

type Lobby struct {
	hub *SocketHub
}

func NewLobby(hub *SocketHub) *Lobby {
	return &Lobby{hub: hub}
}

func parseLobbyEntry(entry string) (string, string, string) {
	parts := strings.SplitN(entry, ":", 3)
	if len(parts) == 3 {
		return parts[0], parts[1], parts[2]
	}
	if len(parts) == 2 {
		return parts[0], parts[1], ""
	}
	return entry, "random", ""
}

func (l *Lobby) JoinLobby(userID string, colorPref string) {
	if l.hub.redis == nil {
		log.Println("Lobby: Redis not available, cannot matchmake")
		l.hub.deliverToUser(userID, SocketEvent{
			Type:    "error",
			Payload: map[string]string{"message": "matchmaking unavailable"},
		})
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	name, _, _ := strings.Cut(l.hub.GetUserEmail(userID), "@")
	entry := userID + ":" + colorPref + ":" + name
	result, err := matchmakingScript.Run(ctx, l.hub.redis, []string{lobbyKey}, userID, entry).Result()
	if err != nil && err != redis.Nil {
		log.Println("Lobby: matchmaking script error:", err)
		l.hub.deliverToUser(userID, SocketEvent{
			Type:    "error",
			Payload: map[string]string{"message": "matchmaking failed"},
		})
		return
	}

	if result == nil || err == redis.Nil {
		log.Printf("Lobby: user %s is now waiting (pref=%s)", userID, colorPref)
		l.hub.deliverToUser(userID, SocketEvent{Type: "waiting"})
		l.hub.publish(SocketEvent{Type: "waiting", To: userID, Source: l.hub.id})
		return
	}

	opponentEntry, ok := result.(string)
	if !ok || opponentEntry == "" {
		log.Println("Lobby: unexpected matchmaking result type")
		return
	}

	opponentID, opponentPref, opponentName := parseLobbyEntry(opponentEntry)
	log.Printf("Lobby: matched %s (pref=%s) with %s (pref=%s)", userID, colorPref, opponentID, opponentPref)
	l.createMatch(userID, colorPref, name, opponentID, opponentPref, opponentName)
}

func (l *Lobby) LeaveLobby(userID string) {
	if l.hub.redis == nil {
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	// Remove any entry starting with this userID (regardless of color pref)
	entries, err := l.hub.redis.LRange(ctx, lobbyKey, 0, -1).Result()
	if err != nil {
		log.Println("Lobby: failed to scan queue:", err)
		return
	}

	for _, entry := range entries {
		entryID, _, _ := parseLobbyEntry(entry)
		if entryID == userID {
			l.hub.redis.LRem(ctx, lobbyKey, 1, entry)
			log.Printf("Lobby: user %s left the queue", userID)
			l.hub.deliverToUser(userID, SocketEvent{Type: "match_cancelled"})
			l.hub.publish(SocketEvent{Type: "match_cancelled", To: userID, Source: l.hub.id})
			return
		}
	}
}

func (l *Lobby) createMatch(playerA, prefA, nameA, playerB, prefB, nameB string) {
	game, err := CreateGameWithPrefs(l.hub.redis, playerA, prefA, nameA, playerB, prefB, nameB)
	if err != nil {
		log.Println("Lobby: failed to create game:", err)
		return
	}

	eventForA := SocketEvent{
		Type:   "match_found",
		Source: l.hub.id,
		To:     playerA,
		Payload: map[string]interface{}{
			"gameId":     game.ID,
			"color":      game.WhiteColor(playerA),
			"opponentId": playerB,
		},
	}

	eventForB := SocketEvent{
		Type:   "match_found",
		Source: l.hub.id,
		To:     playerB,
		Payload: map[string]interface{}{
			"gameId":     game.ID,
			"color":      game.WhiteColor(playerB),
			"opponentId": playerA,
		},
	}

	l.hub.deliverToUser(playerA, eventForA)
	l.hub.publish(eventForA)

	l.hub.deliverToUser(playerB, eventForB)
	l.hub.publish(eventForB)
}
