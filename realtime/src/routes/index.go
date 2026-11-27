package routes

import (
	"github.com/gofiber/fiber/v2"
	"github.com/hamzapro305/GoLangChatApp/src/services"
)

func SetupRoutes(app *fiber.App, hub *services.SocketHub) {
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":  "ok",
			"service": "socket",
		})
	})

	webSocketRoute(app, hub)
}
