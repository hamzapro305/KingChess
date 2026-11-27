"use client";

import { useEffect, useCallback, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/Redux/Hooks";
import { CHESS_ACTIONS, type OnlineGame } from "@/Redux/slices/ChessSlice";
import { useSocket } from "./useSocket";
import { socketClient, type SocketEvent } from "@/lib/socket";
import { onMoveMade } from "@/lib/moveEmitter";

type GameSnapshot = Omit<OnlineGame, "receivedAt">;

export function useGame() {
  const dispatch = useAppDispatch();
  const gameId = useSearchParams().get("gameId");
  const { sendMessage, isConnected } = useSocket();
  const { instance, online: savedGame } = useAppSelector((s) => s.Chess);
  const online = savedGame?.gameId === gameId ? savedGame : null;
  const [gameError, setGameError] = useState<string | null>(null);
  const [syncedGameId, setSyncedGameId] = useState<string | null>(null);

  useEffect(() => {
    dispatch(CHESS_ACTIONS.resetGame());
    setGameError(null);
    if (!gameId) return;

    const onState = ({ payload }: SocketEvent) => {
      const snapshot = payload as GameSnapshot | undefined;
      if (snapshot?.gameId !== gameId) return;
      dispatch(CHESS_ACTIONS.syncOnlineGame({
        ...snapshot,
        receivedAt: performance.now(),
      }));
      setSyncedGameId(gameId);
      setGameError(null);
    };

    const onError = ({ payload }: SocketEvent) => {
      if (payload?.gameId === gameId && typeof payload.message === "string") {
        setGameError(payload.message);
      }
    };

    socketClient.on("game_state", onState);
    socketClient.on("game_error", onError);
    return () => {
      socketClient.off("game_state", onState);
      socketClient.off("game_error", onError);
    };
  }, [gameId, dispatch]);

  const result = online?.result;
  useEffect(() => {
    if (!gameId || !isConnected) {
      setSyncedGameId(null);
      return;
    }
    const sync = () => sendMessage({ type: "game_sync", payload: { gameId } });
    sync();
    if (result) return;
    const interval = setInterval(sync, 3000);
    return () => clearInterval(interval);
  }, [gameId, isConnected, result, sendMessage]);

  const ply = syncedGameId === gameId ? online?.moves.length : undefined;
  useEffect(() => {
    if (!gameId || !isConnected || ply === undefined || result) return;
    return onMoveMade((from, to, promotion) => {
      sendMessage({ type: "game_move", payload: { gameId, from, to, promotion, ply } });
    });
  }, [gameId, isConnected, ply, result, sendMessage]);

  const sendAction = useCallback((type: string) => {
    if (gameId && isConnected && ply !== undefined && !result) {
      sendMessage({ type, payload: { gameId } });
    }
  }, [gameId, isConnected, ply, result, sendMessage]);

  return {
    online,
    isOnline: !!gameId,
    isReady: !gameId || (isConnected && ply !== undefined),
    isMyTurn: online?.myColor === (instance.turn() === "w" ? "white" : "black"),
    gameError,
    resign: () => sendAction("game_resign"),
    offerDraw: () => sendAction("draw_offer"),
    acceptDraw: () => sendAction("draw_accept"),
    declineDraw: () => sendAction("draw_decline"),
  };
}
