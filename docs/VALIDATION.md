# Packaging validation

Checked locally on 2026-12-03:

- Original 3.1.0 SHA-256 matches `5a1f6e11efa10ea47dab0accc649c02dac803f9918eb8138ab20d4dc3737423a`.
- `npm test`: source integrity, batch behavior, regression, and tile-reader checks passed.
- `python data/summarize.py`: agrees with the preserved original data table.
- Local playground exercised in headless Microsoft Edge 158 using Playwright: 9×9/10,
  30×16/99, and 99×99/1,960 all reached a terminal state; the large case was a loss.
- JSONL export included all three attempted games, their board configurations, source hash,
  outcomes, event counts, and positive elapsed times.
- Repeating the small test seed reproduced its observed outcome and reveal-event count.
- The checked browser sessions produced no page errors and made no external-origin requests.

These are functional smoke checks. The handful of selected seeds and headless execution are not
a new speed or win-rate benchmark and are not included in the original 40-trial dataset.

The workflow file is included, but a hosted GitHub Actions run will exist only after this repository
has actually been published and the workflow has run.

## Publication packaging review

- Added Git attributes to preserve the original userscript bytes across checkout platforms.
- Recomputed both expert-version summaries and retained the original 40-row dataset separately.
- Added a 187-row README retrieval index; 160 entries have a retained retrieved README path.
- Checked repository text for known personal identifiers, local user paths, and common credential
  patterns; these are limited checks, not a comprehensive secret-scanning guarantee.
- Confirmed the supplied public video files have no audio streams and the cover image has no EXIF.
  Sampled video frames were reviewed; the media were not audited frame by frame.
- Clarified that MIT covers project-owned material, not third-party website interfaces in recordings.

This is a technical packaging review, not a legal certification or confirmation that a third-party
website authorizes automated play. An absence of identifiable copied code in a limited source
comparison does not establish a complete copyright history.
