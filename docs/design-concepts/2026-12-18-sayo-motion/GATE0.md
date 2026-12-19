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

## Re-key, Dec 19 (MAIN's ask: the blue drift was ffmpeg's despill)
Clip A was re-keyed from the raw Dreamina download with SHIRO's palette-safe green key (rekey/key_a.py, adapted from
Shiro/assets/generated/sayo-dreamina/key.py: key colour (0,253,3), the same 76,56 684x1004 crop). The crop already
excludes Dreamina's "AI" badge, which sits at x28-56, y28-51. Colours on frame 0, mapped onto the drawn still:
| Region | Still | Old (ffmpeg despill) | New (palette-safe) | Mean abs diff vs still: old -> new |
|---|---|---|---|---|
| Eyes | 86,191,222 | 83,149,216 | 85,185,217 | 18.7 -> 6.3 |
| Teal underlayer | 38,102,137 | 36,83,131 | 37,97,132 | 9.9 -> 5.0 |
| Whole figure | 59,70,86 | 55,65,84 | 56,67,84 | 5.7 -> 4.8 |
Green fringe: 2 px. In the app at 1920x1000, frame 0 vs the still: mean diff 6.15 -> 5.07 (sheets/align-check2.png).
The file is 424 KB, under the 600 KB budget. The CSS is unchanged (same crop).

## Sayo motion rules check on clip A (Dec 19, MAIN's ask; rules from Shiro CURRENT.md, MOTION.md, DREAMINA-PROMPTING section 5)
Measured on all 97 raw frames (24fps, 834x1112). Clip A is **live** (Worker 66b6a91a); nothing changed live.
| Rule | Result | Evidence |
|---|---|---|
| 1. Shut eye: one lash line with lash flicks and a thicker brow, nothing above (Bao, Nov 18) | **FAIL** | At the blink (frame 70, 2.92 s) each eye is a thick straight bar, with no flicks and no curve. sheets/blink-vs-lashline.png sets it beside key/eyes-lash-line.png |
| 2. Breath rise under about 1% (rig 0.8%), feet planted, no leg or coat stretch | **FAIL** | Figure height 950-982 px against 961 at rest: +2.19% / -1.14%. Top edge moves 62-108 px (46 px); feet move 1035-1059 px (24 px), so they are not planted |
| 3. Line art stays sharp mid-motion | **FAIL** | Mean edge strength 7.67 at frame 0, down to 6.41 at frame 80 (-16%). It's in the render, so re-keying can't fix it |
Re-keying fixed only the colour drift. These three come from the render itself.
