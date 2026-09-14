package services

import (
	"context"
	"fmt"
	"math/rand"
	"time"

	"github.com/google/uuid"
	"github.com/redis/go-redis/v9"
)

const gameTTL = 2 * time.Hour

type Game struct {
	ID    string
	White string
	Black string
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

func CreateGameWithPrefs(rdb *redis.Client, playerA, prefA, playerB, prefB string) (*Game, error) {
	white, black := resolveColors(playerA, prefA, playerB, prefB)

	game := &Game{
		ID:    uuid.NewString(),
		White: white,
		Black: black,
	}

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	key := fmt.Sprintf("game:%s", game.ID)
	pipe := rdb.Pipeline()
	pipe.HSet(ctx, key, map[string]interface{}{
		"white":     white,
		"black":     black,
		"status":    "active",
		"createdAt": time.Now().UTC().Format(time.RFC3339),
	})
	pipe.Expire(ctx, key, gameTTL)

	if _, err := pipe.Exec(ctx); err != nil {
		return nil, fmt.Errorf("failed to store game: %w", err)
	}

	return game, nil
}

func GetGame(rdb *redis.Client, gameID string) (*Game, error) {
	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	key := fmt.Sprintf("game:%s", gameID)
	result, err := rdb.HGetAll(ctx, key).Result()
	if err != nil {
		return nil, err
	}
	if len(result) == 0 {
		return nil, fmt.Errorf("game not found: %s", gameID)
	}

	return &Game{
		ID:    gameID,
		White: result["white"],
		Black: result["black"],
	}, nil
}
