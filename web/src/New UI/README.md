# Kingsforchess.com — website UI

Plain HTML, CSS and JavaScript. No build step, no framework, no bundler.
Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Folder layout

```
index.html              contents page with a thumbnail per screen
01-sign-in.html         one file per page, in the order of the flow
02-home.html
03-start-game.html
04-live-game.html
05-game-review.html
06-puzzles.html
07-tournaments.html
08-chess-sets.html
09-profile.html
10-admin.html
11-mobile-app.html

assets/
  css/
    style.css           every style for the 11 pages
    index.css           styles for the contents page only
  js/
    site.js             navigation, scale-to-fit, board sizing  (every page)
    board-engine.js     2D board, move list, eval bar, graphs    (every page)
    chess-3d-renderer.js  3D board built on three.js
    chess-3d-theme.js   colour helpers for the 3D board
    page-*.js           one file per page, only that page's behaviour
    vendor/
      three.min.js      three.js r128, unmodified
  img/
    logo.png            logo artwork, transparent background
    sprite.svg          icons and chess pieces
    thumbs/             screenshots used by the contents page
```

## How a page is put together

```html
<body data-screen="lobby">
  <svg>…</svg>                        <!-- icon + piece sprite -->
  <div class="app">
    <header class="topnav">…</header>
    <main class="stage">
      <section class="screen on" id="s-lobby">…</section>
    </main>
    <footer class="sitefoot">…</footer>
  </div>

  <script src="assets/js/board-engine.js"></script>
  <script src="assets/js/site.js"></script>
  <script src="assets/js/page-home.js"></script>
</body>
```

Scripts are plain `<script>` tags in dependency order. Each page script is an
IIFE that reads `window.KFC2` (the board engine) and `window.KFCSite` (shared
site behaviour), so nothing is global beyond those two.

## Things worth knowing before porting to Next.js

**No scrolling by design.** The client asked for pages that never scroll.
`site.js` lays the interface out on a fixed canvas and scales it with a CSS
variable `--s` to fit the window. If you move to a normal scrolling layout,
delete `uiScale()` and the `--s` rules in `style.css`.

**The sprite is inlined in each page** as well as being available at
`assets/img/sprite.svg`. It is duplicated on purpose: browsers block
`<use href="external.svg#id">` when a file is opened straight from disk. In
Next.js, keep one copy as a component and drop the inline block.

**`three.min.js` is the only minified file.** It is an unmodified vendor
library; replace it with `npm i three` and an import.

**Interactive behaviour is demo-level.** Boards replay one recorded game
(Morphy's Opera Game) rather than enforcing chess rules. There is no engine, no
server and no state. Treat the page scripts as a description of the intended
interactions, not as logic to port line by line.

**Sample content.** Prices, player names, ratings and statistics are
placeholders.

**Logo.** `logo.png` is a raster cut-out of the supplied JPEG. Ask the client
for the vector original (.ai / .svg) before production.

## Breakpoints

Pages are designed for 1280×720 and up, and verified from 1280×720 to
1920×1080. Below 900px wide the top menu wraps and the layout stacks.
