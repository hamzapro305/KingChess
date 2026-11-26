export function createPreview(
  host: HTMLElement,
  options?: { pitch?: number; dist?: number; yaw?: number },
): {
  build(position: string[]): void;
  setColors(palette: {
    w: string[];
    b: string[];
    board: string[];
    frame: string;
    plinth: string;
  }): void;
  resize(): void;
  dispose(): void;
};
