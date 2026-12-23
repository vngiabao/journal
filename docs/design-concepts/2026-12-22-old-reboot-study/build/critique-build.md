Method: dual-agent (A: a20fcf665ca1c7133 · B: ac4f8c72b386f9ddf)

# impeccable critique: option A build (src/crane/painted.css, commit 846cca0)

Run Dec 22-23, 2026. The target was src/crane/painted.css at 846cca0. Line numbers refer to `git show 846cca0:src/crane/painted.css`.

**Read this first.** Another session edited painted.css while this run was going. The working tree is +53/-31 against HEAD, the Home painting moved to `.home-page::before` with masks, and the SVG grain quote is already fixed there. Assessment B's browser numbers describe that working tree. Assessment A judged the 846cca0 renders in `build/*.png` and the HEAD source.

## Design health score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | The night rail's day letters nearly vanish at 1920 (Home-1920-h22.png), so the week's status is lost after dark |
| 2 | Match system / real world | 4 | Each page's painting matches its job: harbour at dusk for the Journal, pigeonholes for the Board, map room for Horizon, a morning window for Today, the hill town under the rope for Home |
| 3 | User control and freedom | 3 | Unchanged from live |
| 4 | Consistency and standards | 2 | Three image systems (Home full-bleed band, right-half cards, phone strips). Today uses a 58%/70% fade and a 50% image while other pages use 50%/62%. Progress and Settings both fall back to scene-journey (L27) |
| 5 | Error prevention | 3 | Unchanged |
| 6 | Recognition rather than recall | 3 | Unchanged |
| 7 | Flexibility and efficiency | 2 | Every daily page starts 100-150px lower. At 1366x650, Today's frog card starts at about y387. At 390 the frog input falls below the fold |
| 8 | Aesthetic and minimalist design | 3 | The Journal, Board and Horizon banners are lovely. On Home, the F crane hangs over the clock tower, the painting's focal point. Night Home goes flat grey under the veil |
| 9 | Error recovery | 3 | Unchanged |
| 10 | Help and documentation | 2 | The tour is the only help |
| **Total** | | **28/40** | **Good, but 1 below the A mockup (29) and 2 below live (30)** |

## Design specificity verdict

**LLM assessment.** The build is authored for this product. Each painting carries its page's meaning. The lamp-gold in the left bar and the cream-and-gold Journal leaves bring back the October Reboot. The layout under the paintings is generic, though: a title on paper at the left, a picture fading in at the right, a card with a shadow. The paintings carry the identity and the layout adds nothing of its own. Three different image systems also weaken the feeling that one hand made it.

**Deterministic scan.** `impeccable detect --json src` exited 2 with 197 findings: 195 advisory and 2 warnings.
- painted.css has 18 advisory findings:
  - 16 colour literals (L16, 63, 64, 68, 72, 74, 92, 94, 96, 116, 132 in the scanned tree);
  - 2 off-scale radii (`18px` on `.page-heading` and `.today-top`).
- Both warnings are in styles.css, not painted.css: `.line-key` border-accent at L242 and `.bingo-check` side-tab at L402.

**Visual overlays.** detect.js was injected live on all 5 pages, and the live server was stopped afterwards.
- **False positive, all 5 pages:** nav `button.current` reads as 1.0:1 contrast. The cream octagon `::before` sits behind the text, which the detector can't see.
- **False positive, Journal:** codex-grid on `<body>`. The rule is styles.css:692, attributed to the wrong element.
- **Real, Board, outside painted.css:** a skipped heading level. The h1 "Your board." is followed directly by an h3.

## Overall impression
The Journal is now the best moment in the app. The cost is efficiency on the pages Bao uses most:
- Today opens lower, and on a sunrise even at night.
- Home's week letters sit on the painting.
- Home at night washes out to grey.

The biggest opportunity is to let Today shed its banner and keep the paintings for pages that are read, not done.

## What's working
1. **The Journal palette is careful.** The tokens are named and the contrast is documented (gold-ink 6.9:1). Each of the five moods has a navy twin at 6:1 or better for the date strip. Filled buttons inside the book turn gold-ink.
2. **Words sit on solid paper.** The fades stay opaque to 50% (58% on Today), so headings and ledes never sit on paint. B measured the minimum heading contrast at 4.55:1: the 44px `.title-period` in #1878a8, which counts as large text.
3. **Phone strips are clean.** The 96px strips sit above the words, so nothing gets squeezed side by side. There is no sideways overflow at 390, and one Sayo per view held on every page.

## Priority issues

