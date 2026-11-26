import { TimeControls } from "./Setup";
import SymbolIcon from "./SymbolIcon";
import { PreviewBoard } from "./Replay";

export default function Lobby({
  name,
  children,
  time,
  selectTime,
}: {
  name: string;
  children?: React.ReactNode;
  time: number;
  selectTime: (time: number) => void;
}) {
  return (
    <section className="screen on" id="s-lobby">
      <div className="lobby">
        <div className="lobby-l">
          <h1 className="hello">
            Welcome back, {name}
            <span>Ranked play. Blitz rating 1902.</span>
          </h1>
          <div className="modes">
            <button className="mode human" data-route="/play">
              <div className="ic">
                <SymbolIcon name="p-wn" className="pc" viewBox="0 0 40 40" />
              </div>
              <div>
                <h3>Play Game</h3>
                <p>Ranked match against a player near your rating</p>
              </div>
              <span className="go">
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </button>
            <button className="mode bot" data-route="/game">
              <div className="ic">
                <SymbolIcon
                  name="i-bot"
                  style={{
                    width: "30px",
                    height: "30px",
                    fill: "none",
                    stroke: "#fff",
                    strokeWidth: "1.7",
                  }}
                />
              </div>
              <div>
                <h3>Play locally</h3>
                <p>Two players on this device</p>
              </div>
              <span className="go">
                <svg>
                  <use href="#i-arrow" />
                </svg>
              </span>
            </button>
          </div>
          <TimeControls time={time} selectTime={selectTime} custom />
          <div className="duo">
            <div className="panel pad">
              <div className="ph">
                <h3>Daily puzzle</h3>
                <span className="r">Mate in 2</span>
              </div>
              <div className="dailyp">
                <div className="board-wrap">
                  <div id="dailyBoard">
                    <PreviewBoard ply={30} coords={false} />
                  </div>
                </div>
                <div style={{ minWidth: "0" }}>
                  <div style={{ fontSize: "14px", fontWeight: "700" }}>
                    White to move
                  </div>
                  <div
                    style={{
                      fontSize: "12.5px",
                      color: "var(--ink3)",
                      margin: "2px 0 12px",
                    }}
                  >
                    From your win against valerian.r
                  </div>
                  <div
                    className="kv"
                    style={{ borderTop: "0", paddingTop: "0" }}
                  >
                    <span>Streak</span>9 days
                  </div>
                  <div className="kv">
                    <span>Puzzle rating</span>1712
                  </div>
                  <div className="kv">
                    <span>Theme</span>Deflection
                  </div>
                  <button
                    className="btn blue sm"
                    style={{ marginTop: "12px" }}
                    data-route="/puzzles"
                  >
                    Solve
                  </button>
                </div>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Your week</h3>
                <span className="r">Blitz</span>
              </div>
              <div className="wk">
                <div>
                  <b>38</b>
                  <small>Games</small>
                </div>
                <div>
                  <b>61%</b>
                  <small>Win rate</small>
                </div>
                <div>
                  <b>+24</b>
                  <small>Rating</small>
                </div>
              </div>
              <div className="kv" style={{ marginTop: "12px" }}>
                <span>Best win</span>vs 2214
              </div>
              <div className="kv">
                <span>Next event</span>Friday Blitz Arena
              </div>
              <div className="kv">
                <span>Daily games</span>2 in progress
              </div>
            </div>
          </div>
        </div>
        <div className="side-col">
          <div className="rates">
            <div className="rate">
              <b>1902</b>
              <span>Blitz</span> <i>+24</i>
            </div>
            <div className="rate">
              <b>1968</b>
              <span>Rapid</span> <i>+8</i>
            </div>
            <div className="rate">
              <b>2044</b>
              <span>Classical</span> <i>+12</i>
            </div>
          </div>
          <div className="panel pad">
            <div className="ph">
              <h3>Ongoing games</h3>
              <span className="r">3 &middot; your move in 2</span>
            </div>
            <div className="resume">
              <div className="board-wrap">
                <div id="resumeBoard">
                  <PreviewBoard ply={23} coords={false} />
                </div>
              </div>
              <div>
                <b>vs valerian.r</b>
                <small>Blitz 5 | 3 &middot; 2:14 left</small>
                <button className="btn blue sm" data-route="/game">
                  Continue
                </button>
              </div>
            </div>
            <div className="ogrow">
              <span className="dot2"></span>
              <div>
                <b>vs nordic_rook</b>
                <small>Daily 24 hours &middot; your move, 19 h left</small>
              </div>
              <button className="btn sm" data-route="/game">
                Play
              </button>
            </div>
            <div className="ogrow">
              <span className="dot2 dim"></span>
              <div>
                <b>vs elena_k</b>
                <small>Daily 72 hours &middot; waiting for them</small>
              </div>
              <button className="btn sm" data-route="/game">
                View
              </button>
            </div>
          </div>
          <div
            className="panel pad"
            style={{
              display: "grid",
              gridTemplateRows: "auto 1fr",
              minHeight: "0",
            }}
          >
            <div className="ph">
              <h3>Friends online</h3>
              <span className="r">6</span>
            </div>
            <div className="friends">
              <div className="fr">
                <div className="avatar o">VR</div>
                <div>
                  <b>valerian.r</b>
                  <small>2214 · Playing</small>
                </div>
                <button className="btn sm">Watch</button>
              </div>
              <div className="fr">
                <div className="avatar o">NK</div>
                <div>
                  <b>nordic_rook</b>
                  <small>2341 · Idle</small>
                </div>
                <button className="btn sm">Challenge</button>
              </div>
              <div className="fr">
                <div className="avatar o">EK</div>
                <div>
                  <b>elena_k</b>
                  <small>1877 · Idle</small>
                </div>
                <button className="btn sm">Challenge</button>
              </div>
              <div className="fr">
                <div className="avatar o">D4</div>
                <div>
                  <b>d4_or_bust</b>
                  <small>2198 · Puzzles</small>
                </div>
                <button className="btn sm">Challenge</button>
              </div>
              <div className="fr">
                <div className="avatar o">TF</div>
                <div>
                  <b>tal_fan_91</b>
                  <small>1640 · Idle</small>
                </div>
                <button className="btn sm">Challenge</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
