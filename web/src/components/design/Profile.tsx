"use client";

import Shell from "./Shell";
import SymbolIcon from "./SymbolIcon";
import { RatingChart } from "./Replay";
import { useSession, signOut } from "next-auth/react";

export default function Profile() {
  const { data: session } = useSession();
  const email = session?.user?.email ?? "";
  const name = session?.user?.name ?? (email.split("@")[0] || "Player");
  return (
    <Shell screen="profile">
      <section className="screen on" id="s-profile">
        <div className="topbar">
          <h2>Profile</h2>
          <div className="r">
            <button className="btn sm">Settings</button>
            <button className="btn sm">Friends</button>
            <button
              className="btn sm"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              Sign out
            </button>
          </div>
        </div>
        <div className="profile">
          <div className="idcard">
            <div className="panel pad">
              <div className="idhead">
                <div
                  className="avatar"
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    fontSize: "20px",
                  }}
                >
                  {name.slice(0, 2).toUpperCase()}
                </div>
                <div className="profile-identity">
                  <b title={name}>{name}</b>
                  <small title={email}>{email}</small>
                </div>
              </div>
              <div className="ratings" style={{ marginTop: "16px" }}>
                <div className="rate">
                  <b>1902</b>
                  <span>Blitz</span>
                </div>
                <div className="rate">
                  <b>1968</b>
                  <span>Rapid</span>
                </div>
                <div className="rate">
                  <b>2044</b>
                  <span>Classical</span>
                </div>
              </div>
              <div className="ratings" style={{ marginTop: "10px" }}>
                <div className="rate">
                  <b>1845</b>
                  <span>Daily</span>
                </div>
                <div className="rate">
                  <b>1810</b>
                  <span>EV Chess</span>
                </div>
                <div className="rate">
                  <b>1712</b>
                  <span>Puzzles</span>
                </div>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Badges</h3>
                <span className="r">12</span>
              </div>
              <div className="badges">
                <div className="badge">
                  <div className="bi">
                    <SymbolIcon name="i-star" />
                  </div>
                  <span>
                    Triple
                    <br />
                    brilliance
                  </span>
                </div>
                <div className="badge">
                  <div className="bi">
                    <SymbolIcon name="i-bolt" />
                  </div>
                  <span>
                    Blitz
                    <br />
                    streak 10
                  </span>
                </div>
                <div className="badge">
                  <div className="bi">
                    <SymbolIcon name="i-trophy" />
                  </div>
                  <span>
                    Arena
                    <br />
                    finalist
                  </span>
                </div>
                <div className="badge">
                  <div className="bi">
                    <SymbolIcon name="i-puzzle" />
                  </div>
                  <span>
                    1000
                    <br />
                    puzzles
                  </span>
                </div>
              </div>
            </div>
            <div className="panel pad">
              <div className="ph">
                <h3>Fair play</h3>
                <span className="pill green">Clean record</span>
              </div>
              <div className="kv">
                <span>Games reviewed</span>312
              </div>
              <div className="kv">
                <span>Reports</span>0
              </div>
            </div>
          </div>
          <div
            className="gcol"
            style={{ gridTemplateRows: "auto 1fr", minHeight: "0" }}
          >
            <div className="panel pad chartbox">
              <div className="ph">
                <h3>Blitz rating</h3>
                <span className="r">Last 90 days · +112</span>
              </div>
              <RatingChart />
            </div>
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
                <h3>Recent games</h3>
                <span className="r">312 total</span>
              </div>
              <div style={{ overflow: "auto", minHeight: "0" }}>
                <table className="hist">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Opponent</th>
                      <th>Format</th>
                      <th>Moves</th>
                      <th>Accuracy</th>
                      <th>Rating</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="res w">W</span>
                      </td>
                      <td>valerian.r 2214</td>
                      <td>Blitz 5 | 3</td>
                      <td>17</td>
                      <td>97.8</td>
                      <td className="up">+7</td>
                      <td>
                        <button className="btn sm" data-route="/review">
                          Review
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="res l">L</span>
                      </td>
                      <td>nordic_rook 2341</td>
                      <td>Blitz 3 | 2</td>
                      <td>41</td>
                      <td>78.4</td>
                      <td className="down">-9</td>
                      <td>
                        <button className="btn sm" data-route="/review">
                          Review
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="res w">W</span>
                      </td>
                      <td>elena_k 1877</td>
                      <td>Rapid 10 min</td>
                      <td>34</td>
                      <td>88.1</td>
                      <td className="up">+6</td>
                      <td>
                        <button className="btn sm" data-route="/review">
                          Review
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="res d">D</span>
                      </td>
                      <td>d4_or_bust 2198</td>
                      <td>Standard 15 | 10</td>
                      <td>52</td>
                      <td>84.0</td>
                      <td className="down">-3</td>
                      <td>
                        <button className="btn sm" data-route="/review">
                          Review
                        </button>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="res w">W</span>
                      </td>
                      <td>tal_fan_91 1640</td>
                      <td>EV Chess 5 | 0</td>
                      <td>23</td>
                      <td>91.6</td>
                      <td className="up">+5</td>
                      <td>
                        <button className="btn sm" data-route="/review">
                          Review
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
