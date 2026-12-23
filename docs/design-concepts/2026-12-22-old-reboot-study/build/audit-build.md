# impeccable audit: option A build (src/crane/painted.css, commit 846cca0)

Run Dec 22-23, 2026. Line numbers refer to `git show 846cca0:src/crane/painted.css`.

The evidence came from three places:
- the critique's Assessment B: `impeccable detect --json src`, detect.js injected live, and JS measurements on all 5 pages at 1366x650 and 390x844 on the :5181 dev server;
- the HEAD source;
- the asset sizes in public/art.

Another session edited painted.css during the run. The browser numbers come from that working tree, which already fixes the grain-quote bug below. The scores here are for 846cca0.

## Audit health score

| # | Dimension | Score | Key finding |
|---|---|---|---|
| 1 | Accessibility | 3 | Nothing under 14px, no tracked capitals, focus is visible in the painted headers, and the heading contrast minimum is 4.55:1 (large text). The weak spot is the Home rail letters on the painting (faint at night) |
| 2 | Performance | 3 | 8 paintings at 81-284 KB each, about 1.55 MB in total, but each page loads only its own. No animation in painted.css. One static drop-shadow filter on the sidebar Sayo |
| 3 | Theming | 2 | 16 colour literals, hard-coded transparent fade stops, two off-scale 18px radii, and a night veil that greys the whole Home page. Today has no night variant |
| 4 | Responsive design | 3 | No sideways overflow and one Sayo per view at 1366 and 390. But Today's first input falls below the fold at 390x844 and nearly does at 1366x650, and the sidebar Sayo is gated off at every real Edge height |
| 5 | Implementation integrity | 2 | The grain SVG is broken in all 5 copies, Today shows a morning painting at night, 14 `!important`, and Settings uses a decorative default scene |
| **Total** | | **13/20** | **Acceptable: significant work needed** |

## Implementation integrity verdict
**Pass, with verified defects.** The system is product-specific: paintings per page, Journal mood tokens with documented contrast, gold lamp accents. Three defects are verified:
- the broken data URI;
- the hour-blind Today painting;
- text on the Home painting propped up with a halo.

Detector noise (194 design-system-* advisories, mostly styles.css) is a tokenising chore, not drift caused by this file.

## Executive summary
- **Score:** 13/20, Acceptable.
- **Issues:** P0 0, P1 2, P2 5, P3 2.
- **Top issues:**
  1. Home rail letters sit on the painting.
  2. Today's painting and fold.
  3. Grain SVG broken.
  4. Night veil greys Home.
  5. Hard-coded fade stops and colours.
- **Next:** fix the two P1s (`layout`, `distill`), tokenise (`extract`), then `polish`.

## Detailed findings

**[P1] Text on a picture: the Home rail's week letters**
- **Location:** painted.css L126-128, `.home-page .hr-hook i`; home.css:28 sets `.is-ahead` to opacity .55.
- **Category:** Accessibility / Implementation integrity.
- **Impact:** Contrast depends on whatever cloud or spire is behind each letter. By day it is unmeasurable. At night, at 1920, the future days are nearly invisible.
- **Standard:** WCAG 1.4.3 can't be guaranteed on a variable background. It also breaks the house rule (Dec 18): "text never sits on a picture".
- **Recommendation:** Put a code-built tag behind the letters (paper by day, navy by night), or move the letters onto paper. Drop the text-shadow halo. Keep `.is-ahead` letters at full opacity.
- **Suggested command:** /impeccable layout

**[P1] Today: hour-blind painting, and the first input below the fold**
- **Location:** painted.css L28-30 (`url('/art/scene-morning.webp')` hard-coded, `> *{max-width:56%}`) and L38-40 (the phone strip, also morning).
- **Category:** Responsive / Implementation integrity.
- **Impact:** At 22:00, "Good evening" sits over a sunrise. The frog input sits at about y680 on 390x844, and the frog card starts at about y387 on 1366x650. That breaks the "Today is about one screen" rule.
- **Recommendation:** Remove the banner on Today, or shrink it to a 72px text-free strip with a `.is-night`/hour variant using `scene-night.webp`. Remove the 56% cap.
- **Suggested command:** /impeccable distill

**[P2] Paper-grain SVG data URI is malformed (5 copies)**
- **Location:** painted.css L58, 59, 60, 62, 63 (`.book .verso`, `.book .recto`, focus-writing, phone overrides).
- **Category:** Implementation integrity.
- **Impact:** `filter='url(%23p)/>` is missing its closing `'`. B showed `new Image()` fires onerror, so the leaves' grain never renders and only the gradient paints.
- **Recommendation:** Make it `filter='url(%23p)'/>` in every copy, and hoist the URI into one custom property (`--grain`). The working tree already has the quote fix; confirm it lands in a commit.
- **Suggested command:** /impeccable polish

