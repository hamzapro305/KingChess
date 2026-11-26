"use client";

import Shell from "./Shell";
import SymbolIcon from "./SymbolIcon";
import {
  PreviewBoard,
  EvalFill,
  ReplayMoves,
  ReplayGraph,
  MoveQuality,
  CoachTags,
  moveLabel,
  useReview,
} from "./Replay";

export default function Review() {
  const { ply, setPly, step, coach } = useReview();
  return (
    <Shell screen="review">
      <section className="screen on" id="s-review">
        <div className="topbar">
          <h2>Game review</h2>
          <span className="pill green">Win · 17 moves</span>
          <div className="r">
            <button className="btn sm">Share</button>
            <button className="btn red sm">Download report</button>
          </div>
        </div>
        <div className="review">
          <div
            className="gcol"
            style={{ gridTemplateRows: "auto auto 1fr", minHeight: "0" }}
          >
            <div className="panel pad">
              <div className="ph">
                <h3>Accuracy</h3>
              </div>
              <div className="acc2">
                <div>
                  <b>97.8</b>
                  <small>robert.k</small>
                </div>
                <div>
                  <b style={{ color: "var(--ink3)" }}>41.2</b>
                  <small>valerian.r</small>
                </div>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Move quality</h3>
              </div>
              <div className="qual" id="qual">
                <MoveQuality />
              </div>
            </div>
            <div
              className="panel"
              style={{ display: "grid", minHeight: "0", overflow: "hidden" }}
            >
              <ol className="moves" id="revMoves">
                <ReplayMoves ply={ply} select={setPly} />
              </ol>
            </div>
          </div>
          <div className="gboard" style={{ gridTemplateRows: "1fr auto auto" }}>
            <div className="stack">
              <div className="evbar" id="rBar">
                <EvalFill ply={ply} />
              </div>
              <div className="board-wrap">
                <div id="revBoard">
                  <PreviewBoard ply={ply} />
                </div>
              </div>
            </div>
            <div className="ctl" style={{ width: "100%", maxWidth: "520px" }}>
              <button onClick={() => step("first")} aria-label="first move">
                <SymbolIcon name="i-first" />
              </button>
              <button onClick={() => step("prev")} aria-label="prev move">
                <SymbolIcon name="i-prev" />
              </button>
              <button onClick={() => step("next")} aria-label="next move">
                <SymbolIcon name="i-next" />
              </button>
              <button onClick={() => step("last")} aria-label="last move">
                <SymbolIcon name="i-last" />
              </button>
            </div>
            <div className="panel pad graph" style={{ width: "100%" }}>
              <ReplayGraph ply={ply} select={setPly} />
            </div>
          </div>
          <div className="gcol" style={{ alignContent: "start" }}>
            <div className="panel pad coach">
              <div className="ph">
                <span
                  className="avatar"
                  style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "10px",
                  }}
                >
                  <svg
                    className="pc"
                    viewBox="0 0 40 40"
                    style={{ width: "22px" }}
                  >
                    <use href="#p-wn" />
                  </svg>
                </span>
                <h3>AI coach</h3>
                <span className="r" id="revTag">
                  {moveLabel(ply)}
                </span>
              </div>
              <h3 id="revTitle">{coach.t}</h3>
              <p id="revText">{coach.x}</p>
              <div className="tags" id="revTags">
                <CoachTags ply={ply} coach={coach} />
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Improve from this game</h3>
              </div>
              <div className="kv">
                <span>Weakness</span>Development lead
              </div>
              <div className="kv">
                <span>Drill</span>Deflection, 6 puzzles
              </div>
              <div className="kv">
                <span>Opening</span>Philidor, 29% score
              </div>
              <button
                className="btn blue wide sm"
                style={{ marginTop: "12px" }}
                data-route="/puzzles"
              >
                Train these themes
              </button>
            </div>
            <div className="locked">
              <svg
                style={{
                  width: "18px",
                  height: "18px",
                  fill: "none",
                  stroke: "var(--red2)",
                  strokeWidth: "2",
                }}
              >
                <use href="#i-star" />
              </svg>
              Deep engine lines, variations and PDF reports are premium.
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
