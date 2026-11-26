"use client";

import Preview3D, { previewPalette } from "./Preview3D";
import Shell from "./Shell";
import SymbolIcon from "./SymbolIcon";
import { PreviewBoard } from "./Replay";
import { useSets, SetTiles, pieces, boards } from "./SetOptions";

export default function Sets() {
  const { piece, setPiece, board, setBoard, dimension, setDimension, theme } =
    useSets();
  return (
    <Shell screen="sets">
      <section className="screen on" id="s-sets">
        <div className="topbar">
          <h2>Chess sets</h2>
          <span className="pill amber">
            1 free set &middot; membership unlocks the rest
          </span>
          <div className="r">
            <div className="segmented" id="dimSeg">
              <button aria-pressed="true" data-dim="2d">
                2D
              </button>
              <button aria-pressed="false" data-dim="3d">
                3D
              </button>
            </div>
            <button className="btn red sm">Premium</button>
          </div>
        </div>
        <div className="sets">
          <div className="preview">
            <div
              className="panel pad"
              style={{ display: "flex", alignItems: "center", gap: "12px" }}
            >
              <div className="avatar">RB</div>
              <div>
                <b style={{ fontFamily: "var(--d)" }}>robert.k</b>
                <div
                  style={{ fontSize: "12.5px", color: "var(--ink3)" }}
                  id="setName"
                >
                  {pieces[piece].n} set · {boards[board].n} board
                </div>
              </div>
            </div>
            <div className={"stagebox" + (dimension === "3D" ? " is3d" : "")}>
              <div className="board-wrap" id="prevWrap">
                <div id="setBoard" style={theme}>
                  <PreviewBoard ply={0} coords={false} />
                </div>
              </div>
              {dimension === "3D" && (
                <Preview3D
                  palette={previewPalette(
                    pieces[piece].c,
                    boards[board].l,
                    boards[board].d,
                  )}
                />
              )}
            </div>
            <div className="plans">
              <div className="plan">
                <b>Free</b>
                <div className="pr">$0</div>
                <ul>
                  <li>
                    <SymbolIcon name="i-check" />
                    Ranked and casual games
                  </li>
                  <li>
                    <SymbolIcon name="i-check" />
                    Standard chess set and board
                  </li>
                  <li>
                    <SymbolIcon name="i-check" />
                    Accuracy after each game
                  </li>
                </ul>
                <button className="btn wide sm">Current plan</button>
              </div>
              <div className="plan prem">
                <b>Premium</b>
                <div className="pr">
                  $7.99<small> /month</small>
                </div>
                <ul>
                  <li>
                    <SymbolIcon name="i-check" />
                    AI coach and full review
                  </li>
                  <li>
                    <SymbolIcon name="i-check" />
                    All 15 sets incl. Viking, Medieval and 3D
                  </li>
                  <li>
                    <SymbolIcon name="i-check" />
                    Unlimited puzzles, premium events
                  </li>
                </ul>
                <button className="btn red wide sm">Start 7-day trial</button>
              </div>
            </div>
          </div>
          <div
            className="gcol"
            style={{ gridTemplateRows: "auto 1fr auto 1fr", minHeight: "0" }}
          >
            <div className="ph">
              <h3>Pieces</h3>
              <span className="r" id="pcCount">
                1 of 15 unlocked
              </span>
            </div>
            <div className="grid4" id="pieceGrid">
              <SetTiles
                items={pieces}
                board={board}
                selected={piece}
                select={setPiece}
              />
            </div>
            <div className="ph" style={{ margin: "2px 0 0" }}>
              <h3>Boards</h3>
              <span className="r">1 of 15 unlocked</span>
            </div>
            <div className="grid4" id="boardGrid">
              <SetTiles items={boards} selected={board} select={setBoard} />
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
