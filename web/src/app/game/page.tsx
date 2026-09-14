"use client";

import ChessCanvas from "@/ChessComponents/ChessCanvas";
import React, { useEffect, useState, useMemo, Suspense } from "react";
import Header from "@/WebComponents/Header";
import { useAppDispatch, useAppSelector } from "@/Redux/Hooks";
import { CHESS_ACTIONS } from "@/Redux/slices/ChessSlice";
import { useGame } from "@/hooks/useGame";
import { useSession } from "next-auth/react";

const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
};

function GameOverModal({
    result,
    isOnline,
    currentTurn,
    myName,
    opponentName,
    onNewGame,
    onClose,
}: {
    result: string;
    isOnline: boolean;
    currentTurn: "w" | "b";
    myName: string;
    opponentName: string;
    onNewGame: () => void;
    onClose: () => void;
}) {
    let title = "";
    let subtitle = "";
    let isWin = false;
    let isLoss = false;

    switch (result) {
        case "checkmate":
            if (isOnline) {
                title = "Checkmate";
                subtitle = "Better luck next time";
                isLoss = true;
            } else {
                title = "Checkmate!";
                subtitle = `${currentTurn === "w" ? "Black" : "White"} wins`;
            }
            break;
        case "checkmate_win":
            title = "Checkmate!";
            subtitle = `${opponentName} has been checkmated`;
            isWin = true;
            break;
        case "resigned":
            title = "You Resigned";
            subtitle = `${opponentName} wins`;
            isLoss = true;
            break;
        case "opponent_resigned":
            title = "You Win!";
            subtitle = `${opponentName} resigned`;
            isWin = true;
            break;
        case "draw":
            title = "Draw";
            subtitle = "Game drawn by agreement";
            break;
        case "stalemate":
            title = "Stalemate";
            subtitle = "No legal moves — draw";
            break;
        default:
            title = "Game Over";
            subtitle = result;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl">
                <div className="text-5xl mb-4">
                    {isWin ? "♚" : isLoss ? "⚐" : "½"}
                </div>
                <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-1">{title}</h2>
                <p className="text-on-surface-variant font-body-md text-body-md mb-6">{subtitle}</p>
                <div className="flex flex-col gap-3">
                    <a
                        href={isOnline ? "/play" : undefined}
                        onClick={!isOnline ? onNewGame : undefined}
                        className="py-3 rounded-xl bg-primary hover:bg-primary-fixed text-on-primary font-bold text-sm transition-all cursor-pointer block shadow-lg shadow-primary/20"
                    >
                        {isOnline ? "New Game" : "Play Again"}
                    </a>
                    <button
                        onClick={onClose}
                        className="py-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all cursor-pointer"
                    >
                        Review Board
                    </button>
                </div>
            </div>
        </div>
    );
}

function ResignConfirmDialog({
    onConfirm,
    onCancel,
}: {
    onConfirm: () => void;
    onCancel: () => void;
}) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl">
                <div className="text-4xl mb-4">{"⚐"}</div>
                <h2 className="font-headline-md text-headline-md font-bold text-on-surface mb-2">Resign Game?</h2>
                <p className="text-on-surface-variant font-body-md text-body-md mb-6">
                    Your opponent will win. This cannot be undone.
                </p>
                <div className="flex gap-3">
                    <button
                        onClick={onCancel}
                        className="flex-1 py-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="flex-1 py-3 rounded-xl bg-error-container hover:brightness-110 text-error text-sm font-bold transition-all cursor-pointer"
                    >
                        Resign
                    </button>
                </div>
            </div>
        </div>
    );
}

