# hallmark audit: src/crane/crane.css over the 6 routes (Dec 1 2026)
System: DESIGN.md "The crane wall" (design.md-managed project; stamp added at the top of crane.css).

Critical: none. No centered-hero template, no 3-card feature row, no gradient text, no italic headers (em/cite set roman), no fake chrome.

Major
- Mid-render token improvisation: 7 raw hex values in crane.css. Fixed: lifted into named tokens (--cover-shadow, --cover-stitch, --night-rule, --art-shadow-night; #f0d8d8 now --level-3).
- Design-system drift: DESIGN.md frontmatter still described Brygada/Mona Sans. Fixed: display size and radii added; the crane section leads the body.

Minor
- `* { text-transform: none; letter-spacing: normal }` is a broad reset; kept on purpose (Bao's no letter-spaced capitals rule), noted in the file.
- Upscaled 112px tag art is soft at 2560 (needs higher-res art from GPT later).
- 8 font sizes on Today (pre-existing scale).

0 critical · 2 major (both fixed) · 3 minor

## Re-audit after review round 2 (crane.css "Review round 2" block, commit d2c9dda)
- Raw colour values in the block: none. font-family overrides: none. Italic: none.
- New sizes 26px (headline) and 34px (tally, now named in DESIGN.md frontmatter) are on the scale; `impeccable detect` returns [].
- Primary fill moved to the day's step ("Plan my morning"); the other button rule uses the drawn frame. No new template tells.
Result: 0 critical · 0 major · 3 minor (unchanged: broad text-transform reset, soft tag art at 2560, WARN-level size count).
