# impeccable polish, then critique again (Dec 1 2026, on f1c61f6 plus token pass)

Polish pass (checklist from reference/polish.md, applied to src/crane/crane.css):
- Tokens: every size and radius in the review block now maps to DESIGN.md (26 headline, 21 title, 20 body via --fs-body, 10px row radius). `impeccable detect --json src/crane/crane.css`: 0 findings.
- States: primary filled navy octagon has hover (--blue-stage), disabled (line-strong ground, ink-soft words), focus (navy outline). Secondary frame has hover lift via filter. Checks: empty ring, kept crane ring.
- Focus: navy everywhere; no error colour used for focus.
- Contrast: score words ink-soft on white; sidebar words cover-text on navy.
- Motion: one moment (keep), split by frequency; page arrival 300ms on every page; nothing under reduced motion.
- Consistency: one row language (white row, ink line) for to-dos, promises and gym; one primary per card.
- Browser surfaces: selection sky, caret and accent navy, scrollbar line-strong.

Critique again (heuristics, same scale as critique-A.md):
| # | Heuristic | Before | After |
|---|---|---|---|
| 1 | Status | 3 | 3 |
| 2 | Real world | 4 | 4 |
| 3 | Control | 3 | 3 |
| 4 | Consistency | 3 | 4 |
| 5 | Error prevention | 3 | 3 |
| 6 | Recognition | 3 | 3 |
| 7 | Flexibility | 3 | 3 |
| 8 | Aesthetic, minimal | 3 | 4 |
| 9 | Recovery | 3 | 3 |
| 10 | Help | 3 | 3 |
Total 31/40 to 33/40.
Open: Horizon area names still drawn in capitals (SVG text); tap targets under 44px on Journal mood chips, Board links, Horizon chips (pre-existing); the home-screen question goes to Bao.

screen-check per route: screen-check/*.txt (0 FAIL on Today, Journal, Horizon, Board, Settings; the tool crashes on #Journey, checked by hand by skills-steward: no text under 14px, one face, no horizontal scroll).
