"use client";

import { useEffect, useState, useCallback } from "react";
import { useSocket } from "./useSocket";
import { socketClient, type SocketEvent } from "@/lib/socket";

export type LobbyStatus = "idle" | "searching" | "matched";
export type ColorPreference = "white" | "black" | "random";

export type MatchData = {
  gameId: string;
  color: "white" | "black";
  opponentId: string;
  opponentEmail?: string;
};

export function useLobby() {
  const { isConnected, sendMessage } = useSocket();
  const [status, setStatus] = useState<LobbyStatus>("idle");
  const [matchData, setMatchData] = useState<MatchData | null>(null);

  useEffect(() => {
    const onWaiting = () => setStatus("searching");

    const onMatchFound = (event: SocketEvent) => {
      const payload = event.payload as MatchData | undefined;
      if (payload?.gameId) {
        setMatchData(payload);
        setStatus("matched");
      }
    };

    const onCancelled = () => {
      setStatus("idle");
      setMatchData(null);
    };

    socketClient.on("waiting", onWaiting);
    socketClient.on("match_found", onMatchFound);
    socketClient.on("match_cancelled", onCancelled);

    return () => {
      socketClient.off("waiting", onWaiting);
      socketClient.off("match_found", onMatchFound);
      socketClient.off("match_cancelled", onCancelled);
    };
  }, []);

  const findMatch = useCallback((color: ColorPreference = "random") => {
    if (!isConnected) return;
    setStatus("searching");
    sendMessage({ type: "find_match", payload: { color } });
  }, [isConnected, sendMessage]);

  const cancelMatch = useCallback(() => {
    sendMessage({ type: "cancel_match" });
    setStatus("idle");
    setMatchData(null);
  }, [sendMessage]);

  return { status, matchData, findMatch, cancelMatch, isConnected };
}