**[P2] Night veil covers the whole Home page**
- **Location:** painted.css L120, `.home-page.is-night`.
- **Category:** Theming.
- **Impact:** Below the band the page turns flat grey-blue, and the evening close sits on it.
- **Recommendation:** Scope the veil to the band (a `::before` at band height). Fade into a navy night-paper token.
- **Suggested command:** /impeccable colorize

**[P2] Hard-coded colours and fade stops**
- **Location:** L16, 63, 64, 68, 72, 74, 92, 94, 96, 116, 132 in the scanned tree (16 literals). The fade stops `#f4f7fa00` and `#14283c00` are at L23, L29, L119-123.
- **Category:** Theming.
- **Impact:** A paper or night token change leaves a visible seam where the fade meets the card.
- **Recommendation:** Write fades as `color-mix(in srgb, var(--paper) 0%, transparent)` or `rgb(from var(--paper) r g b / 0)`. Move the Journal literals (`#ece2cd`, `#7a6f58`, `#6f5016`, `#fbf7ee` and the rest) into the `:root` block beside `--mood-*`.
- **Suggested command:** /impeccable extract

**[P2] Sidebar Sayo gated off at real window heights**
- **Location:** painted.css L19, `@media (max-height:900px)`.
- **Category:** Responsive.
- **Impact:** A 1920x1000 Edge window is about 880px tall and 1366x768 is about 650px, so the feature never shows for Bao below 2560.
- **Recommendation:** A 48px variant that fits at 650, or document it as 2560 only.
- **Suggested command:** /impeccable adapt

**[P2] Home composition: the F crane over the clock tower**
- **Location:** painted.css L119, background-position x.
- **Category:** Responsive.
- **Recommendation:** Set the x offset per breakpoint so the tower falls between two hooks at 1366, 1920 and 2560.
- **Suggested command:** /impeccable layout

**[P3] `!important` load: 14 in 128 lines**
- **Location:** L8-12, 22-23, 35, 38, 68, 111, 119-123.
- **Category:** Implementation integrity.
- **Impact:** Fixes get brittle.
- **Recommendation:** Raise specificity through `#main` / `.book` scoping, or use a cascade layer for crane, then painted.
- **Suggested command:** /impeccable polish

**[P3] Settings opens on a decorative painting**
- **Location:** painted.css L27 (the default `--scene:scene-journey` for any `.page-heading`).
- **Recommendation:** Opt pages in to paintings instead of opting them out. Give Settings none and Progress its own scene.
- **Suggested command:** /impeccable polish

**Outside painted.css, noted only:**
- The Board heading skips a level (h1 "Your board." is followed by h3). That is in the Board TSX.
- The styles.css warnings: `.line-key` L242 and `.bingo-check` L402.

## Patterns and systemic issues
- **Scene choice by negation.** Selectors like `:not(.journal-head):not(.hz-heading)`, `:has(.bingo-card)` and hard-coded URLs mean every new page silently inherits scene-journey, and no page reacts to the hour except Home. Use a single `data-scene` attribute set per page, with a night variant.
- **Literal colours for the new Journal world.** The mood tokens were added, but the leaf, foil and ink colours around them were not.

## Positive findings
- No text under 14px and no letter-spaced capitals on any page at 1366 or 390 (measured).
- No sideways overflow, and one Sayo per view everywhere (measured).
- Focus is visible on "Write it" in the Today header (2.67px #183048), on sidebar nav (2px #d8eef5) and on the skip link. Painted headers on Journal, Board and Horizon contain no interactive elements.
- Banner text stays inside the solid-paper zone. The text's right edge is at 43-48% of the card, against a 50-58% solid zone. Paper contrast is 4.55:1 or better, and body text is 8.88:1.
- The Journal mood palette carries its contrast in comments, and each mood has a navy twin at 6:1 or better.
- painted.css adds no motion, so there is no reduced-motion debt from this file.

## Recommended actions
1. **[P1] /impeccable layout:** put a code-built tag behind the Home rail letters, remove the halo, and re-place the painting so the tower clears the hooks.
2. **[P1] /impeccable distill:** remove or shrink Today's banner, add a night variant, and drop the 56% cap.
3. **[P2] /impeccable polish:** fix the grain URI quote in all 5 copies and hoist it to `--grain`.
4. **[P2] /impeccable colorize:** scope the night veil to the Home band and fade into a navy night paper.
5. **[P2] /impeccable extract:** tokenise the Journal literals and the fade stops.
6. **[P2] /impeccable adapt:** a sidebar Sayo that fits a 650px viewport, or document that it shows at 2560 only.
7. **/impeccable polish:** the final pass (`!important`, opt-in scenes, Settings).
