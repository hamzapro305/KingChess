type SocketEvent = {
  type: string;
  from?: string;
  to?: string;
  payload?: Record<string, unknown>;
};

type EventHandler = (event: SocketEvent) => void;

class SocketClient {
  private ws: WebSocket | null = null;
  private listeners = new Map<string, Set<EventHandler>>();
  private token: string | null = null;
  private reconnectDelay = 1000;
  private maxReconnectDelay = 30000;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private intentionallyClosed = false;

  state: "disconnected" | "connecting" | "connected" = "disconnected";

  connect(token: string) {
    if (this.token === token && (this.ws?.readyState === WebSocket.OPEN || this.ws?.readyState === WebSocket.CONNECTING)) return;

    this.token = token;
    this.intentionallyClosed = false;
    this.reconnectDelay = 1000;
    this.doConnect();
  }

  disconnect() {
    this.intentionallyClosed = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.ws?.close();
    this.ws = null;
    this.state = "disconnected";
    this.emit({ type: "connection_state", payload: { state: "disconnected" } });
  }

  send(event: Omit<SocketEvent, "from">) {
    if (this.ws?.readyState !== WebSocket.OPEN) return;
    this.ws.send(JSON.stringify(event));
  }

  on(type: string, handler: EventHandler) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type)!.add(handler);
  }

  off(type: string, handler: EventHandler) {
    this.listeners.get(type)?.delete(handler);
  }

  private doConnect() {
    if (!this.token) return;

    this.ws?.close();

    const wsUrl = `${process.env.NEXT_PUBLIC_WS_URL ?? "ws://localhost:3001"}/ws?token=${this.token}`;
    this.state = "connecting";
    const ws = new WebSocket(wsUrl);
    this.ws = ws;

    ws.onopen = () => {
      if (this.ws !== ws) return;
      this.state = "connected";
      this.reconnectDelay = 1000;
      this.emit({ type: "connection_state", payload: { state: "connected" } });
    };

    ws.onmessage = (e) => {
      if (this.ws !== ws) return;
      try {
        const event: SocketEvent = JSON.parse(e.data);
        this.emit(event);
      } catch {
        // ignore malformed messages
      }
    };

    ws.onclose = () => {
      if (this.ws !== ws) return;
      this.state = "disconnected";
      this.emit({ type: "connection_state", payload: { state: "disconnected" } });
      if (!this.intentionallyClosed) this.scheduleReconnect();
    };

    ws.onerror = () => {
      ws.close();
    };
  }

  private scheduleReconnect() {
    if (this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.doConnect();
    }, this.reconnectDelay);
    this.reconnectDelay = Math.min(this.reconnectDelay * 2, this.maxReconnectDelay);
  }

  private emit(event: SocketEvent) {
    this.listeners.get(event.type)?.forEach((h) => h(event));
    this.listeners.get("*")?.forEach((h) => h(event));
  }
}

export const socketClient = new SocketClient();
export type { SocketEvent, EventHandler };
