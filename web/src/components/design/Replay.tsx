"use client";

import { Chess } from "chess.js";
import { useCallback, useEffect, useState } from "react";
import { CLS, COACH, EVAL, META, SAN, UCI } from "./replay-data";
import SymbolIcon from "./SymbolIcon";

const game = new Chess();
const positions = [game.board()];
for (const move of UCI) {
  game.move({ from: move.slice(0, 2), to: move.slice(2) });
  positions.push(game.board());
}

const last = SAN.length;
const clamp = (value: number) => Math.max(0, Math.min(last, value));
const evaluation = (ply: number) => EVAL[ply];
const numeric = (value: number | string) =>
  typeof value === "number" ? value : 10;
const score = (value: number | string) =>
  typeof value === "number"
    ? `${value > 0 ? "+" : ""}${value.toFixed(1)}`
    : value;
const quality = (value: string | null) =>
  value ? META[value as keyof typeof META] : null;
const coachNotes: Record<keyof typeof META, (side: string) => string> = {
  book: () =>
    "A standard opening move. Both sides are still following well-known theory.",
  best: (side) =>
    `This is the engine’s top choice. ${side} keeps the position under control.`,
  good: () =>
    "A reasonable move that keeps the evaluation roughly where it was.",
  great: () => "The only move that keeps the advantage.",
  inacc: () => "Slightly imprecise. A cleaner option was available.",
  mistake: () => "This move gives away a real part of the advantage.",
  blunder: () => "This move changes the result of the game.",
  brilliant: () => "A strong sacrifice the engine confirms is winning.",
};
export const moveLabel = (ply: number) =>
  ply
    ? `${Math.ceil(ply / 2)}${ply % 2 ? ". " : "... "}${SAN[ply - 1]}`
    : "Start";

export function PreviewBoard({
  ply,
  coords = true,
  beveled = false,
}: {
  ply: number;
  coords?: boolean;
  beveled?: boolean;
}) {
  const move = UCI[ply - 1] ?? "";
  const checked = /[+#]$/.test(SAN[ply - 1] ?? "")
    ? ply % 2
      ? "b"
      : "w"
    : undefined;
  return (
    <div
      className={`kb${coords ? "" : " nocoord"}${beveled ? " beveled-preview" : ""}`}
      role="img"
      aria-label={
        ply ? `Position after ${moveLabel(ply)}` : "Starting position"
      }
    >
      {positions[ply].flatMap((rank, row) =>
        rank.map((piece, col) => {
          const file = String.fromCharCode(97 + col);
          const square = `${file}${8 - row}`;
          const highlight = move.includes(square);
          const check = piece?.type === "k" && piece.color === checked;
          return (
            <div
              key={square}
              className={`s ${(row + col) % 2 ? "d" : "l"}${highlight ? " hl" : ""}${check ? " chk" : ""}`}
            >
              {coords && col === 0 && <i className="co r">{8 - row}</i>}
              {coords && row === 7 && <i className="co f">{file}</i>}
              {piece && (
                <SymbolIcon
                  className="pc"
                  name={`p-${piece.color}${piece.type}`}
                />
              )}
            </div>
          );
        }),
      )}
    </div>
  );
}

export function EvalFill({
  ply,
  mobile = false,
}: {
  ply: number;
  mobile?: boolean;
}) {
  const value = evaluation(ply);
  const height =
    typeof value === "number" || mobile
      ? Math.round(50 + 50 * Math.tanh(numeric(value) / 4.5))
      : 100;
  return mobile ? (
    <i style={{ height: `${height}%` }} />
  ) : (
    <>
      <div className="fill" style={{ height: `${height}%` }} />
      <span
        className="txt"
        style={
          height > 50
            ? { bottom: 4, color: "var(--ev-b)" }
            : { top: 4, color: "var(--ev-w)" }
        }
      >
        {score(value).replace("+", "")}
      </span>
    </>
  );
}

export function ReplayMoves({
  ply,
  select,
}: {
  ply: number;
  select: (n: number) => void;
}) {
  return (
    <>
      {SAN.map((_, index) => index)
        .filter((index) => index % 2 === 0)
        .map((index) => (
          <li key={index}>
            <span className="no">{index / 2 + 1}.</span>
            {[index, index + 1].map((move) => {
              const kind = CLS[move + 1];
              const meta = quality(kind);
              return SAN[move] ? (
                <button
                  key={move}
                  className={`mv${ply === move + 1 ? " on" : ""}`}
                  onClick={() => select(move + 1)}
                >
                  {SAN[move]}
                  {meta && !["best", "good", "book"].includes(kind!) && (
                    <b className={`cl c-${kind}`}>{meta.s}</b>
                  )}
                </button>
              ) : (
                <span key={move} />
              );
            })}
          </li>
        ))}
    </>
  );
}

export function ReplayGraph({
  ply,
  select,
}: {
  ply: number;
  select: (n: number) => void;
}) {
  const width = 600;
  const height = 92;
  const x = (index: number) => (index / last) * width;
  const y = (value: number | string) =>
    height / 2 - (Math.min(8, numeric(value)) / 8) * (height / 2 - 6);
  const path = EVAL.map((value, index) => `L${x(index)},${y(value)}`).join(" ");
  return (
    <svg
      viewBox="0 0 600 92"
      preserveAspectRatio="none"
      aria-label="Evaluation by move"
      onClick={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        select(
          Math.round(((event.clientX - bounds.left) / bounds.width) * last),
        );
      }}
    >
      <rect width={width} height={height} className="g-bg" />
      <path d={`M0,${height} ${path} L${width},${height} Z`} className="g-w" />
      <line
        x1={0}
        x2={width}
        y1={height / 2}
        y2={height / 2}
        className="g-mid"
      />
      <line x1={x(ply)} x2={x(ply)} y1={0} y2={height} className="g-cur" />
      {CLS.map(
        (kind, index) =>
          kind &&
          ["brilliant", "blunder", "mistake", "great"].includes(kind) && (
            <circle
              key={index}
              cx={x(index)}
              cy={y(evaluation(index))}
              r="4.5"
              className={`gd g-${kind}`}
            />
          ),
      )}
    </svg>
  );
}

