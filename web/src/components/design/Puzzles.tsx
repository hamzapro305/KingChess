"use client";

import Shell from "./Shell";
import { PreviewBoard, usePuzzle } from "./Replay";

export default function Puzzles() {
  const { ply, feedback, next, hint } = usePuzzle();
  return (
    <Shell screen="puzzles">
      <section className="screen on" id="s-puzzles">
        <div className="topbar">
          <h2>Puzzles</h2>
          <span className="pill blue">Rating 1712</span>
          <span className="pill amber">Streak 9</span>
          <div className="r">
            <button className="btn sm">Themes</button>
            <button className="btn blue sm">New puzzle</button>
          </div>
        </div>
        <div className="puzzle">
          <div className="gboard">
            <div
              className="stack"
              style={{ gridTemplateColumns: "var(--bs, 420px)" }}
            >
              <div className="board-wrap">
                <div id="pzBoard">
                  <PreviewBoard ply={ply} />
                </div>
              </div>
            </div>
          </div>
          <div className="gcol" style={{ alignContent: "start" }}>
            <div className="panel pad">
              <div className="ph">
                <h3>White to move</h3>
                <span className="r">Mate in 2</span>
              </div>
              <div className="steps" id="pzSteps">
                <div className={ply > 30 ? "done" : undefined}>
                  <i>1</i>Forcing first move
                </div>
                <div className={ply > 31 ? "done" : undefined}>
                  <i>2</i>Black&apos;s reply
                </div>
                <div className={ply > 32 ? "done" : undefined}>
                  <i>3</i>Deliver mate
                </div>
              </div>
              <div
                style={{
                  fontSize: "13.5px",
                  color: "var(--ink2)",
                  minHeight: "38px",
                }}
                id="pzFb"
              >
                {feedback}
              </div>
              <div className="acts">
                <button className="btn" id="pzHint" onClick={hint}>
                  Hint
                </button>
                <button className="btn blue" id="pzNext" onClick={next}>
                  Show move
                </button>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>This week</h3>
              </div>
              <div className="rates">
                <div className="rate">
                  <b>84%</b>
                  <span>Solved</span>
                </div>
                <div className="rate">
                  <b>1712</b>
                  <span>Rating</span>
                </div>
                <div className="rate">
                  <b>126</b>
                  <span>Puzzles</span>
                </div>
              </div>
              <div className="tags" style={{ marginTop: "14px" }}>
                <span>Deflection</span>
                <span>Queen sacrifice</span>
                <span>Back-rank</span>
                <span>Pin</span>
              </div>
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
              Free: 5 a day. Premium: unlimited rated puzzles.
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
