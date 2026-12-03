# Measurements

## Website trials: reported, preliminary

The original 40-row dataset is preserved in [reported-trials.csv](../data/reported-trials.csv), with
its original [settings record](../data/test-settings.json). Expert supplements and the older-version
baseline are preserved separately in [version-comparison-reported.json](../data/version-comparison-reported.json).
The first expert batch appears in both source files for provenance and must not be counted twice.

| Board | Mines | Attempts | Wins | Losses | Win rate | Win-time median | Win-time mean | Win-time range |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 30×16, version 3.1.0 | 99 | 40 | 25 | 15 | 62.5% | 0.2 s | 0.196 s | 0.1–0.3 s |
| 30×16, version 2.2.0 | 99 | 40 | 25 | 15 | 62.5% | 2.0 s | 1.968 s | 1.6–2.2 s |
| 99×99 | 1,960 | 20 | 10 | 10 | 50% | 7.2 s | 7.3 s | 4.4–10.5 s |

These times were manually reported from the target website. A mean calculated from rounded display
values is not a high-resolution measurement. Loss times are retained as reported; a displayed zero
does not mean zero actual elapsed time. Trial order was not provided: `result_group_index` is an
index within an outcome group, not chronological order.

Settings reported for the expert comparison: target 0; probability guessing on; script auto-flag off;
fast mode on for 3.1.0. Both versions ran on the same computer. The live-hint setting is unconfirmed:
the author initially recalled off in both versions, but the 3.1.0 expert clip shows on and the author
could not establish whether that clip shared the reported trials' settings. Details are in
[VERSION_COMPARISON.md](VERSION_COMPARISON.md).

Machine inspection found an Intel Core Ultra 9 275HX and approximately 32 GB RAM (31.46 GiB reported
by Windows). The currently installed Edge is 158.0.4370.45; the exact build during earlier trials,
contemporaneous system load, and test-time site-source snapshot were not captured.

For each 40-game expert sample, the Wilson 95% interval for win rate is approximately 47%–76%; for
the 20-game large-board sample it is approximately 30%–70%.
These describe sampling uncertainty only; they do not account for reporting or selection bias.

Recompute the descriptive summary with:

```sh
python data/summarize.py
python data/summarize-comparison.py
```

## Separate demonstration

The exported video is approximately 39.8 seconds, 30 fps, 1120×1200. It is a continuous crop of a
larger original recording, with no speed changes or time cuts and with audio removed. It shows four
games, including one loss. Those games are not added to the trial table. Inspection was by sampled
frames, not an independent audit of every input or every frame.

Two further expert clips are supplied for the older and newer versions. Their source durations are
approximately 23.47 and 14.67 seconds. Their exports use a fixed 2000×840 crop at x=400/y=70, remove
audio, and retain the original frame counts. They are not recordings of all 80 expert trials.

## Public context, not a head-to-head benchmark

| Source | Board | Evidence type | Reported result |
|---|---|---|---|
| [Bigerthan / Playwright bot](https://github.com/Bigerthan/Fast-Minesweeper-Bot-Python-Playwright/blob/main/Records_and_Winrates.md) | 30×16/99 | Published statistics screenshot | 30,117 games; 9,496 wins; 31.53%; mean winning displayed score ≈2.038 s |
| [Kruk-m0 / MinesweeperSolver](https://github.com/Kruk-m0/MinesweeperSolver) | 30×16/99 | README fastest-time report | Fastest expert time 4 s; sample size and win rate not given |

Sources were consulted on 2026-12-03. The Playwright project sends browser mouse events and reads
DOM tile data; Kruk's implementation uses screen recognition and system mouse clicks. These are
interface-playing programs, not merely offline solver timings. The Playwright score is obtained from
the website as an integer and averaged over wins. Its screenshot figures are used above rather than
rounded sample counts in surrounding prose. External runs were not independently reproduced.

Different game rules, first-click behavior, timer conventions, hardware, input APIs, and samples make
these results unsuitable for a speedup factor or a superiority claim. In particular, minesweeper.cn
has a special endgame mechanism that can alter unrevealed placements while preserving visible clues.
Sources for that caveat: [site instructions](https://www.minesweeper.cn/) and the
[public script inspected](https://www.minesweeper.cn/new.6.33.js).
The verified call paths and the distinction between submission attempts and leaderboard publication
are recorded in [SITE_RULES.md](SITE_RULES.md).

## Local playground runs: a different dataset

The repository includes an independent fixed-layout Canvas game to support reproducible experiments.
Its logs are not included in the original table and should use a separate dataset identifier.
The timer uses `performance.now()` at the first reveal handler, before seeded board generation,
and stops at win/loss; it excludes page load, asset generation, and manual setup. Replaying a seed
with the same dimensions, mine count, and first click yields the same board. The original probability
fallback still uses randomness/time budgets, so the complete solver path is not guaranteed deterministic.

Record the browser version, hardware, configuration, seed list, and the run log. Report all attempts,
win rate, winning mean/median/p95, failures, and aborted games. Use the same seed list, first-click
rule, clock boundaries, and environment for paired comparisons. A repeated seed is a repeated board,
not another independent random sample.

## Next evidence to collect

1. A consecutive, prespecified 100-seed expert run set with all outcomes preserved.
2. A separate 30–50-seed 99×99/1,960 run set, expanded later if practical.
3. Paired ablations for cache, safe batching, and scheduling, one change at a time.
4. An external solver comparison only after both programs use the same game rules and timing method.

No new speed, win-rate, or ablation result is claimed until those experiments have been completed.
