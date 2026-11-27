## Database Arch  📸

![chat-app](https://github.com/hamzapro305/GoLangChatApp/blob/main/assets/ChatAppClasses.jpg)

## WebSocket authentication

Realtime forwards the access token from the WebSocket handshake to the backend's
guarded `GET /auth/verify` endpoint. The backend returns the authenticated user
ID and email. Realtime requires that response before upgrading the connection.

Set `BACKEND_URL` in the realtime environment to the same backend address used
by the web server. If your backend's `PORT` is `3002`, set
`BACKEND_URL=http://127.0.0.1:3002` in `realtime/.env` and start realtime
from the `realtime` directory so it loads that file. The default address is
`http://127.0.0.1:4000`. Keep `JWT_SECRET` in the backend environment.

## Live game state

Set `REDIS_ADDR` to a Redis URL or a `host:port` address.

Redis stores each online game's position, move history, player colors, clock
balances, turn start time, draw offer, and result. Keep the game URL when
refreshing or reconnecting. The authenticated player receives the latest state
for that game and the active clock accounts for time spent away.

Online games currently use ten minutes per player. Game state is retained for
two hours from creation or the latest change. Matches created before game state
was stored in Redis cannot restore their old position or clock.
