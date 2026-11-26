"use client";

import { useState, type CSSProperties } from "react";
import SymbolIcon from "./SymbolIcon";
import { boards, pieces } from "./set-data";

export { boards, pieces };

export function useSets() {
  const [piece, choosePiece] = useState(0);
  const [board, setBoard] = useState(0);
  const [dimension, setDimension] = useState<"2D" | "3D">("2D");
  const setPiece = (index: number) => {
    choosePiece(index);
    if (pieces[index].t.includes("3D")) setDimension("3D");
  };
  const [white, whiteLine, black, blackLine] = pieces[piece].c;
  const theme = {
    "--pw": white,
    "--pwl": whiteLine,
    "--pb": black,
    "--pbl": blackLine,
    "--sq-l": boards[board].l,
    "--sq-d": boards[board].d,
  } as CSSProperties;
  return { piece, setPiece, board, setBoard, dimension, setDimension, theme };
}

export function PieceTile({
  colors,
  light,
  dark,
  beveled = false,
}: {
  colors: string[];
  light: string;
  dark: string;
  beveled?: boolean;
}) {
  const [white, whiteLine, black, blackLine] = colors;
  const filter = beveled ? "url(#bevel3d)" : undefined;
  return (
    <div
      className="vis pcs"
      style={{
        background: `linear-gradient(120deg, ${dark} 50%, ${light} 50%)`,
      }}
    >
      <SymbolIcon
        className="pc"
        name="p-wn"
        viewBox="0 0 40 40"
        style={{ filter, "--pw": white, "--pwl": whiteLine } as CSSProperties}
      />
      <SymbolIcon
        className="pc"
        name="p-bq"
        viewBox="0 0 40 40"
        style={{ filter, "--pb": black, "--pbl": blackLine } as CSSProperties}
      />
    </div>
  );
}

export function SetTiles({
  items,
  selected,
  select,
  board = 0,
}: {
  items: typeof pieces | typeof boards;
  selected: number;
  select: (index: number) => void;
  board?: number;
}) {
  return (
    <>
      {items.map((item, index) => {
        const free = item.t === "Free";
        const beveled = item.t.includes("3D");
        return (
          <button
            key={item.n}
            className={`tile${free ? "" : " islocked"}`}
            aria-pressed={index === selected}
            onClick={() => select(index)}
          >
            {!free && (
              <span className="lockbadge">
                <SymbolIcon name="i-lock" viewBox="0 0 24 24" />
              </span>
            )}
            {"c" in item ? (
              <PieceTile
                colors={item.c}
                light={boards[board].l}
                dark={boards[board].d}
                beveled={beveled}
              />
            ) : (
              <div className="vis">
                {Array.from({ length: 12 }, (_, square) => (
                  <i
                    key={square}
                    style={{
                      background:
                        (Math.floor(square / 4) + (square % 4)) % 2
                          ? item.d
                          : item.l,
                    }}
                  />
                ))}
              </div>
            )}
            <b>{item.n}</b>
            <small className={free ? "r-free" : beveled ? "r-3d" : "r-prem"}>
              {item.t}
            </small>
          </button>
        );
      })}
    </>
  );
}
