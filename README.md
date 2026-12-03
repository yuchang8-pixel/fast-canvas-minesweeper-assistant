# Blazing-Fast Web Minesweeper

**0.1 s fastest expert-board display time. 0.2 s median.**

Version 3.1.0 delivers approximately **90% lower mean winning display time** than v2.2.0 in the reported expert-board samples.

Built for ambitious boards: **99×99 cells, 1,960 mines**, powered by Canvas recognition, probability analysis, and batched safe moves.

**After reviewing 160 public Minesweeper project READMEs, the fastest reported expert-board website time I found was this project's 0.1 seconds.**

**The lowest reported fastest-winning display time among the timed 30×16 / 99-mine webpage examples located in our public-source review.**

One inference round, multiple safe moves—a fast Minesweeper assistant for real webpages and large boards.

**Fastest reported successful expert-board display time: 0.1 s; median: 0.2 s. Median successful time on 99×99 boards: 7.2 s.**

The project combines Canvas board recognition, constraint reasoning, probability-based decisions, and webpage interaction into a complete workflow. Its core design is to infer multiple known-safe cells from one board read and execute those actions within the same round, reducing the repeated scanning, reasoning, and scheduling required by one-cell-at-a-time execution.

The two external reports located in this public-source review with explicit webpage-interaction times for 30×16 / 99-mine boards give fastest records of 2 s and 4 s; this project's lowest reported website display value is 0.1 s. Game rules, timer resolution, and input methods differ; see the [public comparison](docs/PUBLIC_COMPARISON.md). The search screened 160 accessible candidate project READMEs; it did not benchmark 160 bots.

[中文介绍](docs/README.zh-CN.md) · [Architecture](docs/ARCHITECTURE.md) · [Measurements and data](docs/BENCHMARKS.md) · [Design exploration](docs/DESIGN_NOTES.md) · [Related work](docs/RELATED_WORK.md)

## Why this project

Solving is only part of the time spent on webpage automation. Reading the Canvas, recognizing cells, generating actions, and waiting for the next scheduled task can all introduce repeated overhead.

This project focuses on **how many useful actions one analysis can advance**. When several cells have already been proved safe in the same board state, it executes that batch before starting another full analysis. It demonstrates how to turn reasoning results into execution efficiency in a real browser.

## Implemented features

| Stage | Implementation | Purpose |
|---|---|---|
| Board recognition | Canvas pixel matching, a discriminating-pixel tree, and an opened-cell cache | Reduce repeated classification work; full-pixel verification rejects mismatched tiles |
| Deterministic reasoning | Clue-constraint propagation and subset-difference deductions | Identify known-safe cells and mines |
| Probability decisions | Constraint-component enumeration, global remaining-mine weighting, and sampling when budgets are exceeded | Select the candidate with the lowest estimated mine probability when no certain action is available |
| Batched execution | Open the safe cells inferred for the round consecutively, checking each tile's current state | Spread full-read and inference costs across actions; skip cells already revealed by flood fill |
| Scheduling | MessageChannel connects inference rounds in fast mode | Reduce per-cell timer scheduling overhead and yield between rounds |
| Reviewable delivery | Reported raw records, demonstration videos, behavior tests, and a local seeded playground | Make the results, implementation, and future experiments inspectable |

This release contains the **original version 3.1.0**, byte-for-byte identical to the originally tested source. It batches certain actions; when guessing is necessary, it still selects one cell and then analyzes the board again.

## Reported results

The following values were reported by the author from random boards on minesweeper.cn. Time statistics include successful games only; failures are retained in the data.

| Version and board | Attempts | Wins | Sample win rate | Median successful time | Mean successful time | Fastest successful time |
|---|---:|---:|---:|---:|---:|---:|
| 2.2.0, 30×16 / 99 mines | 40 | 25 | 62.5% | 2.0 s | 1.968 s | 1.6 s |
| **3.1.0, 30×16 / 99 mines** | **40** | **25** | **62.5%** | **0.2 s** | **0.196 s** | **0.1 s** |
| **3.1.0, 99×99 / 1,960 mines** | **20** | **10** | **50%** | **7.2 s** | **7.3 s** | **4.4 s** |

In these two expert-board samples, version 3.1.0 had approximately **90% lower mean successful displayed time** than version 2.2.0. Both versions ran on the same computer, but boards were unpaired. This is an observational comparison of the combined version changes; it does not isolate one optimization or prove equal long-run win rates.

Reported settings were target 0, probability guessing enabled, and automatic flagging disabled; version 3.1.0 used fast mode. The live-hint settings of the two versions are not fully confirmed. The computer has an Intel Core Ultra 9 275HX and approximately 32 GB RAM, and the browser was Microsoft Edge. The exact browser build used for the historical trials was not retained.

Website times are rounded display values. The 0.196 s figure is their arithmetic mean and does not imply millisecond measurement precision. Complete chronological trial order was not supplied. The target site also has a mechanism that can adjust hidden mine placements while preserving revealed clues, so these results are not directly equivalent to fixed-layout Minesweeper benchmarks or human leaderboard records.

The author also reports a **3,246-mine, 13.7 s** result, the fastest of 10 attempts. Board dimensions, version, and the remaining complete results have not been supplied. It appears separately in the [supplementary record](docs/VERSION_COMPARISON.md) and is not included in the table above.

See the [full data and timing notes](docs/BENCHMARKS.md), [version comparison](docs/VERSION_COMPARISON.md), and [verified site behavior](docs/SITE_RULES.md).

## See it run

- [Continuous demonstration: 99×99 / 1,960 mines](docs/demo-99x99-1960.mp4)
- [Version 2.2.0 expert-board demonstration](docs/demo-expert-2.2.0.mp4)
- [Version 3.1.0 expert-board demonstration](docs/demo-expert-3.1.0.mp4)

