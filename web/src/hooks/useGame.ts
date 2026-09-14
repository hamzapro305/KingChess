"use client";

import { useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/Redux/Hooks";
import { CHESS_ACTIONS } from "@/Redux/slices/ChessSlice";
import { useSocket } from "./useSocket";
import { socketClient, type SocketEvent } from "@/lib/socket";
import { onMoveMade } from "@/lib/moveEmitter";

export function useGame() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { sendMessage, isConnected } = useSocket();
  const { instance, online } = useAppSelector((s) => s.Chess);

  const gameId = searchParams.get("gameId");
  const color = searchParams.get("color") as "white" | "black" | null;
  const opponentParam = searchParams.get("opponent") ?? "Opponent";

  useEffect(() => {
    if (!gameId || !color) return;

    dispatch(CHESS_ACTIONS.resetGame());
    dispatch(CHESS_ACTIONS.setIsPlayerWhite(color === "white"));
    dispatch(CHESS_ACTIONS.setOnlineGame({
      gameId,
      myColor: color,
      opponentId: "",
      opponentName: opponentParam,
      result: null,
      drawOffer: "none",
    }));
  }, [gameId, color, dispatch, opponentParam]);

  useEffect(() => {
    if (!gameId) return;

    const onMove = (event: SocketEvent) => {
      const payload = event.payload as { gameId?: string; fen?: string } | undefined;
      if (payload?.gameId === gameId && payload?.fen) {
        dispatch(CHESS_ACTIONS.initChess(payload.fen));
      }
    };

    const onGameOver = (event: SocketEvent) => {
      const payload = event.payload as { gameId?: string; result?: string } | undefined;
      if (payload?.gameId === gameId && payload?.result) {
        dispatch(CHESS_ACTIONS.setDrawOffer("none"));
        dispatch(CHESS_ACTIONS.setGameResult(payload.result));
      }
    };

    // Server confirms our draw offer was sent
    const onDrawOfferSent = (event: SocketEvent) => {
      const payload = event.payload as { gameId?: string } | undefined;
      if (payload?.gameId === gameId) {
        dispatch(CHESS_ACTIONS.setDrawOffer("sent"));
      }
    };

    // Opponent sent us a draw offer
    const onDrawOffer = (event: SocketEvent) => {
      const payload = event.payload as { gameId?: string } | undefined;
      if (payload?.gameId === gameId) {
        dispatch(CHESS_ACTIONS.setDrawOffer("received"));
      }
    };

    // Our draw offer was declined by opponent
    const onDrawDeclined = (event: SocketEvent) => {
      const payload = event.payload as { gameId?: string } | undefined;
      if (payload?.gameId === gameId) {
        dispatch(CHESS_ACTIONS.setDrawOffer("none"));
      }
    };

    // We declined, server confirmed
    const onDrawDeclineConfirmed = (event: SocketEvent) => {
      const payload = event.payload as { gameId?: string } | undefined;
      if (payload?.gameId === gameId) {
        dispatch(CHESS_ACTIONS.setDrawOffer("none"));
      }
    };

    socketClient.on("game_move", onMove);
    socketClient.on("game_over", onGameOver);
    socketClient.on("draw_offer_sent", onDrawOfferSent);
    socketClient.on("draw_offer", onDrawOffer);
    socketClient.on("draw_declined", onDrawDeclined);
    socketClient.on("draw_decline_confirmed", onDrawDeclineConfirmed);

    return () => {
      socketClient.off("game_move", onMove);
      socketClient.off("game_over", onGameOver);
      socketClient.off("draw_offer_sent", onDrawOfferSent);
      socketClient.off("draw_offer", onDrawOffer);
      socketClient.off("draw_declined", onDrawDeclined);
      socketClient.off("draw_decline_confirmed", onDrawDeclineConfirmed);
    };
  }, [gameId, dispatch]);

  const sendMove = useCallback((from: string, to: string, fen: string) => {
    if (!online?.gameId) return;
    sendMessage({
      type: "game_move",
      payload: { gameId: online.gameId, from, to, fen },
    });
  }, [online?.gameId, sendMessage]);

  useEffect(() => {
    if (!gameId) return;
    return onMoveMade((from, to, fen) => {
      sendMove(from, to, fen);
    });
  }, [gameId, sendMove]);

  const resign = useCallback(() => {
    if (!online?.gameId) return;
    sendMessage({
      type: "game_resign",
      payload: { gameId: online.gameId },
    });
  }, [online?.gameId, sendMessage]);

  const offerDraw = useCallback(() => {
    if (!online?.gameId || online?.drawOffer !== "none") return;
    sendMessage({
      type: "draw_offer",
      payload: { gameId: online.gameId },
    });
  }, [online?.gameId, online?.drawOffer, sendMessage]);

  const acceptDraw = useCallback(() => {
    if (!online?.gameId) return;
    sendMessage({
      type: "draw_accept",
      payload: { gameId: online.gameId },
    });
  }, [online?.gameId, sendMessage]);

  const declineDraw = useCallback(() => {
    if (!online?.gameId) return;
    sendMessage({
      type: "draw_decline",
      payload: { gameId: online.gameId },
    });
  }, [online?.gameId, sendMessage]);

  const isMyTurn = online
    ? (instance.turn() === "w" && online.myColor === "white") ||
      (instance.turn() === "b" && online.myColor === "black")
    : true;

  return {
    isOnline: !!online,
    isMyTurn,
    online,
    sendMove,
    resign,
    offerDraw,
    acceptDraw,
    declineDraw,
    isConnected,
  };
}
