"use client";

import { Chess } from "chess.js";
import ChessCanvas from "@/ChessComponents/ChessCanvas";
import {
  useEffect,
  useState,
  useMemo,
  useRef,
  Suspense,
} from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Shell from "@/components/design/Shell";
import SymbolIcon from "@/components/design/SymbolIcon";
import { useAppDispatch, useAppSelector } from "@/Redux/Hooks";
import { CHESS_ACTIONS } from "@/Redux/slices/ChessSlice";
import { useGame } from "@/hooks/useGame";
import { useSession } from "next-auth/react";

const formatTime = (secs: number | null) => {
  if (secs === null) return "--:--";
  const m = Math.floor(secs / 60)
    .toString()
    .padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
};

function GameOverModal({
  result,
  isOnline,
  currentTurn,
  opponentName,
  onNewGame,
  onClose,
}: {
  result: string;
  isOnline: boolean;
  currentTurn: "w" | "b";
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
    case "board_draw":
      title = "Draw";
      subtitle = "The game ended in a draw.";
      break;
    case "timeout":
      title = "Time expired";
      subtitle = `${opponentName} wins on time.`;
      isLoss = true;
      break;
    case "timeout_win":
      title = "You win on time";
      subtitle = `${opponentName} ran out of time.`;
      isWin = true;
      break;
    default:
      title = "Game Over";
      subtitle = result;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-8 w-full max-w-sm text-center shadow-2xl">
        <div className="text-5xl mb-4">{isWin ? "♚" : isLoss ? "⚐" : "½"}</div>
        <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-1">
          {title}
        </h2>
        <p className="text-on-surface-variant font-body-md text-body-md mb-6">
          {subtitle}
        </p>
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
        <h2 className="font-headline-md text-headline-md font-bold text-on-surface mb-2">
          Resign Game?
        </h2>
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

type Player = {
  name: string;
  time: number | null;
  color: "w" | "b";
  captured: string[];
  isMe: boolean;
};

function PlayerCard({
  player,
  active,
  opponent = false,
}: {
  player: Player;
  active: boolean;
  opponent?: boolean;
}) {
  return (
    <div className="pbar">
      <div className={"avatar" + (opponent ? " o" : "")}>
        {player.name.slice(0, 2).toUpperCase()}
      </div>
      <div>
        <b>
          {player.name}{" "}
          <span className="taken">
            {player.captured.map((piece, index) => (
              <SymbolIcon
                className="pc"
                key={index}
                viewBox="0 0 40 40"
                name={
                  "p-" +
                  (piece === piece.toUpperCase() ? "w" : "b") +
                  piece.toLowerCase()
                }
              />
            ))}
          </span>
        </b>
        <small>
          {player.color === "w" ? "White" : "Black"}
          {active ? (player.isMe ? " · Your move" : " · To move") : ""}
        </small>
      </div>
      <div className={"clk" + (active ? " on" : "")}>
        {formatTime(player.time)}
      </div>
    </div>
  );
}

type ObservedMove = { san: string; before: string; after: string };

function useObservedMoves(fen: string, gameId: string | null) {
  const previous = useRef({ fen, gameId });
  const [moves, setMoves] = useState<ObservedMove[]>([]);

  useEffect(() => {
    const prior = previous.current;
    previous.current = { fen, gameId };
    if (gameId || prior.gameId !== gameId || fen === new Chess().fen()) {
      setMoves((current) => (current.length ? [] : current));
      return;
    }
    if (prior.fen === fen) return;
    // The game reducer replaces its chess.js instance from FEN after each move.
    // Recover notation for the display from the two confirmed positions.
    const move = new Chess(prior.fen)
      .moves({ verbose: true })
      .find((candidate) => candidate.after === fen);
    setMoves((current) => {
      if (move)
        return [...current, { san: move.san, before: prior.fen, after: fen }];
      const index = current.findIndex((entry) => entry.after === fen);
      return index < 0 ? [] : current.slice(0, index + 1);
    });
  }, [fen, gameId]);

  return moves;
}

function GameContent() {
  const dispatch = useAppDispatch();
  const { data: session } = useSession();
  const gameId = useSearchParams().get("gameId");
  const [tab, setTab] = useState<"moves" | "chat">("moves");
  const [selectedMove, selectMove] = useState<number | null>(null);
  const moves = useRef<HTMLOListElement>(null);
  const { instance, isPlayerWhite } = useAppSelector((s) => s.Chess);
  const { online, isOnline, isReady, isMyTurn, gameError, resign, offerDraw, acceptDraw, declineDraw } =
    useGame();

  const observedMoves = useObservedMoves(instance.fen(), gameId);
  const currentTurn = instance.turn();
  const isCheckmate = !isOnline && instance.isCheckmate();
  const isDraw = !isOnline && instance.isDraw();
  const isGameOver = isCheckmate || isDraw || !!online?.result;

  const [localWhiteTime, setWhiteTime] = useState(600);
  const [localBlackTime, setBlackTime] = useState(600);
  const [clockNow, setClockNow] = useState(0);
  const [showResignConfirm, setShowResignConfirm] = useState(false);
  const [showGameOverModal, setShowGameOverModal] = useState(false);

  useEffect(() => {
    if (isGameOver) {
      const timer = setTimeout(() => setShowGameOverModal(true), 400);
      return () => clearTimeout(timer);
    }
  }, [isGameOver]);

  useEffect(() => {
    if (isGameOver || isOnline) return;
    const interval = setInterval(() => {
      if (currentTurn === "w") {
        setWhiteTime((prev) => (prev > 0 ? prev - 1 : 0));
      } else {
        setBlackTime((prev) => (prev > 0 ? prev - 1 : 0));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [currentTurn, isGameOver, isOnline]);

  useEffect(() => {
    if (!isOnline || isGameOver) return;
    const interval = setInterval(() => setClockNow(performance.now()), 200);
    return () => clearInterval(interval);
  }, [isOnline, isGameOver]);

  const clockElapsed = online && !online.result
    ? Math.max(0, clockNow - online.receivedAt)
    : 0;
  const whiteTime = online
    ? Math.ceil(Math.max(0, online.whiteMs - (online.turn === "white" ? clockElapsed : 0)) / 1000)
    : isOnline ? null : localWhiteTime;
  const blackTime = online
    ? Math.ceil(Math.max(0, online.blackMs - (online.turn === "black" ? clockElapsed : 0)) / 1000)
    : isOnline ? null : localBlackTime;

  const handleReset = () => {
    dispatch(CHESS_ACTIONS.resetGame());
    selectMove(null);
    setWhiteTime(600);
    setBlackTime(600);
    setShowGameOverModal(false);
  };

  const handleUndo = () => {
    if (isOnline) return;
    const lastMove = observedMoves[observedMoves.length - 1];
    if (lastMove) {
      dispatch(CHESS_ACTIONS.initChess(lastMove.before));
      dispatch(CHESS_ACTIONS.setSelected(null));
    } else {
      dispatch(CHESS_ACTIONS.undoMove());
    }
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
      p: { w: 8, b: 8 },
      r: { w: 2, b: 2 },
      n: { w: 2, b: 2 },
      b: { w: 2, b: 2 },
      q: { w: 1, b: 1 },
      k: { w: 1, b: 1 },
    };
    const currentCounts: Record<string, { w: number; b: number }> = {
      p: { w: 0, b: 0 },
      r: { w: 0, b: 0 },
      n: { w: 0, b: 0 },
      b: { w: 0, b: 0 },
      q: { w: 0, b: 0 },
      k: { w: 0, b: 0 },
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

  const rawHistory = (isOnline ? online?.moves ?? [] : observedMoves).map((move) => move.san);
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

  let gameResult = online?.result || "";
  if (isCheckmate) {
    gameResult = "checkmate";
  } else if (isDraw) {
    gameResult = "stalemate";
  }

  let statusTitle = "Active";
  let statusMessage = `${currentTurn === "w" ? "White" : "Black"} to move`;

  if (isOnline && !isGameOver) {
    statusMessage = !isReady ? "Syncing game…" : isMyTurn ? "Your turn" : `${opponentName}'s turn`;
  }

  if (isReady && instance.inCheck() && !isGameOver) {
    statusTitle = "Check!";
    statusMessage = isOnline
      ? isMyTurn
        ? "Your King is in check!"
        : `${opponentName}'s King is in check!`
      : `${currentTurn === "w" ? "White" : "Black"} is in check`;
  }

  if (isGameOver) {
    if (online?.result === "checkmate" || online?.result === "checkmate_win") {
      statusTitle = "Checkmate";
      statusMessage = online.result === "checkmate_win" ? "You won!" : "You lost";
    } else if (isCheckmate) {
      statusTitle = "Checkmate";
      statusMessage = `${currentTurn === "w" ? "Black" : "White"} wins`;
    } else if (isDraw || online?.result === "stalemate") {
      statusTitle = "Stalemate";
      statusMessage = "Draw";
    } else if (online?.result === "resigned") {
      statusTitle = "Resigned";
      statusMessage = "You resigned";
    } else if (online?.result === "opponent_resigned") {
      statusTitle = "Victory";
      statusMessage = `${opponentName} resigned`;
    } else if (online?.result === "draw") {
      statusTitle = "Draw";
      statusMessage = "Drawn by agreement";
    } else if (online?.result === "board_draw") {
      statusTitle = "Draw";
      statusMessage = "The game ended in a draw.";
    } else if (online?.result === "timeout" || online?.result === "timeout_win") {
      statusTitle = "Time expired";
      statusMessage = online.result === "timeout_win" ? "You won on time" : "You lost on time";
    }
  }
  if (gameError && !isGameOver) statusMessage = gameError;

  const topPlayer = {
    name: isOnline ? opponentName : isPlayerWhite ? "Black" : "White",
    time: isPlayerWhite ? blackTime : whiteTime,
    color: (isPlayerWhite ? "b" : "w") as "w" | "b",
    captured: isPlayerWhite ? capturedPieces.black : capturedPieces.white,
    isMe: false,
  };

  const bottomPlayer = {
    name: isOnline ? myName : isPlayerWhite ? "White" : "Black",
    time: isPlayerWhite ? whiteTime : blackTime,
    color: (isPlayerWhite ? "w" : "b") as "w" | "b",
    captured: isPlayerWhite ? capturedPieces.white : capturedPieces.black,
    isMe: true,
  };

  const active = (player: Player) =>
    isReady && !isGameOver && player.color === currentTurn;
  const displayedMove =
    selectedMove === null
      ? rawHistory.length - 1
      : Math.min(selectedMove, rawHistory.length - 1);

  useEffect(() => {
    const item = moves.current?.querySelector(".mv.on");
    if (item instanceof HTMLElement && moves.current) {
      moves.current.scrollTop =
        item.offsetTop -
        moves.current.offsetTop -
        moves.current.clientHeight / 2 +
        item.clientHeight / 2;
    }
  }, [displayedMove, tab]);

  function navigateMoves(action: string) {
    const index =
      {
        first: 0,
        prev: displayedMove - 1,
        next: displayedMove + 1,
        last: rawHistory.length - 1,
      }[action] ?? displayedMove;
    selectMove(Math.max(0, Math.min(rawHistory.length - 1, index)));
  }

  return (
    <Shell screen="game">
      <section className="screen on" id="s-game">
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
            opponentName={opponentName}
            onNewGame={handleReset}
            onClose={() => setShowGameOverModal(false)}
          />
        )}
        <div className="topbar">
          <h2>{isOnline ? "Live game" : "Local game"}</h2>
          <span className="pill blue">Standard chess</span>
          <span className="pill green">{statusTitle}</span>
          <div className="r">
            <Link className="btn sm" href="/">
              Leave game
            </Link>
          </div>
        </div>
        <div className="game">
          <div className="gcol">
            <div className="panel pad">
              <div className="ph">
                <h3>{isOnline ? "Opponent" : "Players"}</h3>
              </div>
              <div className="pbar">
                <div className="avatar o">
                  {topPlayer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <b>{topPlayer.name}</b>
                  <small>{topPlayer.color === "w" ? "White" : "Black"}</small>
                </div>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Rating at stake</h3>
              </div>
              <div className="stakes">
                {["Win", "Draw", "Loss"].map((label) => (
                  <div key={label}>
                    <b>—</b>
                    <small>{label}</small>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Game</h3>
              </div>
              <div className="kv">
                <span>Time control</span>10 min
              </div>
              <div className="kv">
                <span>Variant</span>Standard chess
              </div>
              <div className="kv">
                <span>Clock</span>{isOnline ? "Server clock" : "Local display"}
              </div>
              <div className="kv" role="status">
                <span>Position</span>
                {statusMessage}
              </div>
            </div>
          </div>
          <div className="gboard">
            <PlayerCard
              player={topPlayer}
              active={active(topPlayer)}
              opponent
            />
            <div className="stack">
              <div
                className="evbar unavailable-eval"
                aria-label="Evaluation unavailable"
              >
                <div className="fill" />
              </div>
              <div
                className={`board-wrap live-board${isReady ? "" : " pointer-events-none"}`}
                aria-busy={!isReady && !gameError}
              >
                {(!isOnline || online) && <ChessCanvas />}
                {isOnline && !online && (
                  <div className="absolute inset-0 grid place-items-center" role="status">
                    {gameError ?? "Loading game…"}
                  </div>
                )}
              </div>
            </div>
            <PlayerCard player={bottomPlayer} active={active(bottomPlayer)} />
          </div>
          <div className="gcol live-side">
            <div className="tabs" role="tablist" aria-label="Game activity">
              <button
                role="tab"
                aria-controls="t-moves"
                aria-selected={tab === "moves"}
                onClick={() => setTab("moves")}
              >
                Moves
              </button>
              <button
                role="tab"
                aria-controls="t-chat"
                aria-selected={tab === "chat"}
                onClick={() => setTab("chat")}
              >
                Chat
              </button>
            </div>
            {tab === "moves" ? (
              <div className="panel live-moves" id="t-moves" role="tabpanel">
                <ol className="moves" ref={moves}>
                  {moveHistoryList.map(({ num, white, black }) => (
                    <li key={num}>
                      <span className="no">{num}.</span>
                      {[white, black].map((move, side) => {
                        const index = (num - 1) * 2 + side;
                        return move ? (
                          <button
                            key={side}
                            className={
                              "mv" + (displayedMove === index ? " on" : "")
                            }
                            aria-current={displayedMove === index}
                            onClick={() => selectMove(index)}
                          >
                            {move}
                          </button>
                        ) : (
                          <span key={side} />
                        );
                      })}
                    </li>
                  ))}
                </ol>
                {!rawHistory.length && (
                  <p className="empty-moves">No moves yet</p>
                )}
              </div>
            ) : (
              <div className="panel pad" id="t-chat" role="tabpanel">
                <div className="chat">Chat is unavailable.</div>
              </div>
            )}
            <div className="ctl">
              {["first", "prev", "next", "last"].map((action) => (
                <button
                  key={action}
                  disabled={!rawHistory.length || tab !== "moves"}
                  aria-label={action + " move"}
                  onClick={() => navigateMoves(action)}
                >
                  <SymbolIcon name={"i-" + action} />
                </button>
              ))}
            </div>
            <div className="acts">
              {isOnline ? (
                <>
                  <button
                    className="btn"
                    disabled={!isReady || isGameOver || online?.drawOffer !== "none"}
                    onClick={offerDraw}
                  >
                    Offer draw
                  </button>
                  <button
                    className="btn"
                    disabled={!isReady || isGameOver}
                    onClick={() => setShowResignConfirm(true)}
                  >
                    Resign
                  </button>
                  {isGameOver && (
                    <Link className="btn" href="/play">
                      New game
                    </Link>
                  )}
                </>
              ) : (
                <>
                  <button className="btn" onClick={handleReset}>
                    New game
                  </button>
                  <button className="btn" onClick={handleUndo}>
                    Undo
                  </button>
                  <button className="btn" onClick={handleFlip}>
                    Flip
                  </button>
                </>
              )}
            </div>
            {isOnline && !isGameOver && online?.drawOffer === "received" && (
              <div className="panel pad">
                <p>{opponentName} offers a draw</p>
                <div className="acts">
                  <button className="btn blue" disabled={!isReady} onClick={acceptDraw}>
                    Accept
                  </button>
                  <button className="btn" disabled={!isReady} onClick={declineDraw}>
                    Decline
                  </button>
                </div>
              </div>
            )}
            {isOnline && !isGameOver && online?.drawOffer === "sent" && (
              <p role="status">Draw offer sent.</p>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}

export default function Page() {
  return (
    <Suspense>
      <GameContent />
    </Suspense>
  );
}
