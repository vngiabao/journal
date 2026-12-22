# Hallmark audit: the sidebar's watercolour night (520c21f)

Date: 2026-12-22. Read-only, no source edits. Verb: `hallmark audit src/crane/crane.css`, following `references/verbs/audit.md`. Scope: the `.sidebar` background change in 520c21f (`git show 520c21f -- src`, crane.css 233-244). DESIGN.md is present; the new rule was checked against its tokens.

Evidence:
- screen-check on http://127.0.0.1:5181/?shiro=demo&tour=off&hour=9 for #Today and #Home (`sc-Today-sidebar.txt`, `sc-Home-sidebar.txt`), screenshots in `build-check/.bao-check/`.
- Contrast run (headless Edge, Playwright): every visible text node inside `.sidebar` at 1366x650, 1920x880 and 2560x1180, on #Today and #Home. Each label's box was measured, the sidebar text and icons were made transparent, the page was screenshotted again, and the median relative luminance of the backdrop pixels inside each box was compared with the label's computed colour (WCAG ratio). A 95th-percentile (brightest backdrop) ratio was also kept.
- Pixel reads of the source art `public/art/sidebar-night.webp` (420x677) and of the 2560 screenshot's sidebar strip.

## What changed

`.sidebar` went from navy `--blue-deeper` with the washi grain multiplied in, to `linear-gradient(180deg, var(--night-35), var(--night-90) 62%)` over `url('/art/sidebar-night.webp') center top / cover`, over `--blue-deeper`, with `background-blend-mode: normal`.

## Findings

### Critical

None. Every colour is a token (`--night-35`, `--night-90`, `--blue-deeper`); no inline hex. The art is a backdrop only: every word and control on it stays code. The veil is a functional scrim, not a decorative gradient. No text under 14px. The phone tab bar (390) is unaffected; it keeps its light bar.

### Major

1. **Tell:** a raw asset edge shows (the art reads pasted on, not painted in).
   **Where:** `src/crane/crane.css` 240 (`center top / cover`) with `public/art/sidebar-night.webp`.
   **What:** the webp keeps its unpainted paper margin: rows 0-~18 and ~655-677 are cream (`#fcf9ef`). Because the sidebar is height-limited, `cover` scales the image to the sidebar's full height (0.96x at 650, 1.3x at 880, 1.74x at 1180), so both margins land on screen. Under the 35% veil the top margin is a flat grey band (`rgb(169,173,176)` at 2560) with the deckled edge above "Project Reboot". At the foot, under the 90% veil, it is a lighter slate band (`rgb(42,57,80)` against `rgb(21,38,64)` above it) with a ragged edge running behind "Private on this device". Seen at all three sizes.
   **Fix:** crop the ~20px paper margin off the top and bottom of the webp, or size it past the edges (`background-size: auto calc(100% + 48px); background-position: center`) so the margins fall outside the bar.

### Minor

1. **Tell:** an upscaled raster. **Where:** crane.css 240. **What:** the 420x677 source is shown at 1.3x (1920x880) and 1.74x (2560x1180), so about 3.5x on a 2x display. The watercolour hides most of it; the stars soften. **Fix:** re-export from the original art at least 840x1600.
2. **Tell:** art detail behind the controls. **Where:** crane.css 240 (`center top`). **What:** at 2560 a paper crane sits directly under the Board and Settings rows, and the brightest backdrop behind the nav is there. Contrast still passes (see below), but the nav is the busiest part of the bar. **Fix:** move the veil's dark stop up (for example 50%), or shift the art (`center 20%`) so the cranes sit between the nav and the foot quote.
3. **Tell:** stale and doubled comments. **Where:** crane.css 230-234. **What:** the block header still says "Navy cloth with the washi grain multiplied in", which no longer ships, and the Dec 18 and Dec 22 comments repeat each other. **Fix:** one comment that says what ships now.
4. **Tell:** a redundant `!important`. **Where:** crane.css 241. **What:** `background-blend-mode: normal !important` overrides nothing; no other rule sets a blend mode on `.sidebar`. The two `!important` on 240-241 carry over from earlier audits. **Fix:** drop line 241; fold the rest into the crane.css cleanup.

## Contrast (sidebar labels against the median backdrop)

| | Result |
|---|---|
| Worst | **6.22:1**, the "Today" nav label (`--cover-text` #f7f5f1, 16px/400) on #Home at **1366x650**. Brightest 5% of its backdrop: 5.58:1 |
| Next | "Journal" at 1920x880: 6.42:1 (5.57:1 brightest 5%); "Board" at 2560x1180: 7.08:1 |
| Muted text | "Make room for who you're becoming." (`--cover-muted`) 7.52:1 at 1366; "Private on this device" (14px) 7.73:1 at 2560 |
| Current tab | Blue on the white tab: 12.94:1 at every size |
| Brand | 14.7-15.0:1 |

Every label clears WCAG AA (4.5:1) and AAA for large text, and even the brightest 5% of each backdrop stays above 5.5:1. The worst labels sit in the nav band, where the veil is still lighter than at the foot.

## Screen-check versus the last runs

| Page | Before | After 520c21f | New FAILs |
|---|---|---|---|
| Today | `sc-Today-parity.txt`: 0 FAIL, 7 WARN | `sc-Today-sidebar.txt`: 0 FAIL, 7 WARN (the same 7: 3 text-colour counts, 4 near-miss edges) | None |
| Home | `sc-Home-floor.txt`: 3 FAIL dead-space (1366 25%, 1920 31%, 2560 31%), 10 WARN | `sc-Home-sidebar.txt`: 2 FAIL dead-space (1920 31%/49% empty, 2560 31%/61%), 10 WARN | None. Both are known (the empty top-middle of Home's main column). The 1366 FAIL from the floor run didn't fire this time |

The sidebar change adds no FAILs. screen-check measures the main area's empty space and text, so it can't see the art edge in major 1; that was found by eye and confirmed by pixel reads.

**0 critical · 1 major · 4 minor**
