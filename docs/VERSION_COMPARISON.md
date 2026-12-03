# Version comparison: original 2.2.0 vs 3.1.0

## Reported expert trials

The author supplied two batches of 20 outcomes for each version, on random 30×16 boards with 99 mines.
These are manually reported website display readings, not independent high-resolution timing logs.

| Version | Attempts | Wins / losses | Observed win rate | Mean successful display time | Median | Fastest | Slowest |
|---|---:|---:|---:|---:|---:|---:|---:|
| 2.2.0 | 40 | 25 / 15 | 62.5% | **1.968 s** | 2.0 s | 1.6 s | 2.2 s |
| 3.1.0, fast mode | 40 | 25 / 15 | 62.5% | **0.196 s** | 0.2 s | 0.1 s | 0.3 s |

Across these reported samples, the mean successful displayed time is approximately **90.0% lower**
for 3.1.0 (old/new mean ratio ≈10.04). Both samples happened to have the same observed win rate;
this does not prove equal long-run win probabilities. The games were random and unpaired, and the
timings were rounded by the website. Do not interpret this ratio as an isolated algorithmic speedup.

## Preserve batch provenance

| Batch | Version | Attempts | Wins / losses | Win-time mean | Win-time median |
|---|---|---:|---:|---:|---:|
| First report | 2.2.0 | 20 | 12 / 8 | 1.925 s | 1.95 s |
| Supplemental report | 2.2.0 | 20 | 13 / 7 | 2.00769… s | 2.0 s |
| First report | 3.1.0 | 20 | 11 / 9 | 0.21818… s | 0.2 s |
| Supplemental report | 3.1.0 | 20 | 14 / 6 | 0.17857… s | 0.2 s |

Raw values and reported settings: [version-comparison-reported.json](../data/version-comparison-reported.json).
Recompute with `python data/summarize-comparison.py`. The first 3.1.0 batch is also preserved in
the original `reported-trials.csv`; it must not be counted twice when combining files.

The author confirmed the same computer and Microsoft Edge, 30×16/99 boards, target 0,
probability guessing on, script automatic flagging off, and fast mode on for 3.1.0.
Live hints were initially reported as off for the trials. However, the supplied 3.1.0 expert recording
shows live hints on. Asked about this discrepancy, the author could not recall and requested that it
remain unconfirmed. The live-hint setting is therefore unknown, and identical settings have not been
established. Other settings listed above are author-reported and partly visible in the clips.

Machine inspected on 2026-12-03: Intel Core Ultra 9 275HX, 24 cores / 24 logical processors,
approximately 32 GB installed RAM (31.46 GiB reported by Windows). The Edge executable currently
reports version 158.0.4370.45; the exact build during earlier trials was not independently logged.

## What changed between versions

The provided 2.2.0 source is retained in [baselines](../baselines/minesweeper-cn-helper.2.2.0.user.js).
Its deterministic solver, probability-estimation function, and lowest-risk selector match the
corresponding functions in 3.1.0. Version 3.1.0 changes execution and recognition, including safe-cell
batching, a discriminating-pixel recognition tree, opened-cell caching in fast mode, and scheduling.
This is a version-level comparison of that combined change set, not a one-variable ablation.

## Recordings and scope

The author reports that these results were not uploaded to the public leaderboard. No historical
network capture was retained. The target site's rule and submission paths are documented separately
in [SITE_RULES.md](SITE_RULES.md).

The supplied expert recordings are approximately 23.47 seconds for 2.2.0 and 14.67 seconds for 3.1.0.
Sampled frames show actual browser play, settings, and terminal states. They are short demonstrations,
not complete recordings of all 80 reported expert attempts. Their total durations include manual
resets and idle time and must not be treated as per-game timings.

The supplied 99×99 video has the same SHA-256 as the previously reviewed original demonstration.
It is the same evidence, not a new set of additional trials. Recording metadata and hashes are in
[recording-evidence.json](../data/recording-evidence.json).

## Additional large-board report

The author reports a fastest successful display time of 13.7 seconds among 10 attempts with 3,246
mines, supported by a supplied final-board screenshot. Board dimensions, script version, other
outcomes, and the other times have not yet been supplied. It is not part of either table above and
does not establish a mean time or win rate.
