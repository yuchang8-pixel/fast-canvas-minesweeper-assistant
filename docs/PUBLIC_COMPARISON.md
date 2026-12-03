# Public comparison search

Reviewed on 2026-12-03. This is a bounded search report, not a complete census or a world-record certification.

## Result supported by the reviewed evidence

In the reviewed public examples with identifiable **30×16 / 99-mine website interaction timings**,
this project's reported fastest winning display time (0.1 s) was numerically lower than the fastest
figures located for the two timed comparison projects below. Its reported mean (0.196 s) was also
numerically lower than the mean available from the Playwright project; Kruk supplies no comparable mean.
The timings were not reproduced under a common environment. This statement applies to the reviewed
reports, not to all Minesweeper software, all browser solvers, or programs without published timings.

| Project | Execution scope | Publicly reported timing | Evidence boundary |
|---|---|---|---|
| This project, original 3.1.0 | Canvas reads and synthetic website mouse events; minesweeper.cn | Expert: 0.196 s mean over 25 wins from 40 attempts; 0.1 s fastest | User-reported rounded website times; special endgame rules; live-hint setting unconfirmed |
| [Bigerthan / Fast-Minesweeper-Bot-Python-Playwright](https://github.com/Bigerthan/Fast-Minesweeper-Bot-Python-Playwright/blob/main/Records_and_Winrates.md) | DOM reads and synthetic browser events; minesweeperonline.com | Expert: ≈2.038 s mean winning displayed score in the 30,117-game screenshot; 2 s record | Integer website score, different rules/environment, author-reported |
| [Kruk-m0 / MinesweeperSolver](https://github.com/Kruk-m0/MinesweeperSolver) | Screenshot recognition and system mouse clicks; minesweeperonline.com | Expert: 4 s fastest | No mean time, sample count, or win-rate table supplied |

Do not compare this project's mean directly to another project's fastest time as though they were
the same metric. Do not divide these cross-site values to report an experimentally established speedup.

## Important additional candidates

- [Bernton/SweeperSolver_2](https://github.com/Bernton/SweeperSolver_2) operates a website and offers
  in-page timing logs. Its published [benchmark table](https://github.com/Bernton/SweeperSolver_2/blob/master/bench/RESULTS.md), however,
  comes from Node.js virtual games without a browser. For example, its initial expert entries are
  around 19–20 ms/game; these are not measured webpage perception-and-click times. No matching public
  browser timing table was verified in the reviewed material.
- [ljdoig/Minesweeper](https://github.com/ljdoig/Minesweeper) has a browser deployment and reports
  approximately 50 ms/game over a 500-game example. Source inspection of `simulate_n_games` in
  `src/lib.rs` shows that this statistic comes from calling the board logic in a simulation loop.
  It does not measure recognizing and clicking an external webpage, and averages all simulated games.
- [SamuelSoNChino/Minesweeper-Solver](https://github.com/SamuelSoNChino/Minesweeper-Solver) provides
  screenshot-based webpage automation and a batch-clicking turbo mode, but the reviewed README does
  not provide a matching expert runtime table. No timing comparison is asserted.
- [EnriqueMoran/google-minesweeper-bot](https://github.com/EnriqueMoran/google-minesweeper-bot) publishes
  screenshot-and-click timing tables for Google's different board sizes, with small samples and configurable
  delays. Those data help illustrate implementation differences, not a same-board leaderboard.
- [Minesweeper spoiled by AI](https://mame.github.io/minesweeper-spoiled-by-ai/) is a browser game that
  automates deductions and leaves luck-based choices to the player. The reviewed page supplies no
  matching autonomous expert runtime benchmark.

Projects with no published comparable timing are **unknown competitors**, not evidence of being slower.

## Search method and limitations

Repository discovery used GitHub searches for Minesweeper solvers, bots, browser implementations,
Tampermonkey scripts, automation, and Chinese-language scripts, plus broader timing-oriented queries.
Search results included irrelevant repositories; they were not all evaluated as competitors.
After name/description filtering, 187 candidate README locations were attempted; 160 were fetched
and screened for time/performance statements. Relevant excerpts and selected source files were then
reviewed. Further named projects and Hacker News story links were checked separately.
The retained README location index is supplied as [search-readme-index.csv](../data/search-readme-index.csv).
It records retrieval coverage, not tested performance or a list of slower competitors.

Web searches and three Hacker News story queries supplied additional leads, including the BotCity
web bot, an SMT solver, and browser-integrated assistants. Some engines returned generic results;
Greasy Fork returned HTTP 403, Brave 429, and the Bilibili search endpoint 412. Those sources therefore
do not provide comprehensive coverage. Private, unindexed, deleted, video-only, non-English, and
unpublished projects can be missing, as can timings absent from a README.

No third-party bot was installed or run for this comparison. No human leaderboard is used as a bot
performance benchmark. A defensible broader ranking would require a defined category and matched
game rules, board sets, input methods, hardware, and timing boundaries.

## Suggested public wording

> Sub-second expert webpage automation: a reported 0.2-second median and 0.1-second fastest winning
> website time. In the timed expert webpage-interaction examples located in our public-source review,
> these reported figures were lower than the comparison records found. Cross-site results remain
> contextual and do not establish a world record or a controlled performance ranking.
