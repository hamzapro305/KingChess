"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/WebComponents/Header";
import { useLobby, type ColorPreference } from "@/hooks/useLobby";

const colorOptions: { value: ColorPreference; label: string; icon: string; desc: string }[] = [
  { value: "white", label: "White", icon: "♔", desc: "Play first" },
  { value: "random", label: "Random", icon: "⚔", desc: "Let fate decide" },
  { value: "black", label: "Black", icon: "♚", desc: "Play second" },
];

export default function PlayPage() {
  const router = useRouter();
  const { status, matchData, findMatch, cancelMatch, isConnected } = useLobby();
  const [selectedColor, setSelectedColor] = useState<ColorPreference>("random");

  useEffect(() => {
    if (status === "matched" && matchData) {
      const timer = setTimeout(() => {
        const opponentName = matchData.opponentEmail
          ? matchData.opponentEmail.split("@")[0]
          : "Opponent";
        router.push(`/game?gameId=${matchData.gameId}&color=${matchData.color}&opponent=${encodeURIComponent(opponentName)}`);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [status, matchData, router]);

  return (
    <div className="min-h-screen bg-surface-container-lowest text-on-surface flex flex-col">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4">
        {/* Idle — choose color + start */}
        {status === "idle" && (
          <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-10 backdrop-blur-md w-full max-w-lg text-center">
            <h1 className="font-headline-xl text-headline-xl font-bold text-on-surface mb-1">Start Game</h1>
            <p className="text-on-surface-variant font-body-md text-body-md mb-8">
              Choose your side and jump into an unranked match
            </p>

            {/* Color picker */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {colorOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setSelectedColor(opt.value)}
                  className={`flex flex-col items-center gap-2 py-5 px-3 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                    selectedColor === opt.value
                      ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                      : "border-outline-variant/30 bg-surface-container hover:border-outline-variant/60"
                  }`}
                >
                  <span className="text-4xl">{opt.icon}</span>
                  <span className={`text-sm font-semibold ${
                    selectedColor === opt.value ? "text-primary" : "text-on-surface"
                  }`}>
                    {opt.label}
                  </span>
                  <span className="text-xs text-on-surface-variant">{opt.desc}</span>
                </button>
              ))}
            </div>

            {/* Start button */}
            <button
              onClick={() => findMatch(selectedColor)}
              disabled={!isConnected}
              className="w-full py-4 rounded-xl bg-primary hover:bg-primary-fixed disabled:opacity-40 disabled:cursor-not-allowed text-on-primary font-bold text-lg shadow-lg shadow-primary/20 transition-all duration-200 cursor-pointer"
            >
              {isConnected ? "Start Game" : "Connecting to server..."}
            </button>

            {!isConnected && (
              <p className="text-outline text-xs mt-3">
                Establishing connection to game server...
              </p>
            )}
          </div>
        )}

        {/* Searching — lobby waiting */}
        {status === "searching" && (
          <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-10 backdrop-blur-md w-full max-w-md text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-outline-variant border-t-primary animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl">
                    {selectedColor === "white" ? "♔" : selectedColor === "black" ? "♚" : "⚔"}
                  </span>
                </div>
              </div>
            </div>

            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">Waiting in Lobby</h1>
            <p className="text-on-surface-variant font-body-md text-body-md mb-2">
              Looking for an opponent...
            </p>
            <p className="text-xs text-outline mb-8">
              Playing as <span className="text-primary font-semibold">
                {selectedColor === "random" ? "Random" : selectedColor.charAt(0).toUpperCase() + selectedColor.slice(1)}
              </span>
            </p>

            {/* Animated dots */}
            <div className="flex justify-center gap-2 mb-8">
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2.5 h-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>

            <button
              onClick={cancelMatch}
              className="w-full py-3 rounded-xl bg-surface-container hover:bg-surface-container-high border border-outline-variant/30 text-sm font-medium transition-all duration-200 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}

        {/* Matched — brief confirmation before redirect */}
        {status === "matched" && matchData && (
          <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-10 backdrop-blur-md w-full max-w-md text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-[40px] text-secondary">check_circle</span>
              </div>
            </div>

            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">Match Found!</h1>
            <p className="text-on-surface-variant font-body-md text-body-md mb-4">
              You are playing as{" "}
              <span className="font-bold text-primary">
                {matchData.color === "white" ? "White ♔" : "Black ♚"}
              </span>
            </p>

            <div className="flex items-center justify-center gap-3 text-outline text-xs">
              <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              Starting game...
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
