# Design direction and experiments

This note separates the original implementation from subsequent hypotheses. It records the owner's
project reasoning without claiming that established constraint-solving techniques were invented here.

## Implemented: batch known-safe moves

Version 3.1.0 identifies safe moves from a visible snapshot and executes the resulting batch before
starting the next full perception/inference round. Opened-cell caching, tile checks, and scheduling
support this execution strategy. The original version still guesses one square at a time.

If a round provides `K` executable safe moves, batching can avoid up to `K - 1` repeated full
read-and-infer cycles compared with a policy that recomputes after every one of those moves.
This is an opportunity to reduce work, not a claim that wall-clock time improves by `K` times:
the input events, tile checks, rendering, and probability analysis still cost time.

## Hypothesis: larger frontiers can improve amortization

The owner observed that growing an opened region may expose more boundary clues and proposed that
a larger batch of safe moves could amortize the cost of reading and reasoning more effectively.
The mechanism is **one full read and inference round, followed by multiple known-safe actions**.
If the shared read/inference/scheduling work costs `F` and the batch contains `K` actions, that shared
portion contributes approximately `F / K` per action. Per-tile checks, input handling, and rendering
still have their own costs.

As the revealed boundary expands, more clues can offer opportunities for a larger safe batch. This
is a workload-dependent opportunity: full-Canvas reads also become more expensive, and uncertain
frontiers can make probability analysis dominate. Board size alone does not determine the speedup.

To evaluate this, record safe-batch sizes, full-read counts, inference rounds, probability time, and
end-to-end time over paired board sets. No completed ablation result is asserted in this release.

## Proposed: one candidate per separated residual region

The owner proposed batching the lowest-risk candidate from each separated residual region. A region
with safe moves should first open those safe moves, while another region with no safe move could
contribute one probability-based candidate to the same round.

The owner's design is a repeated, region-local decision round. For every independent region, first
use any known-safe actions. If that region has no known-safe action, select one cell with the lowest
estimated mine probability within that region. Execute the regions' selected actions in one batch,
read the resulting board, and update each region's deductions and probabilities. A region returns
to safe-action execution as soon as its new clues establish safe cells; the other regions continue
their own progress rather than waiting for a global one-guess-at-a-time policy.

The intended speed benefit comes from avoiding unnecessary serialization between independent
regions. Revealing a cell in one genuinely independent region does not supply local clues to another,
so the second region need not wait for that reveal before taking its own already-selected step.
One shared read/inference round can therefore advance several regions. This is a scheduling and
amortization proposal, not a claim that guessing is eliminated or that the complete policy's win
rate has already been established. Browser events are dispatched in a batch, not physically simultaneously.

The owner identifies reliable, programmatic region delimitation as the unresolved implementation
problem, together with updating region membership and queued actions after a reveal. Several
implementation attempts were made. The owner reports suspected midgame misclassification leading
to mine hits, or substantial slowdowns; no controlled diagnosis has isolated the causes or established
a reliable partitioning method. These observations are development feedback, not a quantified
comparison proving a specific failure mechanism. Reliable delimitation, action updates, and runtime
and win-rate evaluation remain unfinished work.

Experimental versions explored this direction after 3.1.0, but their performance and correctness
were not established and they are not included here. Geometric separation alone does not prove
probabilistic independence: existing clues and the global mine count can couple regions, and an
earlier action may invalidate a later guess. The sampling fallback adds uncertainty as well.

A future evaluation should report both throughput and win rate, preserve failed/stopped runs, and
check action validity against newly visible evidence. Reduced scheduling overhead is not enough
to justify a strategy if it makes unnecessary guesses or reduces completed-game throughput.

## Ownership and evidence

The project owner's contributions include problem definition, behavior iteration, real-browser
testing, and the subsequent batching/scaling questions recorded here. Source-level implementation
details and numerical claims remain independently reviewable through the code and measurement notes.
