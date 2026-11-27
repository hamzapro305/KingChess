"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { socketClient, type SocketEvent } from "@/lib/socket";

export function useSocket() {
  const { data: session } = useSession();
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const token = session?.accessToken;
    if (!token) {
      socketClient.disconnect();
      return;
    }

    const onState = (event: SocketEvent) => {
      const state = (event.payload as { state?: string })?.state;
      setIsConnected(state === "connected");
    };

    socketClient.on("connection_state", onState);
    setIsConnected(socketClient.state === "connected");
    socketClient.connect(token);

    return () => {
      socketClient.off("connection_state", onState);
    };
  }, [session?.accessToken]);

  const sendMessage = useCallback((event: Omit<SocketEvent, "from">) => {
    socketClient.send(event);
  }, []);

  return { isConnected: Boolean(session?.accessToken) && isConnected, sendMessage, socketClient };
}
