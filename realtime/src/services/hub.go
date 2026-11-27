package services

import (
	"context"
	"encoding/json"
	"log"
	"os"
	"sync"
	"time"

	"github.com/gofiber/contrib/websocket"
	"github.com/google/uuid"
)

func NewSocketHub() (*SocketHub, error) {
	channel := os.Getenv("REDIS_SOCKET_CHANNEL")
	if channel == "" {
		channel = "socket:events"
	}

	client, err := newSocketRedisClient()
	if err != nil {
		return nil, err
	}
	hub := &SocketHub{
		clients: make(map[string]map[*websocket.Conn]*UserConnection),
		channel: channel,
		id:      uuid.NewString(),
		redis:   client,
	}
	hub.lobby = NewLobby(hub)

	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := hub.redis.Ping(ctx).Err(); err != nil {
		log.Printf("Redis not available at startup at %s: %v", hub.redis.Options().Addr, err)
	}

	go hub.consumeRedis()
	return hub, nil
}

func (h *SocketHub) AddConnection(userID string, email string, conn *websocket.Conn) {
	if userID == "" {
		return
	}

	h.mu.Lock()
	defer h.mu.Unlock()
	if h.clients[userID] == nil {
		h.clients[userID] = make(map[*websocket.Conn]*UserConnection)
	}
	h.clients[userID][conn] = &UserConnection{Conn: conn, Mu: &sync.Mutex{}, Email: email}
}

func (h *SocketHub) GetUserEmail(userID string) string {
	h.mu.RLock()
	defer h.mu.RUnlock()
	for _, client := range h.clients[userID] {
		return client.Email
	}
	return ""
}

func (h *SocketHub) RemoveConnection(userID string, conn *websocket.Conn) {
	h.mu.Lock()
	connections := h.clients[userID]
	if _, ok := connections[conn]; !ok {
		h.mu.Unlock()
		return
	}
	delete(connections, conn)
	if len(connections) > 0 {
		h.mu.Unlock()
		return
	}
	delete(h.clients, userID)
	h.mu.Unlock()
	h.lobby.LeaveLobby(userID)
}

func parseSocketEvent(raw []byte) (SocketEvent, error) {
	var event SocketEvent
	if err := json.Unmarshal(raw, &event); err != nil {
		return SocketEvent{}, err
	}
	if event.Type == "" {
		event.Type = "message"
	}
	return event, nil
}

func marshalSocketEvent(event SocketEvent) ([]byte, error) {
	return json.Marshal(event)
}

func (h *SocketHub) writeSocketEvent(conn *websocket.Conn, event SocketEvent) {
	payload, err := marshalSocketEvent(event)
	if err != nil {
		log.Println("Failed to marshal socket event:", err)
		return
	}

	if err := conn.WriteMessage(websocket.TextMessage, payload); err != nil {
		log.Println("Failed to write socket event:", err)
	}
}

func (h *SocketHub) HandleIncoming(userID string, raw []byte) {
	event, err := parseSocketEvent(raw)
	if err != nil {
		log.Println("Invalid websocket payload:", err)
		return
	}

	h.RouteEvent(userID, event)
}

func (h *SocketHub) getClientsSnapshot() []*UserConnection {
	h.mu.RLock()
	defer h.mu.RUnlock()

	clients := make([]*UserConnection, 0, len(h.clients))
	for _, connections := range h.clients {
		for _, client := range connections {
			clients = append(clients, client)
		}
	}
	return clients
}

func (h *SocketHub) broadcastToAll(event SocketEvent) {
	for _, client := range h.getClientsSnapshot() {
		client.Mu.Lock()
		h.writeSocketEvent(client.Conn, event)
		client.Mu.Unlock()
	}
}

func (h *SocketHub) deliverToUser(userID string, event SocketEvent) {
	h.mu.RLock()
	connections := h.clients[userID]
	clients := make([]*UserConnection, 0, len(connections))
	for _, client := range connections {
		clients = append(clients, client)
	}
	h.mu.RUnlock()
	for _, client := range clients {
		client.Mu.Lock()
		h.writeSocketEvent(client.Conn, event)
		client.Mu.Unlock()
	}
}
