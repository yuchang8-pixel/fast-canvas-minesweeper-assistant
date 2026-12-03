# Local playground

Start `npm run demo` in the repository directory and open http://127.0.0.1:4173/.
There is no package installation step. The server listens on loopback only; set the `PORT` environment
variable if 4173 is occupied. Stop the process with Ctrl+C.

The local game supplies the same drawing/status interface expected by the original 3.1.0 userscript.
It executes that source without editing it, using a small local compatibility wrapper for
`unsafeWindow` and preference storage. A SHA-256 check rejects a different source file.

The game and its graphic assets are independently implemented in this repository. The target
website's source and assets are not bundled. The demo's Content Security Policy limits network
connections to its own origin; the local game has no external score-upload call.

## Rules and logs

- A first click generates a seeded board excluding that cell and its neighbors from mine placement.
- Subsequent mine locations never move. A win requires every non-mine cell to be revealed.
- The seed identifies the board only in combination with dimensions, mine count, and first click.
- The clock includes seeded generation and browser game execution from the first reveal, but excludes
  loading, initial asset creation, and clicking the helper's start button before the first reveal event.
- Use New board between attempts. To abort an active attempt, stop autoplay first, then use New board.
  Started attempts reset this way are logged as `aborted`; untouched boards are not attempts.
- Export run log downloads all completed/aborted attempts from this page session. Reloading clears this
  in-memory log; export before reloading. No automatic batch experiment is enabled.
- Preference values persist in browser local storage. Record them separately alongside exported logs.
- The original template matcher requires 25-pixel assets. This demo deliberately maintains that size;
  it does not establish compatibility with arbitrary skins, Canvas scaling, or other games.

Local results must be labeled `local-fixed-layout-demo-v1`. Do not merge them into the original
minesweeper.cn dataset or use them to claim reproduced website times.
