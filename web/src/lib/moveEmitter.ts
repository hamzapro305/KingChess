type MoveHandler = (from: string, to: string, fen: string) => void;

let handler: MoveHandler | null = null;

export function onMoveMade(cb: MoveHandler) {
  handler = cb;
  return () => { handler = null; };
}

export function emitMoveMade(from: string, to: string, fen: string) {
  handler?.(from, to, fen);
}
