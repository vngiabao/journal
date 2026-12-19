# Gate 0: Sayo's idle breath on Home (clip A)

- **Bao's ask met:** "Ship A" (Dec 18). Clip A plays on Home over the drawn still; clip B was rejected and deleted
  (files, prompt and canvas node). KEEP K20 and its never-again row record it.
- **bao-design-review, first pass at 436d4c0:** 1 P1. The swap dimmed Sayo to about 75% for about 200ms. Fixed in
  134dded. Everything else passed: the loop seam (0.97/255), her feet on the floor at 1366x650, 1366x768, 1920x1000
  and 2560x1300, no overlap with text, and "nothing reads cheaper than the still".
- **bao-design-review confirm at 134dded: PASS.** Stacked opacity never went below 1.00 (the clip was full at
  733ms; the still hid at 750ms). One play of 4.04s, then the clip unmounted. A narrow window and reduced motion
  both unmount it at once.
- **Slop verdict:** no AI-ad look; it is the approved art itself, breathing. Bao accepted a slight blue drift.
- **Benchmark:** the drawn still it replaces for 4 seconds. Alignment is within 1-2px at the edges
  (sheets/align-check.png).
- **emil-design-eng:** emil-review.md. Its must-fix (WCAG 2.2.2, an endless loop) is fixed: one breath per visit.
- **screen-check:** only the known Home dead-space FAILs (build-check/sc-Home-clip.txt).
- **effects-radar `find`** for "arriving at Home: the mascot rests after her walk-in and takes one breath". The
  library's INDEX.md (31 entries) has one arrival entry, the hyperspace tunnel (an ending or arrival with speed). It
  doesn't fit a quiet breath. Verdict: **nothing fits**; the moment is the approved art breathing once, with no added
  effect.
- **hallmark audit** (build-check/hallmark-audit-clip.md): 0 critical, 2 major, 2 minor. Both majors are fixed. The
  fade now uses the project's `--ease` token. A corner-pixel alpha check runs before Sayo shows: a browser that plays
  VP9 but drops its alpha (likely Safari) keeps the drawn still. Re-checked in Edge: the clip still shows, easing
  cubic-bezier(.23,1,.32,1). Not tested on a real Safari.
