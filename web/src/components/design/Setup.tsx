"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useLobby, type ColorPreference } from "@/hooks/useLobby";
import SymbolIcon from "./SymbolIcon";

const times = [
  ["1 min", "Bullet"],
  ["3 | 2", "Blitz"],
  ["5 | 3", "Blitz"],
  ["10 min", "Rapid"],
  ["15 | 10", "Rapid"],
  ["30 min", "Classical"],
  ["24 hours", "Daily"],
  ["72 hours", "Daily"],
];

type TimeProps = { time: number; selectTime: (time: number) => void };

export function TimeControls({
  time,
  selectTime,
  custom = false,
}: TimeProps & { custom?: boolean }) {
  return (
    <div
      className="tc"
      style={custom ? undefined : { gridTemplateColumns: "repeat(3, 1fr)" }}
    >
      {times.map(([label, category], index) => (
        <button
          key={label}
          aria-pressed={time === index}
          onClick={() => selectTime(index)}
        >
          <b>{label}</b>
          <span>{category}</span>
        </button>
      ))}
      {custom && (
        <button data-route="/play" aria-pressed="false">
          <b>Custom</b>
          <span>Settings</span>
        </button>
      )}
    </div>
  );
}

const sides: ColorPreference[] = ["white", "random", "black"];

export default function Setup({
  close,
  time,
  selectTime,
}: TimeProps & { close: () => void }) {
  const router = useRouter();
  useSession({
    required: true,
    onUnauthenticated: () => router.replace("/login?callbackUrl=%2Fplay"),
  });
  const { status, matchData, findMatch, cancelMatch, isConnected } = useLobby();
  const [color, setColor] = useState<ColorPreference>("random");
  const [ranked, setRanked] = useState(true);
  const [variant, setVariant] = useState(0);
  const [privateRoom, setPrivateRoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = dialog.current;
    modal?.showModal();
    modal?.focus();
    return () => modal?.close();
  }, []);

  useEffect(() => {
    if (status !== "matched" || !matchData) return;
    const query = new URLSearchParams({ gameId: matchData.gameId });
    router.push(`/game?${query}`);
  }, [status, matchData, router]);

  function dismiss() {
    if (status === "matched") return;
    if (status === "searching") cancelMatch();
    close();
  }

  return (
    <dialog
      className="dialog setup-modal"
      ref={dialog}
      tabIndex={-1}
      aria-labelledby="setup-title"
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const bounds = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom
          )
            dismiss();
        }
      }}
    >
      <button className="close" aria-label="Close game setup" onClick={dismiss}>
        <SymbolIcon name="i-close" />
      </button>
      <h3 id="setup-title">Start game</h3>
      {status === "idle" ? (
        <div className="dlg-grid">
          <div>
            <div className="lbl">TIME CONTROL</div>
            <TimeControls time={time} selectTime={selectTime} />
            <div className="lbl setup-label">
              GAME SETTINGS &nbsp;·&nbsp; YOUR SIDE
            </div>
            <div className="sides">
              {sides.map((side) => (
                <button
                  key={side}
                  aria-pressed={color === side}
                  onClick={() => setColor(side)}
                >
                  {side === "random" ? (
                    <span className="random-side">
                      <SymbolIcon className="pc" name="p-wk" />
                      <SymbolIcon className="pc" name="p-bk" />
                    </span>
                  ) : (
                    <SymbolIcon
                      className="pc"
                      name={side === "white" ? "p-wk" : "p-bk"}
                    />
                  )}
                  {side[0].toUpperCase() + side.slice(1)}
                </button>
              ))}
            </div>
            <div className="lbl setup-label">SCORING</div>
            <div className="seg2">
              <button aria-pressed={ranked} onClick={() => setRanked(true)}>
                <b>Ranked</b>
                <span>Default</span>
              </button>
              <button aria-pressed={!ranked} onClick={() => setRanked(false)}>
                <b>Unranked</b>
                <span>No rating change</span>
              </button>
            </div>
          </div>
          <div>
            <div className="lbl">VARIANT &middot; 2 TOTAL</div>
            <div role="radiogroup" aria-label="Variant">
              {[
                [
                  "Standard chess",
                  "Classic rules. A draw costs the higher-rated player more points.",
                ],
                ["EV Chess", "Capture the king to win. No checkmate needed."],
              ].map(([label, description], index) => (
                <button
                  key={label}
                  className="opt"
                  aria-checked={variant === index}
                  role="radio"
                  onClick={() => setVariant(index)}
                >
                  <span className="rad" />
                  <span>
                    <b>{label}</b>
                    <small>{description}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className="switchrow">
              <div>
                Private room<small>Share an invite code</small>
              </div>
              <button
                className="sw"
                role="switch"
                aria-label="Private room"
                aria-checked={privateRoom}
                onClick={() => setPrivateRoom(!privateRoom)}
              />
            </div>
            <button
              className="btn red wide lg setup-start"
              disabled={!isConnected}
              onClick={() => findMatch(color)}
            >
              Start game
            </button>
            {(!isConnected ||
              time !== 2 ||
              !ranked ||
              variant !== 0 ||
              privateRoom) && (
              <small className="setup-note" role="status">
                {isConnected
                  ? "Online matchmaking applies your side preference only."
                  : "Connecting to matchmaking…"}
              </small>
            )}
          </div>
        </div>
      ) : (
        <div className="setup-wait" role="status">
          <p>
            {status === "matched"
              ? "Match found"
              : isConnected
                ? "Finding an opponent…"
                : "Reconnecting to matchmaking…"}
          </p>
          {status === "searching" && (
            <button className="btn" onClick={cancelMatch}>
              Cancel search
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}