export function MoveQuality() {
  return (
    <>
      <div className="h">
        <span />
        <span>Move quality</span>
        <span>You</span>
        <span>Opp</span>
      </div>
      {Object.entries(META).map(([kind, meta]) => (
        <div key={kind}>
          <span className={`cl c-${kind}`}>{meta.s}</span>
          <span>{meta.l.replace(" move", "")}</span>
          <span>
            {CLS.filter((value, index) => value === kind && index % 2).length}
          </span>
          <span style={{ color: "var(--ink3)" }}>
            {
              CLS.filter((value, index) => value === kind && index % 2 === 0)
                .length
            }
          </span>
        </div>
      ))}
    </>
  );
}

export function CoachTags({
  ply,
  coach,
}: {
  ply: number;
  coach: (typeof COACH)[number];
}) {
  return (
    <>
      <span>
        <em>Eval</em>
        {score(evaluation(ply))}
      </span>
      {coach.b && (
        <span>
          <em>Better</em>
          {coach.b}
        </span>
      )}
      {coach.th && (
        <span>
          <em>Theme</em>
          {coach.th}
        </span>
      )}
    </>
  );
}

export function useReview() {
  const [ply, setPosition] = useState(31);
  const step = useCallback((action: "first" | "prev" | "next" | "last") => {
    setPosition(
      (value) =>
        ({ first: 0, prev: clamp(value - 1), next: clamp(value + 1), last })[
          action
        ],
    );
  }, []);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (
        event.target instanceof HTMLElement &&
        event.target.closest("input, textarea, [contenteditable]")
      )
        return;
      if (event.key === "ArrowLeft") step("prev");
      if (event.key === "ArrowRight") step("next");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);
  const kind = CLS[ply] as keyof typeof META | null;
  const coach =
    COACH[ply] ??
    (kind
      ? {
          t: `${META[kind].l}: ${SAN[ply - 1]}`,
          x: coachNotes[kind](ply % 2 ? "White" : "Black"),
        }
      : COACH[0]);
  return {
    ply,
    setPly: (value: number) => setPosition(clamp(value)),
    step,
    coach,
  };
}

const puzzleFeedback = [
  "From your own game against valerian.r.",
  "Qb8+ deflects the knight from d7.",
  "Nxb8 is forced.",
  "Rd8 is mate, protected by the bishop on g5.",
];
export function usePuzzle() {
  const [ply, setPly] = useState(30);
  const [showHint, setShowHint] = useState(false);
  return {
    ply,
    feedback: showHint
      ? "The black king has no escape squares. Look for a sacrifice that removes the defender of d8."
      : puzzleFeedback[ply - 30],
    hint: () => setShowHint(true),
    next: () => {
      setShowHint(false);
      setPly((value) => (value === last ? 30 : value + 1));
    },
  };
}

const ratings = [
  1790, 1802, 1786, 1814, 1828, 1811, 1840, 1852, 1838, 1866, 1879, 1861, 1888,
  1896, 1875, 1902,
];
export function RatingChart({ mobile = false }: { mobile?: boolean }) {
  const [width, height, margin, range] = mobile
    ? [330, 90, 6, 18]
    : [740, 150, 8, 26];
  const y = (rating: number) =>
    height - margin - ((rating - 1760) / 160) * (height - range);
  const path = ratings
    .map(
      (rating, index) =>
        `${index ? "L" : "M"}${(index / (ratings.length - 1)) * width},${y(rating)}`,
    )
    .join(" ");
  const id = mobile ? "mrg" : "rg";
  return (
    <svg
      id={mobile ? "m-chart" : "ratingChart"}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-label="Sample rating history"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="#3d6bff" stopOpacity=".55" />
          <stop offset="1" stopColor="#3d6bff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${path} L${width},${height} L0,${height} Z`}
        fill={`url(#${id})`}
      />
      <path
        d={path}
        fill="none"
        stroke="#6e9bff"
        strokeWidth="2.5"
        vectorEffect="non-scaling-stroke"
      />
      <circle cx={width} cy={y(1902)} r="4" fill="#ff7a52" />
    </svg>
  );
}
