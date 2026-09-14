package routes

import (
	"log"

	"github.com/gofiber/contrib/websocket"
	"github.com/gofiber/fiber/v2"
	"github.com/hamzapro305/GoLangChatApp/src/services"
)

func webSocketRoute(app *fiber.App) {
	app.Use("/ws", func(c *fiber.Ctx) error {
		if !websocket.IsWebSocketUpgrade(c) {
			return fiber.ErrUpgradeRequired
		}

		token := c.Query("token")
		userID, email, err := services.VerifySocketToken(token)
		if err != nil {
			return c.Status(fiber.StatusUnauthorized).JSON(fiber.Map{
				"error": "unauthorized",
			})
		}

		c.Locals("userID", userID)
		c.Locals("userEmail", email)
		return c.Next()
	})

	app.Get("/ws", websocket.New(func(c *websocket.Conn) {
		userID, _ := c.Locals("userID").(string)
		if userID == "" {
			_ = c.Close()
			return
		}

		email, _ := c.Locals("userEmail").(string)
		services.SocketHubService.AddConnection(userID, email, c)
		log.Println("Socket connected for user:", userID)

		defer func() {
			services.SocketHubService.RemoveConnection(userID)
			_ = c.Close()
			log.Println("Socket disconnected for user:", userID)
		}()

		if err := c.WriteMessage(websocket.TextMessage, []byte(`{"type":"connected"}`)); err != nil {
			log.Println("Failed to send connected message:", err)
			return
		}

		for {
			messageType, msg, err := c.ReadMessage()
			if err != nil {
				log.Println("Socket read error:", err)
				break
			}

			switch messageType {
			case websocket.TextMessage:
				services.SocketHubService.HandleIncoming(userID, msg)
			case websocket.BinaryMessage:
				log.Println("Binary websocket payload ignored")
			default:
				log.Println("Unsupported websocket message type:", messageType)
			}
		}
	}))
}