function GameContent() {
    const dispatch = useAppDispatch();
    const { data: session } = useSession();
    const { instance, isPlayerWhite, online } = useAppSelector((s) => s.Chess);
    const { isOnline, isMyTurn, resign, offerDraw, acceptDraw, declineDraw } = useGame();

    const currentTurn = instance.turn();
    const isCheckmate = instance.isCheckmate();
    const isDraw = instance.isDraw();
    const isGameOver = isCheckmate || isDraw || !!online?.result;

    const [whiteTime, setWhiteTime] = useState(600);
    const [blackTime, setBlackTime] = useState(600);
    const [showResignConfirm, setShowResignConfirm] = useState(false);
    const [showGameOverModal, setShowGameOverModal] = useState(false);

    useEffect(() => {
        if (isGameOver) {
            const timer = setTimeout(() => setShowGameOverModal(true), 400);
            return () => clearTimeout(timer);
        }
    }, [isGameOver]);

    useEffect(() => {
        if (isGameOver) return;
        const interval = setInterval(() => {
            if (currentTurn === "w") {
                setWhiteTime((prev) => (prev > 0 ? prev - 1 : 0));
            } else {
                setBlackTime((prev) => (prev > 0 ? prev - 1 : 0));
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [currentTurn, isGameOver]);

    const handleReset = () => {
        dispatch(CHESS_ACTIONS.resetGame());
        setWhiteTime(600);
        setBlackTime(600);
        setShowGameOverModal(false);
    };

    const handleUndo = () => {
        if (isOnline) return;
        dispatch(CHESS_ACTIONS.undoMove());
    };

    const handleFlip = () => {
        if (isOnline) return;
        dispatch(CHESS_ACTIONS.setIsPlayerWhite(!isPlayerWhite));
    };

    const handleResign = () => {
        setShowResignConfirm(false);
        resign();
    };

    const capturedPieces = useMemo(() => {
        const initialCounts: Record<string, { w: number; b: number }> = {
            p: { w: 8, b: 8 }, r: { w: 2, b: 2 }, n: { w: 2, b: 2 },
            b: { w: 2, b: 2 }, q: { w: 1, b: 1 }, k: { w: 1, b: 1 },
        };
        const currentCounts: Record<string, { w: number; b: number }> = {
            p: { w: 0, b: 0 }, r: { w: 0, b: 0 }, n: { w: 0, b: 0 },
            b: { w: 0, b: 0 }, q: { w: 0, b: 0 }, k: { w: 0, b: 0 },
        };
        const board = instance.board();
        for (const row of board) {
            for (const square of row) {
                if (square) currentCounts[square.type][square.color] += 1;
            }
        }
        const capturedW: string[] = [];
        const capturedB: string[] = [];
        Object.keys(initialCounts).forEach((type) => {
            const diffW = initialCounts[type].w - currentCounts[type].w;
            const diffB = initialCounts[type].b - currentCounts[type].b;
            for (let i = 0; i < diffW; i++) capturedB.push(type.toUpperCase());
            for (let i = 0; i < diffB; i++) capturedW.push(type);
        });
        return { white: capturedW, black: capturedB };
    }, [instance]);

    const rawHistory = instance.history();
    const moveHistoryList = useMemo(() => {
        const list = [];
        for (let i = 0; i < rawHistory.length; i += 2) {
            list.push({
                num: Math.floor(i / 2) + 1,
                white: rawHistory[i],
                black: rawHistory[i + 1] || "",
            });
        }
        return list;
    }, [rawHistory]);

    const myEmail = session?.user?.email ?? "";
    const myName = session?.user?.name ?? (myEmail.split("@")[0] || "You");
    const opponentName = online?.opponentName || "Opponent";

    let gameResult = "";
    if (isCheckmate) {
        gameResult = isOnline
            ? (isMyTurn ? "checkmate" : "checkmate_win")
            : "checkmate";
    } else if (isDraw) {
        gameResult = "stalemate";
    } else if (online?.result) {
        gameResult = online.result;
    }

    let statusTitle = "Active";
    let statusMessage = `${currentTurn === "w" ? "White" : "Black"} to move`;
    let statusColor = "bg-secondary";

    if (isOnline && !isGameOver) {
        statusMessage = isMyTurn ? "Your turn" : `${opponentName}'s turn`;
    }

    if (instance.inCheck() && !isGameOver) {
        statusTitle = "Check!";
        statusMessage = isOnline
            ? (isMyTurn ? "Your King is in check!" : `${opponentName}'s King is in check!`)
            : `${currentTurn === "w" ? "White" : "Black"} is in check`;
        statusColor = "bg-primary";
    }

    if (isGameOver) {
        if (isCheckmate) {
            statusTitle = "Checkmate";
            statusMessage = isOnline
                ? (isMyTurn ? "You lost" : "You won!")
                : `${currentTurn === "w" ? "Black" : "White"} wins`;
            statusColor = isOnline && !isMyTurn ? "bg-secondary" : "bg-error";
        } else if (isDraw) {
            statusTitle = "Stalemate";
            statusMessage = "Draw";
            statusColor = "bg-outline";
        } else if (online?.result === "resigned") {
            statusTitle = "Resigned";
            statusMessage = "You resigned";
            statusColor = "bg-error";
        } else if (online?.result === "opponent_resigned") {
            statusTitle = "Victory";
            statusMessage = `${opponentName} resigned`;
            statusColor = "bg-secondary";
        } else if (online?.result === "draw") {
            statusTitle = "Draw";
            statusMessage = "Drawn by agreement";
            statusColor = "bg-outline";
        }
    }

    const topPlayer = {
        name: isOnline ? opponentName : (isPlayerWhite ? "Black" : "White"),
        time: isPlayerWhite ? blackTime : whiteTime,
        color: (isPlayerWhite ? "b" : "w") as "w" | "b",
        captured: isPlayerWhite ? capturedPieces.black : capturedPieces.white,
        isMe: false,
    };

    const bottomPlayer = {
        name: isOnline ? myName : (isPlayerWhite ? "White" : "Black"),
        time: isPlayerWhite ? whiteTime : blackTime,
        color: (isPlayerWhite ? "w" : "b") as "w" | "b",
        captured: isPlayerWhite ? capturedPieces.white : capturedPieces.black,
        isMe: true,
    };

    const pieceSymbols: Record<string, string> = {
        P: "♙", R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔",
        p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚",
    };

    const PlayerCard = ({ player }: { player: typeof topPlayer }) => (
        <div className="w-[500px] flex items-center justify-between bg-surface-container-low border border-outline-variant/30 rounded-xl p-3 backdrop-blur-md">
            <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold border ${
                    player.color === "w"
                        ? "bg-white text-surface-container-lowest border-outline-variant/40"
                        : "bg-surface-container text-on-surface border-outline-variant/30"
                }`}>
                    {player.name.charAt(0).toUpperCase()}
                </div>
                <div>
                    <div className="font-semibold text-on-surface flex items-center gap-2 text-sm">
                        {player.name}
                        {isOnline && player.isMe && (
                            <span className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.5 rounded-full border border-primary/25">YOU</span>
                        )}
                        {currentTurn === player.color && !isGameOver && (
                            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                        )}
                    </div>
                    <div className="flex gap-0.5 mt-0.5 text-sm">
                        {player.captured.length > 0 ? (
                            player.captured.map((p, idx) => (
                                <span key={idx} className="text-on-surface-variant">
                                    {pieceSymbols[p] ?? p}
                                </span>
                            ))
                        ) : (
                            <span className="text-[11px] text-outline">No captures</span>
                        )}
                    </div>
                </div>
            </div>
            <div className={`px-3 py-1.5 rounded-lg text-lg font-bold font-clock-display tracking-wider border ${
                currentTurn === player.color && !isGameOver
                    ? "bg-primary text-on-primary border-primary/40"
                    : "bg-surface-container/40 text-on-surface-variant border-outline-variant/20"
            }`}>
                {formatTime(player.time)}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-surface-container-lowest text-on-surface flex flex-col">
            <Header />

            {showResignConfirm && (
                <ResignConfirmDialog
                    onConfirm={handleResign}
                    onCancel={() => setShowResignConfirm(false)}
                />
            )}
            {showGameOverModal && isGameOver && (
                <GameOverModal
                    result={gameResult}
                    isOnline={isOnline}
                    currentTurn={currentTurn}
                    myName={myName}
                    opponentName={opponentName}
                    onNewGame={handleReset}
                    onClose={() => setShowGameOverModal(false)}
                />
            )}

            <main className="flex-1 flex flex-col lg:flex-row max-w-[1400px] w-full mx-auto p-4 lg:p-8 gap-8 items-center lg:items-start justify-center">
                <div className="flex flex-col gap-3 items-center">
                    <PlayerCard player={topPlayer} />
                    <div className="shadow-2xl shadow-primary/10 rounded-xl overflow-hidden">
                        <ChessCanvas />
                    </div>
                    <PlayerCard player={bottomPlayer} />
                </div>

                <div className="flex-grow w-full lg:max-w-[420px] flex flex-col gap-5">
                    {/* Status */}
                    <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-5 backdrop-blur-md flex items-center gap-4">
                        <div className={`w-3 h-3 rounded-full shrink-0 ${statusColor}`} />
                        <div>
                            <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-outline">{statusTitle}</h3>
                            <p className="text-on-surface font-semibold text-base">{statusMessage}</p>
                        </div>
                    </div>

                    {/* Draw: received */}
                    {isOnline && online?.drawOffer === "received" && !isGameOver && (
                        <div className="bg-primary/10 border border-primary/30 rounded-2xl p-5 backdrop-blur-md">
                            <p className="text-primary font-body-md text-body-md font-semibold mb-3">
                                {opponentName} offers a draw
                            </p>
                            <div className="flex gap-3">
                                <button
                                    onClick={acceptDraw}
                                    className="flex-1 py-2.5 rounded-xl bg-secondary hover:brightness-110 text-on-primary text-sm font-semibold transition-all cursor-pointer"
                                >
                                    Accept
                                </button>
                                <button
                                    onClick={declineDraw}
                                    className="flex-1 py-2.5 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-semibold transition-all cursor-pointer"
                                >
                                    Decline
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Draw: sent */}
                    {isOnline && online?.drawOffer === "sent" && !isGameOver && (
                        <div className="bg-surface-container border border-outline-variant/30 rounded-2xl p-4 backdrop-blur-md flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                            <p className="text-on-surface-variant text-sm">Draw offered — waiting for {opponentName}</p>
                        </div>
                    )}

                    {/* Controls */}
                    <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-5 backdrop-blur-md flex flex-col gap-4">
                        <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-outline">Actions</h3>

                        {isOnline ? (
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    onClick={() => setShowResignConfirm(true)}
                                    disabled={isGameOver}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-error/10 hover:bg-error/20 border border-error/25 text-error text-sm font-medium transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <span className="material-symbols-outlined text-[18px]">flag</span>
                                    Resign
                                </button>
                                <button
                                    onClick={offerDraw}
                                    disabled={isGameOver || online?.drawOffer !== "none"}
                                    className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    {"½"} Draw
                                </button>
                                {isGameOver && (
                                    <a
                                        href="/play"
                                        className="col-span-2 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-primary hover:bg-primary-fixed text-on-primary font-bold text-sm transition-all cursor-pointer shadow-lg shadow-primary/20"
                                    >
                                        New Game
                                    </a>
                                )}
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-3">
                                <button onClick={handleReset} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">refresh</span>
                                    New Game
                                </button>
                                <button onClick={handleUndo} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">undo</span>
                                    Undo
                                </button>
                                <button onClick={handleFlip} className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">swap_vert</span>
                                    Flip
                                </button>
                                <a href="/play" className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-primary hover:bg-primary-fixed text-on-primary font-bold shadow-lg shadow-primary/20 text-sm transition-all cursor-pointer">
                                    <span className="material-symbols-outlined text-[18px]">sports_esports</span>
                                    Play Online
                                </a>
                            </div>
                        )}
                    </div>

                    {/* Move history */}
                    <div className="flex-grow min-h-[250px] bg-surface-container-low border border-outline-variant/30 rounded-2xl p-5 backdrop-blur-md flex flex-col">
                        <h3 className="font-label-sm text-label-sm uppercase tracking-wider text-outline mb-3">Moves</h3>
                        <div className="flex-1 overflow-y-auto max-h-[300px] pr-1">
                            {moveHistoryList.length > 0 ? (
                                <div className="grid grid-cols-12 gap-y-1.5 text-sm">
                                    {moveHistoryList.map((move) => (
                                        <React.Fragment key={move.num}>
                                            <div className="col-span-2 text-outline font-clock-display text-xs leading-6">{move.num}.</div>
                                            <div className="col-span-5 text-on-surface font-clock-display leading-6">{move.white}</div>
                                            <div className="col-span-5 text-on-surface-variant font-clock-display leading-6">{move.black}</div>
                                        </React.Fragment>
                                    ))}
                                </div>
                            ) : (
                                <div className="h-full flex items-center justify-center text-outline text-sm">
                                    No moves yet
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default function Page() {
    return (
        <Suspense>
            <GameContent />
        </Suspense>
    );
}
