"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import SymbolIcon from "./SymbolIcon";

const navigation = [
  ["/", "Home", "lobby"],
  ["/play", "Play", "game"],
  ["/puzzles", "Puzzles", "puzzles"],
  ["/review", "Review", "review"],
  ["/tournaments", "Events", "tournaments"],
  ["/sets", "Sets", "sets"],
  ["/profile", "Profile", "profile"],
  ["/mobile", "App", "mobile"],
  ["/admin", "Admin", "admin"],
];

export default function Shell({
  screen,
  children,
  onSetup,
  onAuthMode,
}: {
  screen: string;
  children: ReactNode;
  onSetup?: () => void;
  onAuthMode?: (register: boolean) => void;
}) {
  const router = useRouter();
  const { data: session } = useSession();
  const app = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [sound, setSound] = useState(false);
  const landing = screen === "landing";
  const name =
    session?.user?.name || session?.user?.email?.split("@")[0] || "Player";

  useLayoutEffect(() => {
    const root = app.current;
    if (!root) return;
    function fit() {
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.clientHeight;
      setScale(
        width > 900
          ? Math.max(0.62, Math.min(1, height / 1050, width / 1240))
          : 1,
      );
      root?.querySelectorAll<HTMLElement>(".stagebox").forEach((stage) => {
        const size = Math.max(
          0,
          Math.min(stage.clientWidth - 40, stage.clientHeight - 40, 340),
        );
        stage.style.setProperty("--b2w", size + "px");
      });
      root?.querySelectorAll<HTMLElement>(".gboard").forEach((board) => {
        const reserved = Array.from(board.children).reduce(
          (total, child) =>
            child instanceof HTMLElement && !child.classList.contains("stack")
              ? total + child.offsetHeight + 10
              : total,
          10,
        );
        const width =
          board.clientWidth - (board.querySelector(".evbar") ? 26 : 0);
        board.style.setProperty(
          "--bs",
          `${Math.max(0, Math.min(width, window.innerWidth <= 900 ? width : Math.max(200, board.clientHeight - reserved)))}px`,
        );
      });
    }
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(root);
    window.addEventListener("resize", fit);
    void document.fonts.ready.then(fit);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, []);

  function navigate(event: MouseEvent<HTMLDivElement>) {
    const target = event.target;
    if (!(target instanceof Element) || event.defaultPrevented) return;
    const route = target.closest<HTMLElement>("[data-route]")?.dataset.route;
    if (route === "/play" && onSetup) onSetup();
    else if (route) router.push(route);
    else if (target.closest('a[href="#"]')) event.preventDefault();
  }

  return (
    <div
      className="app"
      data-screen={screen}
      ref={app}
      style={{ "--s": scale } as CSSProperties}
      onClick={navigate}
    >
      <header className="topnav">
        <Link className="nvbrand" href={landing ? "/login" : "/"}>
          <span className="mk" aria-hidden="true" />
          <span className="nvwords">
            <b>
              <i>Kings</i>forchess<i>.com</i>
            </b>
            <span>THE THRILL OF CHESS</span>
          </span>
        </Link>
        {!landing && (
          <nav className="nvmenu" aria-label="Main">
            {navigation.map(([href, label, section]) => (
              <Link
                key={href}
                href={href}
                className={
                  screen === section ||
                  (screen === "setup" && section === "lobby")
                    ? "on"
                    : undefined
                }
                onClick={
                  href === "/play" && onSetup
                    ? (event) => {
                        event.preventDefault();
                        onSetup();
                      }
                    : undefined
                }
              >
                {label}
              </Link>
            ))}
          </nav>
        )}
        <div className="nvright">
          {landing ? (
            <>
              <button
                className="chip"
                aria-label="Sound"
                aria-pressed={sound}
                onClick={() => setSound(!sound)}
              >
                <SymbolIcon name="i-sound" />
              </button>
              <button className="btn sm" onClick={() => onAuthMode?.(false)}>
                Log in
              </button>
              <button className="btn red sm" onClick={() => onAuthMode?.(true)}>
                Sign up
              </button>
            </>
          ) : (
            <>
              <span className="chip">
                <SymbolIcon name="i-bolt" />
                1902
              </span>
              <Link className="btn red sm" href="/sets">
                Premium
              </Link>
              <Link className="avatar" href="/profile" aria-label="Profile">
                {name.slice(0, 2).toUpperCase()}
              </Link>
            </>
          )}
        </div>
      </header>
      <main className="stage">{children}</main>
      <footer className="sitefoot">
        <span>© 2026 Kingsforchess.com · The thrill of chess</span>
        <nav aria-label="Footer">
          <a href="#">About</a>
          <Link href="/sets">Membership</Link>
          <a href="#">Fair play</a>
          <a href="#">Support</a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </nav>
      </footer>
    </div>
  );
}
