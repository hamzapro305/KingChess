"use client";

import { useEffect, useRef, useState } from "react";
import { createPreview } from "./preview-renderer";
import { PreviewBoard } from "./Replay";

const startingPosition = [
  "rnbqkbnr",
  "pppppppp",
  "........",
  "........",
  "........",
  "........",
  "PPPPPPPP",
  "RNBQKBNR",
];
type Palette = {
  w: string[];
  b: string[];
  board: string[];
  frame: string;
  plinth: string;
};

export function previewPalette(
  [white, , black]: string[],
  light: string,
  dark: string,
): Palette {
  function darken(factor: number) {
    return dark.replace(/[0-9a-f]{2}/gi, (channel) =>
      Math.round(parseInt(channel, 16) * factor)
        .toString(16)
        .padStart(2, "0"),
    );
  }
  return {
    w: [white],
    b: [black],
    board: [light, dark],
    frame: darken(0.55),
    plinth: darken(0.3),
  };
}

export default function Preview3D({
  palette,
  compact = false,
}: {
  palette: Palette;
  compact?: boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const renderer = useRef<ReturnType<typeof createPreview> | null>(null);
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let preview: ReturnType<typeof createPreview>;
    try {
      preview = createPreview(element, {
        pitch: compact ? 0.58 : 0.6,
        dist: compact ? 13.6 : 15.6,
      });
    } catch {
      setFallback(true);
      return;
    }
    renderer.current = preview;
    preview.build(startingPosition);
    const observer = new ResizeObserver(() => preview.resize());
    observer.observe(element);
    return () => {
      observer.disconnect();
      preview.dispose();
      renderer.current = null;
    };
  }, [compact]);

  useEffect(() => {
    renderer.current?.setColors(palette);
  }, [palette, compact]);

  return (
    <div ref={host} className="stage3d" aria-label="3D chess set preview">
      {fallback && <PreviewBoard ply={0} coords={false} beveled />}
    </div>
  );
}
