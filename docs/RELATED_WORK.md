# Related work

These are background and comparison references, not a dependency list or an attribution of this
project's source code to those repositories. Similar techniques appearing in prior work do not by
themselves show that an implementation was copied. Any actually reused third-party material would
need its own provenance and license handling.

- [Lucky's 2012 Minesweeper AI article](https://luckytoilet.wordpress.com/2012/12/23/2125/):
  screen recognition, automated clicks, constrained enumeration, component separation, and guessing.
- [JohnnyDeuss/minesweeper-solver](https://github.com/JohnnyDeuss/minesweeper-solver):
  exact probability modeling and aggregation over independent components and total mine counts.
- [DavidNHill/JSMinesweeper](https://github.com/DavidNHill/JSMinesweeper):
  browser play, probability analysis, and richer policies that consider progress and future safety.
- [Bigerthan/Fast-Minesweeper-Bot-Python-Playwright](https://github.com/Bigerthan/Fast-Minesweeper-Bot-Python-Playwright):
  a browser-event bot with published running statistics; see the measurement caveats in BENCHMARKS.md.
- [Kruk-m0/MinesweeperSolver](https://github.com/Kruk-m0/MinesweeperSolver):
  screen-reading automation with published fastest-time examples.
- [nsfxdyj/minesweeper-bot](https://github.com/nsfxdyj/minesweeper-bot):
  another automated player for the same target website, using external visual recognition.

These references establish prior work and provide context. Their inclusion does not imply the
original source was copied from them, that they endorse this project, or that their benchmark
results can be directly compared. This project emphasizes a small, site-specific Canvas adapter
and the integration of recognition, reasoning, execution, and evidence collection.