**[P1] The Home rail's day letters sit on the painting**
- **File:** painted.css L126-128, `.home-page .hr-hook i`, which uses a text-shadow halo. home.css:28 sets `.is-ahead` to opacity .55.
- **Why it matters:** This breaks the Dec 18 ruling that text never sits on a picture. The halo is a patch. At 1920 night the future-day letters are nearly invisible. By day they sit over clouds and the tower spire.
- **Fix:**
  - Put a code-built paper or navy tag, about 28px tall, under the letters, or move the letters below the hooks onto paper.
  - Drop the halo.
  - At night keep `.is-ahead` letters at full opacity and dim only the crane.
- **Suggested command:** /impeccable layout

**[P1] Today moves further from "one screen" and shows a morning painting at night**
- **File:** painted.css L28-30 (desktop) and L38-40 (phones).
- **Why it matters:** Today is the daily ritual (Oct 30 ruling: about one screen, core jobs in 1-2 taps).
  - The banner adds about 50px.
  - `max-width:56%` wraps the identity line.
  - `scene-morning.webp` is hard-coded at every hour, so "Good evening" sits over a sunrise.
  - At 390 the frog input is below the fold.
- **Fix:**
  - Best: drop the painted banner on Today, since Sayo's corner already opens the page.
  - Or: keep a 72px strip with no text, swap to `scene-night.webp` (it exists and is unused) under the night class, and let `.today-top > *` run full width.
- **Suggested command:** /impeccable distill

**[P2] Night Home is a grey wash**
- **File:** painted.css L120. The night veil gradient is the top layer over the whole `.home-page`, and the band fades into `--paper-deep`.
- **Why it matters:** The close of the day ("Two minutes to close the day") sits on the weakest surface. It reads as dimmed, not cosy.
- **Fix:**
  - Limit the veil to the band's height.
  - Fade the painting into a deep navy from the sidebar's #14283c family, or into the night paper token, never a neutral grey.
- **Suggested command:** /impeccable colorize

**[P2] The F crane covers the clock tower on Home at 1366 and 2560**
- **File:** painted.css L119 (background-position x).
- **Fix:** Shift the painting's x position so the tower falls between two hooks. Use a per-breakpoint value if needed, and check all four window sizes.
- **Suggested command:** /impeccable layout

**[P2] The sidebar Sayo never shows at Bao's real windows**
- **File:** painted.css L19, `@media (max-height:900px)`. L15 and L18 also hide her on Home and Today.
- **Why it matters:** A 1920x1000 Edge window gives about 880px of viewport, and 1366 gives about 650. So a headline promise of option A only appears at 2560, and only on Journal, Board, Horizon and Progress.
- **Fix:** Use a 48px chibi in the caption row, which fits at 650. Or state in the sheet that she shows at 2560 only.
- **Suggested command:** /impeccable adapt

**[P3] Settings and Progress share the scene-journey default**
- **File:** painted.css L27.
- **Fix:** Exclude Settings from the painted heading, and give Progress its own scene.
- **Suggested command:** /impeccable polish

## Persona red flags

**Bao returning each morning at 1366 in Edge (about 650px tall):**
- Today: the banner, bubble and streak take about 390px, and "Write it first" lands at about y600.
- Journal: the lede wraps as "Private, on / this device." because of `min(620px,48%)`.
- Sidebar: Sayo never appears.

**Tired evening user at 22:00:**
- Home: the page is grey-washed and the week letters vanish at 1920.
- Today: a sunrise sits under "Good evening".
- "A line for today? / Write a line" floats on the veil with weak contrast. Not measured.

**Mobile at 390:**
- Night Home: Sayo is jammed against the rail's end ring inside the 230px band.
- Today: four blocks stack up before the frog question at about y680.
- Journal: fine.

## Minor observations
- The fade stops hard-code `#f4f7fa00` and `#14283c00` instead of deriving from `--paper`. Changing the token would leave a seam.
- There are 14 `!important` in 128 lines, which makes later fixes brittle.
- The paper-grain SVG data URI is malformed in all 5 copies at HEAD (L58-63): `filter='url(%23p)/>` is missing its closing `'`. B showed the image fails to decode, so the grain never renders on the Journal leaves. The working tree already has the fix.
- The grain data URI is repeated 5 times. Move it into one custom property.
- At 1920x880 the Home first screen is still 31% dead space (sc-Home.txt FAIL).

## Questions to consider
1. Why does Today, the page Bao opens most, need a painting at all, when Sayo's corner already is the morning?
2. Should paintings follow the hour on every page (the night set exists), or only on Home?
3. Could each rope letter become a code-built date tag on its hook, so the week reads as an object in the room and not as type floating on a sky?
