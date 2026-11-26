/* Colour helpers shared by the pages that show a 3D board. */
(function () {
  "use strict";

  /* Multiply a hex colour towards black. f = 1 keeps it, f = 0.5 halves it. */
  function darken(hex, f) {
    var n = parseInt(hex.slice(1), 16);
    var rgb = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    return (
      "#" +
      rgb
        .map(function (v) {
          return ("0" + Math.round(v * f).toString(16)).slice(-2);
        })
        .join("")
    );
  }

  /* Turn a piece set + board pair from the catalogue into renderer colours. */
  function theme3d(pieceSet, board) {
    return {
      w: [pieceSet.c[0]],
      b: [pieceSet.c[2]],
      board: [board.l, board.d],
      frame: darken(board.d, 0.55),
      plinth: darken(board.d, 0.3),
    };
  }

  window.ChessTheme = { darken: darken, theme3d: theme3d };
})();