![Large-board demonstration](docs/demo-cover.jpg)

The videos are cropped and muted demonstrations that retain the original timeline and playback speed. The large-board video lasts approximately 40 seconds and contains three wins and one loss. These demonstrations are not added to the reported sample and are not complete recordings of every trial.

## Design value and further exploration

**1. From individual clicks to a full round of useful actions.**

When several cells are already known to be safe in the same board state, one analysis can support multiple actions. The project's engineering focus is to consider recognition, reasoning, and execution costs together, rather than only the time spent inside the solver function.

**2. Exploring larger batches as the revealed boundary expands.**

As the revealed region expands, its boundary may expose more clue constraints and produce larger batches of safe actions. Larger batches offer more opportunities to spread the fixed cost of a board read and an inference round. However, complex boundaries, guessing, and larger Canvas reads can also increase the work required.

**3. The owner's proposal: coordinated progress across residual regions.**

Make decisions separately for each independent region. If a region has known-safe cells, give priority to opening those cells in a batch. If it has no known-safe cell, select the cell with the lowest current estimated mine probability within that region. Combine the actions selected by all regions and execute them in the same round, then read the updated board and update each region's reasoning. As soon as a region can establish safe cells, it returns to safe-cell execution; the other regions keep progressing according to their own states.

The aim is to remove unnecessary waiting between independent regions. Revealing a cell in region A does not supply new local numbered clues to a genuinely independent region B. Region B therefore need not wait for A's individual step before taking a step that can already be selected for B. One board-read and inference round can potentially advance several regions, instead of advancing only one globally selected guess per round.

**This is a future research direction proposed by the owner, not a feature or a validated result of the original 3.1.0 release.** An implementation still needs to account for possible coupling through the global remaining-mine count and evaluate both runtime and win rate. "The same round" means batched event dispatch, not that the browser processes every click at exactly the same physical instant.

The current implementation challenge is to reliably identify, in code, which regions can progress separately and to update those regions and their actions correctly as the board changes. The owner has made several implementation attempts and observed suspected midgame misclassification leading to mine hits, or substantial slowdowns. A reliable region-delimitation method has not yet been validated, and the causes have not been isolated. Those experimental versions are therefore excluded from this release; the original 3.1.0 source remains unchanged.

Further reasoning, assumptions, and evaluation plans are recorded in the [design notes](docs/DESIGN_NOTES.md).

## Try the local playground

Install Node.js 20 or later; no npm dependency packages are required. In the repository directory, run:

```sh
npm run demo
```

Open **http://127.0.0.1:4173/** and click “开始自动扫雷” (start autoplay). Enable “极速模式” (fast mode) and “概率猜测” (probability guessing), and set the target to 0. Disable “自动插旗” (automatic flagging) to match the original reported setting.

The local playground loads the unmodified original script. Its game and tiles are independently implemented, with seeds and JSONL run logs that include wins, losses, and games aborted after starting. It uses a guaranteed-zero opening and fixed mine locations thereafter, and sends no scores to external websites. Local results must be analyzed separately from the original website data. See the [local playground notes](docs/LOCAL_DEMO.md).

## Verification

```sh
npm test
python data/summarize.py
python data/summarize-comparison.py
```

The checks cover original source hashes, batched safe actions, safe-action priority, stop and board-resize handling, flagging preferences, selected probability behavior, and pixel recognition. Passing mocked tests does not prove correctness on every board or certify live-site speed. A GitHub Actions workflow runs checks on pushes and pull requests; hosted CI results will exist only after publication and an actual workflow run. Priorities for further testing are paired fixed-seed experiments, complete per-game logs, and one-optimization-at-a-time comparisons.

## Design tradeoffs

- Fast mode batches certain actions; the original version rereads the board after guessing one cell.
- The lowest current mine probability does not necessarily maximize eventual win probability.
- Probability calculations for complex components have time and node budgets and may use sampling when those budgets are exceeded.
- Exact pixel matching prioritizes rejecting unrecognized tiles and does not guarantee compatibility with arbitrary skins.
- Synchronous batches reduce repeated work, but a long round can delay the response to a stop request.

## Use and licensing

The site adapter targets `https://www.minesweeper.cn/` and `https://minesweeper.cn/`. It obtains tile assets, the total mine count, and selected status fields through `unsafeWindow`, reads Canvas pixels, and uses synthetic mouse events to interact with the webpage. It does not directly read the hidden mine array or move the operating system pointer. The project is not affiliated with or endorsed by the target website.

The author reports that these trial results were not uploaded to the public leaderboard. The site implementation contains an automatic score-submission path after a win, which the original userscript does not disable. No historical network capture establishes whether individual requests were sent or accepted. Use the local playground for routine experimentation. Automated use of third-party websites must follow their applicable rules; automated results should not be submitted as human play.

In a compatible environment where use is permitted, install [Tampermonkey](https://www.tampermonkey.net/), create a script, and copy the [original userscript](src/minesweeper-cn-helper.fast.user.js) into it. Enable only one copy. Website changes may break the adapter. Verified site-rule and score-submission call paths are documented in the [site review](docs/SITE_RULES.md).

The owner led requirements, behavior iteration, browser testing, and the design exploration above. AI tools assisted code implementation and documentation. Established algorithms and related projects are listed in [related work](docs/RELATED_WORK.md).

The project uses the [MIT License](LICENSE), with copyright **2026 Yuchang Kou**. The local playground does not include the target site's original source or tile files; third-party website interfaces visible in the recordings retain their respective owners' rights. See [NOTICE](NOTICE.md) for the license scope and third-party demonstration material.
