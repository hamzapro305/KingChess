package services

import (
	"context"
	"encoding/json"
	"errors"
	"log"
	"os"
	"strings"
	"time"

	"github.com/redis/go-redis/v9"
)

func socketRedisOptions(addr string) (*redis.Options, error) {
	addr = strings.TrimSpace(addr)
	if addr == "" {
		addr = "localhost:6379"
	}
	if strings.Contains(addr, "://") {
		options, err := redis.ParseURL(addr)
		if err != nil {
			return nil, errors.New("invalid REDIS_ADDR URL")
		}
		return options, nil
	}
	return &redis.Options{Addr: addr}, nil
}

func newSocketRedisClient() (*redis.Client, error) {
	options, err := socketRedisOptions(os.Getenv("REDIS_ADDR"))
	if err != nil {
		return nil, err
	}
	return redis.NewClient(options), nil
}

func (h *SocketHub) publish(event SocketEvent) {
	if h.redis == nil {
		return
	}

	payload, err := json.Marshal(event)
	if err != nil {
		log.Println("Failed to marshal socket event for Redis:", err)
		return
	}

	ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)
	defer cancel()

	if err := h.redis.Publish(ctx, h.channel, payload).Err(); err != nil {
		log.Println("Failed to publish socket event to Redis:", err)
	}
}

func (h *SocketHub) handleRedisEvent(payload string) {
	var event SocketEvent
	if err := json.Unmarshal([]byte(payload), &event); err != nil {
		log.Println("Invalid Redis socket payload:", err)
		return
	}
	if event.Source == h.id {
		return
	}
	if event.To != "" {
		h.deliverToUser(event.To, event)
		return
	}
	h.broadcastToAll(event)
}

func (h *SocketHub) consumeRedis() {
	ctx := context.Background()
	pubsub := h.redis.Subscribe(ctx, h.channel)
	defer pubsub.Close()

	for msg := range pubsub.Channel() {
		h.handleRedisEvent(msg.Payload)
	}
}
