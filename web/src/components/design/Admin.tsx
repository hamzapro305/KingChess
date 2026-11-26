"use client";

import Shell from "./Shell";

export default function Admin() {
  return (
    <Shell screen="admin">
      <section className="screen on" id="s-admin">
        <div className="topbar">
          <h2>Admin console</h2>
          <span className="pill blue">Super admin</span>
          <div className="r">
            <button className="btn sm">Users</button>
            <button className="btn sm">Content</button>
            <button className="btn sm">Settings</button>
          </div>
        </div>
        <div className="admin">
          <div className="kpis">
            <div className="kpi">
              <small>Concurrent players</small>
              <b>41,286</b>
              <span className="up">69% of 60k</span>
            </div>
            <div className="kpi">
              <small>Games today</small>
              <b>612,904</b>
              <span className="up">+3.1%</span>
            </div>
            <div className="kpi">
              <small>Avg game length</small>
              <b>7m 42s</b>
              <span className="down">-12s</span>
            </div>
            <div className="kpi">
              <small>Premium revenue MTD</small>
              <b>$84.2k</b>
              <span className="up">+11.4%</span>
            </div>
            <div className="kpi">
              <small>Churn</small>
              <b>3.4%</b>
              <span className="down">+0.3 pts</span>
            </div>
          </div>
          <div className="admin-grid">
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
                <h3>Moderation queue</h3>
                <span className="r">23 open</span>
              </div>
              <div style={{ overflow: "auto", minHeight: "0" }}>
                <table className="queue">
                  <thead>
                    <tr>
                      <th>Account</th>
                      <th>Reason</th>
                      <th>Signal</th>
                      <th>Severity</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>quietmove99</td>
                      <td>Engine use</td>
                      <td>94% top-move, 14 games</td>
                      <td>
                        <span className="sev h">High</span>
                      </td>
                      <td>
                        <button className="btn sm">Open</button>
                      </td>
                    </tr>
                    <tr>
                      <td>fastfingers_k</td>
                      <td>Abusive chat</td>
                      <td>3 reports in 24 h</td>
                      <td>
                        <span className="sev m">Medium</span>
                      </td>
                      <td>
                        <button className="btn sm">Open</button>
                      </td>
                    </tr>
                    <tr>
                      <td>rook_and_roll</td>
                      <td>Rating manipulation</td>
                      <td>11 early resignations</td>
                      <td>
                        <span className="sev m">Medium</span>
                      </td>
                      <td>
                        <button className="btn sm">Open</button>
                      </td>
                    </tr>
                    <tr>
                      <td>stall_master</td>
                      <td>Stalling / AFK</td>
                      <td>Auto-forfeit ×6</td>
                      <td>
                        <span className="sev l">Low</span>
                      </td>
                      <td>
                        <button className="btn sm">Open</button>
                      </td>
                    </tr>
                    <tr>
                      <td>elena_k</td>
                      <td>Puzzle submission</td>
                      <td>Mate in 3, rated 1650</td>
                      <td>
                        <span className="sev l">Low</span>
                      </td>
                      <td>
                        <button className="btn sm">Open</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div
              className="gcol"
              style={{ gridTemplateRows: "auto auto 1fr", minHeight: "0" }}
            >
              <div className="panel pad">
                <div className="ph">
                  <h3>Variants</h3>
                  <span className="countchip">2 total</span>
                </div>
                <div className="toggles">
                  <div className="switchrow" style={{ borderTop: "0" }}>
                    <div>
                      <em className="vno">1</em>Standard chess
                      <small>
                        Classic rules with draw penalty. Base variant, always
                        on.
                      </small>
                    </div>
                    <span className="stepper">
                      <button>&minus;</button>
                      <b>1.4</b>
                      <button>+</button>
                    </span>
                  </div>
                  <div className="hintrow">
                    Draw penalty weight. A draw costs the higher-rated player
                    1.4&times; the normal points.
                  </div>
                  <div className="switchrow">
                    <div>
                      <em className="vno">2</em>EV Chess
                      <small>King capture wins. No checkmate needed.</small>
                    </div>
                    <button
                      className="sw"
                      role="switch"
                      aria-checked="true"
                    ></button>
                  </div>
                </div>
                <div className="ph" style={{ margin: "18px 0 10px" }}>
                  <h3>Game rules</h3>
                  <span className="r">Apply to both variants</span>
                </div>
                <div className="toggles">
                  <div className="switchrow" style={{ borderTop: "0" }}>
                    <div>
                      Auto-forfeit<small>After 60 s absent</small>
                    </div>
                    <button
                      className="sw"
                      role="switch"
                      aria-checked="true"
                    ></button>
                  </div>
                  <div className="switchrow">
                    <div>
                      Daily time-outs
                      <small>Forfeit when 24 h or 72 h expires</small>
                    </div>
                    <button
                      className="sw"
                      role="switch"
                      aria-checked="true"
                    ></button>
                  </div>
                </div>
              </div>
              <div className="panel pad">
                <div className="ph">
                  <h3>Fair play today</h3>
                </div>
                <div className="kv">
                  <span>Engine flags</span>4 accounts · 31 games
                </div>
                <div className="kv">
                  <span>Rating manipulation</span>2 linked accounts
                </div>
                <div className="kv">
                  <span>Chat reports</span>23 waiting
                </div>
              </div>
              <div
                className="panel pad"
                style={{ minHeight: "0", overflow: "auto" }}
              >
                <div className="ph">
                  <h3>Regions</h3>
                  <span className="r">Median latency</span>
                </div>
                <div className="kv">
                  <span>Middle East</span>38 ms
                </div>
                <div className="kv">
                  <span>South Asia</span>52 ms
                </div>
                <div className="kv">
                  <span>Europe</span>44 ms
                </div>
                <div className="kv">
                  <span>North America</span>
                  <span className="pill amber">81 ms</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
