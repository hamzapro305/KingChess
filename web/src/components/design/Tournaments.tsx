"use client";

import Shell from "./Shell";
import SymbolIcon from "./SymbolIcon";

export default function Tournaments() {
  return (
    <Shell screen="tournaments">
      <section className="screen on" id="s-tournaments">
        <div className="topbar">
          <h2>Tournaments</h2>
          <div className="r">
            <button className="btn sm">My events</button>
            <button className="btn red sm">
              <SymbolIcon name="i-plus" />
              Create
            </button>
          </div>
        </div>
        <div className="tourn">
          <div
            className="gcol"
            style={{ gridTemplateRows: "auto 1fr", minHeight: "0" }}
          >
            <div className="panel pad">
              <div className="ph">
                <h3>Gulf Rapid Championship</h3>
                <span className="pill red">Live</span>
                <span className="r">10 | 5 · 32 players</span>
              </div>
              <div className="phases">
                <div className="phase">
                  <b>League phase</b>
                  <span>
                    sahar.mirza<b>6.5</b>
                  </span>
                  <span>
                    nordic_rook<b>6.0</b>
                  </span>
                  <span>
                    d4_or_bust<b>4.5</b>
                  </span>
                </div>
                <div className="arrow">
                  <SymbolIcon name="i-arrow" />
                </div>
                <div className="phase">
                  <b>Round robin</b>
                  <span>
                    sahar.mirza<b>5.0</b>
                  </span>
                  <span>
                    valerian.r<b>4.5</b>
                  </span>
                  <span>
                    robert.k<b>3.5</b>
                  </span>
                </div>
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
                <h3>Upcoming</h3>
                <span className="r">Round 6 of 7 live</span>
              </div>
              <div className="evlist">
                <div className="ev">
                  <div className="dt">
                    <b>18</b>
                    <span>Sep</span>
                  </div>
                  <div>
                    <h4>Friday Blitz Arena</h4>
                    <small>3 | 2 · 90 min · 1,204 registered</small>
                  </div>
                  <button className="btn red sm">Join</button>
                </div>
                <div className="ev">
                  <div className="dt">
                    <b>20</b>
                    <span>Sep</span>
                  </div>
                  <div>
                    <h4>Gulf Rapid League · round 4</h4>
                    <small>League then round robin · clubs only</small>
                  </div>
                  <button className="btn sm">View</button>
                </div>
                <div className="ev">
                  <div className="dt">
                    <b>22</b>
                    <span>Sep</span>
                  </div>
                  <div>
                    <h4>EV Chess Open</h4>
                    <small>King capture wins · 5 | 0</small>
                  </div>
                  <button className="btn sm">Register</button>
                </div>
                <div className="ev">
                  <div className="dt">
                    <b>27</b>
                    <span>Sep</span>
                  </div>
                  <div>
                    <h4>Members Classical Cup</h4>
                    <small>30 | 0 · Swiss · 7 rounds</small>
                  </div>
                  <button className="btn sm">Register</button>
                </div>
              </div>
            </div>
          </div>
          <div
            className="gcol"
            style={{ gridTemplateRows: "1fr auto", minHeight: "0" }}
          >
            <div
              className="panel pad"
              style={{
                display: "grid",
                gridTemplateRows: "auto 1fr",
                minHeight: "0",
                overflow: "hidden",
              }}
            >
              <div className="ph">
                <h3>Standings</h3>
                <span className="r">Updated live</span>
              </div>
              <div style={{ overflow: "auto", minHeight: "0" }}>
                <table className="stand">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Player</th>
                      <th>Pts</th>
                      <th>Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>sahar.mirza</td>
                      <td>5.0</td>
                      <td>2287</td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>valerian.r</td>
                      <td>4.5</td>
                      <td>2214</td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>nordic_rook</td>
                      <td>4.0</td>
                      <td>2341</td>
                    </tr>
                    <tr className="me">
                      <td>4</td>
                      <td>robert.k</td>
                      <td>3.5</td>
                      <td>1902</td>
                    </tr>
                    <tr>
                      <td>5</td>
                      <td>d4_or_bust</td>
                      <td>3.0</td>
                      <td>2198</td>
                    </tr>
                    <tr>
                      <td>6</td>
                      <td>elena_k</td>
                      <td>2.5</td>
                      <td>1877</td>
                    </tr>
                    <tr>
                      <td>7</td>
                      <td>tal_fan_91</td>
                      <td>2.0</td>
                      <td>1640</td>
                    </tr>
                    <tr>
                      <td>8</td>
                      <td>quiet_bishop</td>
                      <td>1.5</td>
                      <td>1725</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Create</h3>
              </div>
              <div className="kv">
                <span>Format</span>League then round robin
              </div>
              <div className="kv">
                <span>Time control</span>10 | 5
              </div>
              <div className="kv">
                <span>Variant</span>Standard chess
              </div>
              <div className="kv">
                <span>Tiebreak</span>Sonneborn-Berger
              </div>
              <button
                className="btn blue wide sm"
                style={{ marginTop: "12px" }}
              >
                Open builder
              </button>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
