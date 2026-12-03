# Verified target-site behavior

The public `new.6.33.js` file and site instructions were rechecked on 2026-12-03.
Source URL: https://www.minesweeper.cn/new.6.33.js

SHA-256 of the UTF-8 source retrieved for this check:
`d146257d02bb5651cadfb93c7e78bb7a0f0ab9ed4b1087fdfd95d874a6a6f9c7`.

## First-click relocation

The first-click handlers invoke `u(...)` before opening a square when the game has not started.
That routine moves mines out of the opening neighborhood. This supports describing the site's
zero-opening behavior, but is not the only layout-modification path.

## Relocation during an active game

The reveal routine `l(r,f)` contains `if(o==1)J()` when the requested square currently contains a mine.
The flag routine `q(r,f)` also calls `J()` under a different condition. `J()` uses `A()` and `F()` to
test a flip of eligible unrevealed placements, checks revealed numbered cells for consistency, and
reverts if they do not match. Therefore the source does contain a post-opening relocation path.

A local synthetic execution of these exact functions on a three-cell row (two unrevealed end cells,
one mine, and an already revealed central 1) demonstrated that `l()` in the active state calls `J()`,
flips the two hidden placements, preserves the central clue, and opens the requested square safely.
This was a source-behavior check without a website session or score submission; it was not a new
performance benchmark. The homepage also states that a final two-way choice can be left to the end.

This confirms behavior of the file inspected here, not a claim that every historical site build is
identical. The user's solver itself does not directly read the hidden mine array or perform this flip.

## Score submission versus leaderboard publication

The win routine `N()` calls `Q()`, and `Q()` contains a submission path through `V(app, ...)`, with
some client-side exclusions for short custom/fullscreen games. Sending a request, acceptance by
the server, and appearance on a leaderboard are different events.

The author reports that these test results were not uploaded to the public leaderboard. No network
capture was retained for the old trials, so the project does not assert that no submission request
was ever emitted. The independent local playground has no external submission implementation.
