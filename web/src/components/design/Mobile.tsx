"use client";

import Preview3D, { previewPalette } from "./Preview3D";
import { pieces, boards } from "./set-data";
import { PieceTile } from "./SetOptions";
import Shell from "./Shell";
import SymbolIcon from "./SymbolIcon";
import { PreviewBoard, EvalFill, RatingChart } from "./Replay";
import type { CSSProperties } from "react";

export default function Mobile() {
  return (
    <Shell screen="mobile">
      <section className="screen on" id="s-mobile">
        <div className="topbar">
          <h2>Mobile app</h2>
          <span className="pill blue">iOS and Android</span>
          <span className="pill amber">9 screens</span>
          <div className="r">
            <span className="chip">390 x 844 · one account, one rating</span>
          </div>
        </div>
        <div className="mobile">
          <div className="mslot">
            <div className="mframe" data-m="01-sign-in">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mbody mcenter">
                  <div className="mbrand">
                    <div
                      className="mmk"
                      role="img"
                      aria-label="Kingsforchess.com"
                    ></div>
                    <div>
                      <b>
                        <i>Kings</i>forchess<i>.com</i>
                      </b>
                      <span>THE THRILL OF CHESS</span>
                    </div>
                  </div>
                  <div className="mboardcard">
                    <div id="mb-signin">
                      <PreviewBoard ply={8} coords={false} />
                    </div>
                  </div>
                  <h3 className="mh3">Enter the arena</h3>
                  <div className="minput">Email address</div>
                  <div className="minput">Password</div>
                  <div className="mrow-sm">
                    <span>
                      <i className="mcheck"></i>Remember me
                    </span>
                    <a>Forgot?</a>
                  </div>
                  <button className="mbtn red">Sign in &amp; play</button>
                  <div className="msep">or continue with</div>
                  <div className="mduo">
                    <button className="mbtn ghost">
                      <SymbolIcon name="i-google" className="mi" />
                      Google
                    </button>
                    <button className="mbtn ghost">
                      <SymbolIcon name="i-apple" className="mi" />
                      Apple
                    </button>
                  </div>
                  <div className="mfoot-link">
                    New here? <b>Create free account</b>
                  </div>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Sign in</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="02-home">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mtop">
                  <div className="mav">RB</div>
                  <div className="mtop-t">
                    <b>Welcome back, Robert</b>
                    <span>Ranked · Blitz 1902</span>
                  </div>
                  <div className="mico">
                    <SymbolIcon name="i-bolt" className="mi" />
                  </div>
                </div>
                <div className="mbody">
                  <button className="mplay blue">
                    <span className="mplay-ic">
                      <SymbolIcon
                        name="p-wn"
                        className="pc"
                        viewBox="0 0 40 40"
                      />
                    </span>
                    <span>
                      <b>Play online</b>
                      <small>Ranked · 5 | 3</small>
                    </span>
                    <SymbolIcon name="i-arrow" className="mi arrow" />
                  </button>
                  <button className="mplay red">
                    <span className="mplay-ic">
                      <SymbolIcon name="i-bot" className="mi bot" />
                    </span>
                    <span>
                      <b>Play the computer</b>
                      <small>Bots 800 to 2600</small>
                    </span>
                    <SymbolIcon name="i-arrow" className="mi arrow" />
                  </button>
                  <div className="mchips">
                    <span>1 min</span>
                    <span className="on">5 | 3</span>
                    <span>10 min</span>
                    <span>30 min</span>
                    <span>24 h</span>
                    <span>72 h</span>
                  </div>
                  <div className="mcard mresume">
                    <div className="mini">
                      <div id="mb-resume">
                        <PreviewBoard ply={23} coords={false} />
                      </div>
                    </div>
                    <div className="mresume-t">
                      <b>3 ongoing games</b>
                      <small>vs valerian.r · your move, 2:14</small>
                      <span className="mtag blue">Continue</span>
                    </div>
                  </div>
                  <div className="mcard">
                    <div className="mcard-h">
                      <b>Daily puzzle</b>
                      <span>Mate in 2</span>
                    </div>
                    <div className="mresume">
                      <div className="mini">
                        <div id="mb-daily">
                          <PreviewBoard ply={30} coords={false} />
                        </div>
                      </div>
                      <div className="mresume-t">
                        <b>White to move</b>
                        <small>Streak 9 · Rating 1712</small>
                        <span className="mtag ghost">Solve</span>
                      </div>
                    </div>
                  </div>
                  <div className="mstats3">
                    <div>
                      <b>1902</b>
                      <small>Blitz</small>
                    </div>
                    <div>
                      <b>1968</b>
                      <small>Rapid</small>
                    </div>
                    <div>
                      <b>2044</b>
                      <small>Classical</small>
                    </div>
                  </div>
                </div>
                <div className="mtabs">
                  <span className="on">
                    <SymbolIcon name="i-home" className="mi" />
                    Home
                  </span>
                  <span>
                    <SymbolIcon name="i-play" className="mi" />
                    Play
                  </span>
                  <span>
                    <SymbolIcon name="i-puzzle" className="mi" />
                    Puzzles
                  </span>
                  <span>
                    <SymbolIcon name="i-sets" className="mi" />
                    Sets
                  </span>
                  <span>
                    <SymbolIcon name="i-user" className="mi" />
                    Profile
                  </span>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Home</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="03-start-game">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mtop dim">
                  <div className="mav">RB</div>
                  <div className="mtop-t">
                    <b>Welcome back, Robert</b>
                    <span>Ranked · Blitz 1902</span>
                  </div>
                </div>
                <div className="mbody dim">
                  <button className="mplay blue">
                    <span className="mplay-ic">
                      <SymbolIcon
                        name="p-wn"
                        className="pc"
                        viewBox="0 0 40 40"
                      />
                    </span>
                    <span>
                      <b>Play online</b>
                      <small>Ranked · 5 | 3</small>
                    </span>
                  </button>
                  <button className="mplay red">
                    <span className="mplay-ic">
                      <SymbolIcon name="i-bot" className="mi bot" />
                    </span>
                    <span>
                      <b>Play the computer</b>
                      <small>Bots 800 to 2600</small>
                    </span>
                  </button>
                </div>
                <div className="msheet">
                  <div className="mgrab"></div>
                  <div className="msheet-h">
                    <b>Start game</b>
                    <span className="mclose">
                      <svg className="mi">
                        <use href="#i-close" />
                      </svg>
                    </span>
                  </div>
                  <div className="mlbl">TIME CONTROL</div>
                  <div className="mgrid3">
                    <span>
                      1 min<small>Bullet</small>
                    </span>
                    <span>
                      3 | 2<small>Blitz</small>
                    </span>
                    <span className="on">
                      5 | 3<small>Blitz</small>
                    </span>
                    <span>
                      10 min<small>Rapid</small>
                    </span>
                    <span>
                      15 | 10<small>Rapid</small>
                    </span>
                    <span>
                      30 min<small>Classical</small>
                    </span>
                    <span>
                      24 hours<small>Daily</small>
                    </span>
                    <span>
                      72 hours<small>Daily</small>
                    </span>
                  </div>
                  <div className="mlbl">GAME SETTINGS · YOUR SIDE</div>
                  <div className="msides">
                    <span>
                      <SymbolIcon
                        name="p-wk"
                        className="pc"
                        viewBox="0 0 40 40"
                      />
                      White
                    </span>
                    <span className="on">
                      <em>
                        <svg className="pc" viewBox="0 0 40 40">
                          <use href="#p-wk" />
                        </svg>
                        <SymbolIcon
                          name="p-bk"
                          className="pc"
                          viewBox="0 0 40 40"
                        />
                      </em>
                      Random
                    </span>
                    <span>
                      <SymbolIcon
                        name="p-bk"
                        className="pc"
                        viewBox="0 0 40 40"
                      />
                      Black
                    </span>
                  </div>
                  <div className="mlbl">VARIANT &middot; 2 TOTAL</div>
                  <div className="mopts">
                    <span className="on">
                      <i></i>
                      <b>Standard chess</b>
                      <em>Draw penalty scoring</em>
                    </span>
                    <span>
                      <i></i>
                      <b>EV Chess</b>
                      <em>Capture the king</em>
                    </span>
                  </div>
                  <div className="mlbl">SCORING</div>
                  <div className="mseg2">
                    <span className="on">
                      <b>Ranked</b>
                      <small>Default</small>
                    </span>
                    <span>
                      <b>Unranked</b>
                      <small>No rating change</small>
                    </span>
                  </div>
                  <div className="mswitch">
                    <div>
                      <b>Private room</b>
                      <small>Share an invite code</small>
                    </div>
                    <i className="msw"></i>
                  </div>
                  <button className="mbtn red">Start game</button>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Start game</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="04-live-game">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mgame-h">
                  <span className="mtag ghost">Blitz 5 | 3</span>
                  <span className="mtag blue">Ranked</span>
                  <span className="mtag green">Server clock</span>
                </div>
                <div className="mplayer">
                  <div className="mav sm o">VR</div>
                  <div>
                    <b>valerian.r</b>
                    <small>2214 · Oman</small>
                  </div>
                  <div className="mclk">2:14</div>
                </div>
                <div className="mboard-full">
                  <div className="mevbar" id="mev-game">
                    <EvalFill ply={24} mobile />
                  </div>
                  <div className="mbf">
                    <div id="mb-game">
                      <PreviewBoard ply={24} coords={false} />
                    </div>
                  </div>
                </div>
                <div className="mplayer">
                  <div className="mav sm">RB</div>
                  <div>
                    <b>robert.k</b>
                    <small>1902 · Your move</small>
                  </div>
                  <div className="mclk on">4:31</div>
                </div>
                <div className="mmoves">
                  <span>11. Bxb5+</span>
                  <span>Nbd7</span>
                  <span className="on">12. O-O-O</span>
                  <span>Rd8</span>
                  <span>13. Rxd7</span>
                </div>
                <div className="macts3">
                  <button>Offer draw</button>
                  <button>Resign</button>
                  <button>Chat</button>
                </div>
                <div className="mcard" style={{ margin: "12px 18px 0" }}>
                  <div className="mcard-h">
                    <b>Rating at stake</b>
                    <span>Philidor Defence</span>
                  </div>
                  <div className="mstats3">
                    <div>
                      <b className="win">+7</b>
                      <small>Win</small>
                    </div>
                    <div>
                      <b>+1</b>
                      <small>Draw</small>
                    </div>
                    <div>
                      <b className="loss">-8</b>
                      <small>Loss</small>
                    </div>
                  </div>
                  <div
                    className="mstand"
                    style={{
                      borderTop: "1px solid var(--line)",
                      marginTop: "10px",
                      paddingTop: "9px",
                    }}
                  >
                    <span>Server clock · 38 ms</span>
                    <b className="ok">Verified</b>
                  </div>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Live game</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="05-game-review">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mtop">
                  <div className="mback">
                    <SymbolIcon name="i-arrow" className="mi" />
                  </div>
                  <div className="mtop-t">
                    <b>Game review</b>
                    <span>Win by checkmate · 17 moves</span>
                  </div>
                </div>
                <div className="macc">
                  <div>
                    <b>97.8</b>
                    <small>You</small>
                  </div>
                  <div className="mvs">vs</div>
                  <div>
                    <b className="dim2">41.2</b>
                    <small>valerian.r</small>
                  </div>
                </div>
                <div className="mboard-full">
                  <div className="mevbar" id="mev-rev">
                    <EvalFill ply={31} mobile />
                  </div>
                  <div className="mbf">
                    <div id="mb-review">
                      <PreviewBoard ply={31} coords={false} />
                    </div>
                  </div>
                </div>
                <div className="mcard coach">
                  <div className="mcoach-h">
                    <span className="cl c-brilliant">!!</span>
                    <b>16. Qb8+ · Brilliant</b>
                  </div>
                  <p>
                    The knight has to take, which pulls it off d7 and leaves the
                    mating square open.
                  </p>
                </div>
                <div className="mqual">
                  <span className="cl c-brilliant">3</span>
                  <span className="cl c-best">9</span>
                  <span className="cl c-good">2</span>
                  <span className="cl c-inacc">0</span>
                  <span className="cl c-blunder">0</span>
                  <em>Your move quality</em>
                </div>
                <div className="mnav">
                  <button>
                    <SymbolIcon name="i-first" className="mi f" />
                  </button>
                  <button>
                    <SymbolIcon name="i-prev" className="mi f" />
                  </button>
                  <button className="wide">16. Qb8+</button>
                  <button>
                    <SymbolIcon name="i-next" className="mi f" />
                  </button>
                  <button>
                    <SymbolIcon name="i-last" className="mi f" />
                  </button>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Game review</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="06-puzzles">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mtop">
                  <div className="mtop-t">
                    <b>Puzzles</b>
                    <span>From your own games</span>
                  </div>
                  <div className="mtag amber">Streak 9</div>
                </div>
                <div className="mboard-full">
                  <div className="mbf">
                    <div id="mb-puzzle">
                      <PreviewBoard ply={30} coords={false} />
                    </div>
                  </div>
                </div>
                <div className="mpz">
                  <b>White to move</b>
                  <span>Mate in 2 · rated 1640</span>
                </div>
                <div className="msteps">
                  <span className="done">
                    <i>1</i>Forcing first move
                  </span>
                  <span>
                    <i>2</i>Black&apos;s reply
                  </span>
                  <span>
                    <i>3</i>Deliver mate
                  </span>
                </div>
                <div className="mduo">
                  <button className="mbtn ghost">Hint</button>
                  <button className="mbtn blue">Show move</button>
                </div>
                <div className="mstats3" style={{ marginTop: "12px" }}>
                  <div>
                    <b>1712</b>
                    <small>Puzzle rating</small>
                  </div>
                  <div>
                    <b>84%</b>
                    <small>Solved</small>
                  </div>
                  <div>
                    <b>126</b>
                    <small>This week</small>
                  </div>
                </div>
                <div className="mtabs">
                  <span>
                    <SymbolIcon name="i-home" className="mi" />
                    Home
                  </span>
                  <span>
                    <SymbolIcon name="i-play" className="mi" />
                    Play
                  </span>
                  <span className="on">
                    <SymbolIcon name="i-puzzle" className="mi" />
                    Puzzles
                  </span>
                  <span>
                    <SymbolIcon name="i-sets" className="mi" />
                    Sets
                  </span>
                  <span>
                    <SymbolIcon name="i-user" className="mi" />
                    Profile
                  </span>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Puzzles</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="07-tournaments">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mtop">
                  <div className="mtop-t">
                    <b>Tournaments</b>
                    <span>Gulf Rapid Championship live</span>
                  </div>
                </div>
                <div className="mseg">
                  <span className="on">Upcoming</span>
                  <span>Live</span>
                  <span>My events</span>
                </div>
                <div className="mbody tight">
                  <div className="mev">
                    <div className="mev-d">
                      <b>18</b>
                      <small>Sep</small>
                    </div>
                    <div>
                      <b>Friday Blitz Arena</b>
                      <small>3 | 2 · 90 min · 1,204 in</small>
                    </div>
                    <span className="mtag red">Join</span>
                  </div>
                  <div className="mev">
                    <div className="mev-d">
                      <b>20</b>
                      <small>Sep</small>
                    </div>
                    <div>
                      <b>Gulf Rapid League R4</b>
                      <small>League then round robin</small>
                    </div>
                    <span className="mtag ghost">View</span>
                  </div>
                  <div className="mev">
                    <div className="mev-d">
                      <b>22</b>
                      <small>Sep</small>
                    </div>
                    <div>
                      <b>EV Chess Open</b>
                      <small>King capture wins · 5 | 0</small>
                    </div>
                    <span className="mtag ghost">Enter</span>
                  </div>
                  <div className="mev">
                    <div className="mev-d">
                      <b>27</b>
                      <small>Sep</small>
                    </div>
                    <div>
                      <b>Members Classical Cup</b>
                      <small>30 | 0 · Swiss · 7 rounds</small>
                    </div>
                    <span className="mtag ghost">Enter</span>
                  </div>
                  <div className="mcard">
                    <div className="mcard-h">
                      <b>Standings</b>
                      <span>Round 6 of 7</span>
                    </div>
                    <div className="mstand">
                      <span>
                        <i>1</i>sahar.mirza
                      </span>
                      <b>5.0</b>
                    </div>
                    <div className="mstand">
                      <span>
                        <i>2</i>valerian.r
                      </span>
                      <b>4.5</b>
                    </div>
                    <div className="mstand">
                      <span>
                        <i>3</i>nordic_rook
                      </span>
                      <b>4.0</b>
                    </div>
                    <div className="mstand me">
                      <span>
                        <i>4</i>robert.k
                      </span>
                      <b>3.5</b>
                    </div>
                  </div>
                </div>
                <div className="mtabs">
                  <span>
                    <SymbolIcon name="i-home" className="mi" />
                    Home
                  </span>
                  <span className="on">
                    <SymbolIcon name="i-trophy" className="mi" />
                    Events
                  </span>
                  <span>
                    <SymbolIcon name="i-puzzle" className="mi" />
                    Puzzles
                  </span>
                  <span>
                    <SymbolIcon name="i-sets" className="mi" />
                    Sets
                  </span>
                  <span>
                    <SymbolIcon name="i-user" className="mi" />
                    Profile
                  </span>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Tournaments</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="08-chess-sets-3d">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mtop">
                  <div className="mtop-t">
                    <b>Chess sets</b>
                    <span>Standard free &middot; rest with membership</span>
                  </div>
                  <div className="mseg sm">
                    <span>2D</span>
                    <span className="on">3D</span>
                  </div>
                </div>
                <div className="m3dstage">
                  <Preview3D
                    compact
                    palette={previewPalette(pieces[3].c, "#EBF0FC", "#4771D6")}
                  />
                </div>
                <div className="mtiles">
                  <div className="mtile">
                    <span className="mlock">
                      <svg>
                        <use href="#i-lock" />
                      </svg>
                    </span>
                    <div className="mtile-v">
                      <PieceTile
                        colors={pieces[3].c}
                        light={boards[0].l}
                        dark={boards[0].d}
                        beveled={true}
                      />
                    </div>
                    <b>Royal 3D</b>
                    <small className="prem">Premium</small>
                  </div>
                  <div className="mtile">
                    <span className="mlock">
                      <svg>
                        <use href="#i-lock" />
                      </svg>
                    </span>
                    <div className="mtile-v">
                      <PieceTile
                        colors={pieces[6].c}
                        light={boards[2].l}
                        dark={boards[2].d}
                        beveled={true}
                      />
                    </div>
                    <b>Marble 3D</b>
                    <small className="prem">Premium</small>
                  </div>
                  <div className="mtile on">
                    <div className="mtile-v">
                      <PieceTile
                        colors={pieces[0].c}
                        light={boards[0].l}
                        dark={boards[0].d}
                        beveled={false}
                      />
                    </div>
                    <b>Standard</b>
                    <small>Free</small>
                  </div>
                  <div className="mtile">
                    <span className="mlock">
                      <svg>
                        <use href="#i-lock" />
                      </svg>
                    </span>
                    <div className="mtile-v">
                      <PieceTile
                        colors={pieces[1].c}
                        light={boards[1].l}
                        dark={boards[1].d}
                        beveled={false}
                      />
                    </div>
                    <b>Viking</b>
                    <small className="prem">Premium</small>
                  </div>
                </div>
                <div className="mlbl" style={{ padding: "0 18px" }}>
                  BOARDS
                </div>
                <div className="mtiles">
                  <div className="mtile on">
                    <div
                      className="mtile-v bd"
                      style={
                        { "--l": "#ebf0fc", "--d": "#4771d6" } as CSSProperties
                      }
                    ></div>
                    <b>Standard</b>
                    <small>Free</small>
                  </div>
                  <div className="mtile">
                    <span className="mlock">
                      <svg>
                        <use href="#i-lock" />
                      </svg>
                    </span>
                    <div
                      className="mtile-v bd"
                      style={
                        { "--l": "#e9d7b8", "--d": "#9a7853" } as CSSProperties
                      }
                    ></div>
                    <b>Viking oak</b>
                    <small className="prem">Premium</small>
                  </div>
                  <div className="mtile">
                    <span className="mlock">
                      <svg>
                        <use href="#i-lock" />
                      </svg>
                    </span>
                    <div
                      className="mtile-v bd"
                      style={
                        { "--l": "#dfe4ec", "--d": "#6e7c96" } as CSSProperties
                      }
                    ></div>
                    <b>Medieval</b>
                    <small className="prem">Premium</small>
                  </div>
                  <div className="mtile">
                    <span className="mlock">
                      <svg>
                        <use href="#i-lock" />
                      </svg>
                    </span>
                    <div
                      className="mtile-v bd"
                      style={
                        { "--l": "#eeeed2", "--d": "#769656" } as CSSProperties
                      }
                    ></div>
                    <b>Tournament</b>
                    <small className="prem">Premium</small>
                  </div>
                </div>
                <div className="mpremium">
                  <div>
                    <b>Unlock Viking, Medieval, 3D and 12 more sets</b>
                    <small>$7.99 / month · 7-day free trial</small>
                  </div>
                  <span className="mtag red">Premium</span>
                </div>
                <div className="mtabs">
                  <span>
                    <SymbolIcon name="i-home" className="mi" />
                    Home
                  </span>
                  <span>
                    <SymbolIcon name="i-play" className="mi" />
                    Play
                  </span>
                  <span>
                    <SymbolIcon name="i-puzzle" className="mi" />
                    Puzzles
                  </span>
                  <span className="on">
                    <SymbolIcon name="i-sets" className="mi" />
                    Sets
                  </span>
                  <span>
                    <SymbolIcon name="i-user" className="mi" />
                    Profile
                  </span>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Chess sets (3D)</div>
          </div>

          <div className="mslot">
            <div className="mframe" data-m="09-profile">
              <div className="mdev">
                <div className="mstat">
                  <span>9:41</span>
                  <i className="island"></i>
                  <span className="mstat-r">
                    <b className="sig"></b>
                    <b className="wifi"></b>
                    <b className="bat"></b>
                  </span>
                </div>
                <div className="mprof">
                  <div className="mav lg">RB</div>
                  <div>
                    <b>robert.k</b>
                    <small>Member since 2024 · United Kingdom</small>
                    <span className="mtag green">Clean fair-play record</span>
                  </div>
                </div>
                <div className="mbody tight">
                  <div className="mrates">
                    <div>
                      <b>1902</b>
                      <small>Blitz</small>
                    </div>
                    <div>
                      <b>1968</b>
                      <small>Rapid</small>
                    </div>
                    <div>
                      <b>2044</b>
                      <small>Classical</small>
                    </div>
                    <div>
                      <b>1845</b>
                      <small>Daily</small>
                    </div>
                    <div>
                      <b>1810</b>
                      <small>EV Chess</small>
                    </div>
                    <div>
                      <b>1712</b>
                      <small>Puzzles</small>
                    </div>
                  </div>
                  <div className="mcard">
                    <div className="mcard-h">
                      <b>Blitz rating</b>
                      <span>90 days · +112</span>
                    </div>
                    <RatingChart mobile />
                  </div>
                  <div className="mcard">
                    <div className="mcard-h">
                      <b>Recent games</b>
                      <span>312 total</span>
                    </div>
                    <div className="mgame">
                      <i className="res w">W</i>
                      <span>
                        valerian.r 2214<small>Blitz 5 | 3 · 97.8</small>
                      </span>
                      <b className="up">+7</b>
                    </div>
                    <div className="mgame">
                      <i className="res l">L</i>
                      <span>
                        nordic_rook 2341<small>Blitz 3 | 2 · 78.4</small>
                      </span>
                      <b className="down">-9</b>
                    </div>
                    <div className="mgame">
                      <i className="res w">W</i>
                      <span>
                        elena_k 1877<small>Rapid 10 · 88.1</small>
                      </span>
                      <b className="up">+6</b>
                    </div>
                  </div>
                </div>
                <div className="mtabs">
                  <span>
                    <SymbolIcon name="i-home" className="mi" />
                    Home
                  </span>
                  <span>
                    <SymbolIcon name="i-play" className="mi" />
                    Play
                  </span>
                  <span>
                    <SymbolIcon name="i-puzzle" className="mi" />
                    Puzzles
                  </span>
                  <span>
                    <SymbolIcon name="i-sets" className="mi" />
                    Sets
                  </span>
                  <span className="on">
                    <SymbolIcon name="i-user" className="mi" />
                    Profile
                  </span>
                </div>
                <div className="mhome"></div>
              </div>
            </div>
            <div className="mcap">Profile</div>
          </div>
        </div>
      </section>
    </Shell>
  );
}
