# Architecture and engineering decisions

## Data flow

```mermaid
flowchart LR
    C[Rendered Canvas] --> R[Tile recognition]
    R --> D[Deterministic constraints]
    D -->|Safe moves available| B[Batch safe moves]
    D -->|No certain move| P[Component probabilities]
    P --> G[One lowest-risk guess]
    B --> E[Synthetic mouse events]
    G --> E
    E --> C
```

## Perception

The site adapter matches 25×25 tiles against hidden, flag, and 0–8 number templates obtained from
the site's drawing assets. A discriminating-pixel tree narrows the candidate template; a full-pixel
check then rejects mismatches. This is template matching, not a learned vision model.

During fast autoplay, previously opened number cells can reuse their recognized value. Manual input,
board-size changes, new runs, and mode changes invalidate the relevant cache. Canvas image reads
still incur cost; this optimization does not mean only changed pixels are captured.

## Deterministic reasoning

Each visible clue contributes an equation over adjacent unknown cells. The solver propagates cases
where the remaining mine count is zero or equals the unknown-cell count, and uses subset differences
between constraints. Flags are treated as unknown rather than blindly trusted. The propagation loop
is bounded; the implementation is not a completeness proof for all Minesweeper deductions.

## Probability reasoning

The probability path splits the constraint frontier into components, enumerates feasible assignments,
and aggregates mine-count distributions. Convolution combines components with the combinatorial
counts for unconstrained cells and the board's total mine count. Log-space arithmetic reduces
underflow/overflow in large counts; numeric computations are still floating-point.

Enumeration has time and node limits. If a component exceeds the budget, sequential importance
sampling estimates its distribution. Missing sampled outcomes are not treated as certainty.
This is an exact-enumeration path plus an approximate fallback, not universally exact probabilities.

## Execution and responsiveness

Fast mode with target 0 opens the safe cells identified from one snapshot in a synchronous batch.
It checks individual tiles before acting to skip cells already revealed by flood fill. It then yields
between inference rounds using MessageChannel. Guessing remains one move at a time in version 3.1.0.

This reduces repeated inference and timer scheduling within a safe batch. No isolated benchmark has
yet quantified each optimization's contribution. Long rounds may postpone processing a stop input.

## Trust boundary

The decision inputs are visible tile states, total mine count, drawing assets, and selected page status
fields. The source does not directly query the site's hidden mine array or change mine placements.
The target website itself has a special endgame relocation mechanism. Neither synthetic input nor
visible-board reasoning makes an automated run eligible for a human leaderboard.

## Verification boundary

The included tests exercise selected behavior in mocked environments. The local playground exercises
the unmodified script against an independently authored Canvas game. Neither establishes equal
behavior across every future target-site version. Performance claims need separately logged runs.
