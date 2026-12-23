# Hallmark audit: the old-Reboot proposals (A, B, the left bar, the journal palette)

Date: 2026-12-22. Read-only, no edits. Verb: `hallmark audit proposal-a.css proposal-b.css leftbar.css journal-palette-proposal.css`, following `references/verbs/audit.md`. DESIGN.md is in place, so the files were graded against its tokens (paper #f4f7fa, ink #181830, blue #183048, sea #1878a8, Zen Maru Gothic).

**What was audited.** The files changed during the run, so these line numbers refer to the frozen copies taken at 18:54:

| File | sha1 |
|---|---|
| leftbar.css | a543d072 |
| proposal-a.css | 16cc7b97 |
| proposal-b.css | 1ff8a20c |
| journal-palette-proposal.css | d5489058 |

**Evidence:**
- Injected renders at 1366x768, 1920x1000 and 2560x1300 (Playwright, msedge).
- Contrast and box measurements, recorded in `critique-ab.md`.
- `renders/journal-proposal-1366|1920|2560.png` for the palette.

**Structural check.** There is no AI-template structure. These are scoped overlays on an existing app, none of the files has a Hallmark stamp, and there is no stamp-vs-page mismatch. On a DESIGN.md project, none of the four files references the system by name. That is expected for mockup overlays and is not counted, but whatever ships needs it.

## Critical

None.

## Major

1. **Decorative image band pushes the work below the fold.**
   - **Where:** proposal-a.css 3 (`min-height:240px`, padding 48/36) and proposal-b.css 9 and 15 (`padding-top:140px` / `136px` for a 120 px strip).
   - **Measured:** Journal and Board content starts at 316-335 px (A) or 304 px (B) instead of 164 px. Today starts at 290 px (A) or 372 px (B) instead of 240 px.
   - **Fix:** Strips at 72-88 px with no strip on Today (B), or banners at a 168 px min-height (A).
2. **A full-bleed painting under functional UI (the crane rail).**
   - **Where:** proposal-a.css 12, 16 and 17 (`.home-page` background with `100% auto` and 3 breakpoint patches).
   - **Problem:** The pale cranes sit on a pale sky and curtain, and a 28 px paper sliver shows above the image's top edge at 1920. The rail letters' worst decile drops from 14.3:1 to 6.3:1.
   - **Fix:** Frame it the way proposal-b.css 4-6 does, or keep the painting below the rail.
3. **The companion added as a pseudo-element changes the sidebar's height.**
   - **Where:** leftbar.css 7 (`.sidebar-caption::after`, 104 px + 14 px).
   - **Measured:** The sidebar is 876/768 at 1366x768 and 703/650 at 1366x650, so the footer leaves the screen. It also makes a third Sayo on Today.
   - **Fix:** Hide it at `max-height:820px` and wherever a Sayo is already on the page, or use a fixed-height slot that doesn't add to the column.
4. **Mid-render token improvisation.**
   - **Where:** journal-palette-proposal.css.
   - **Problem:** The file declares 9 tokens (lines 11-19) and then writes 48 raw hex values. Some repeat the tokens: `#6f5016 !important` at 75 instead of `var(--j-gold-ink)`, `#a8781c` at 59-60 instead of `var(--j-star)`, `#c9a15a4d` at 31 instead of `var(--foil)` with alpha. Some are new values with no token: `#d9cdb3` (53), `#d4c3a0` and `#fffdf7` (55-56), `#7a6f58` (51).
   - **Also:** Each mood hue is written twice, as `--tone` (59) and as a `background` (60-64). The navy twins repeat this (67-72).
   - **Fix:** Lift every value into the `.book` token block, and set each mood once as `--tone` with `background:var(--tone)`.
   - **If adopted:** The warm journal palette isn't in DESIGN.md, so it needs a DESIGN.md row ("Journal leaf palette, scoped to .book").

## Minor

1. **leftbar.css 4 and 6:** raw `#e2c07f !important`, twice. The tokens hold `--metal:#1878a8` (sea blue), so the "lamp-gold" has no token. Add `--lamp:#e2c07f` and reference it. The file has 4 `!important` in 5 rules.
2. **proposal-a.css 4, 10, 12, 16 and 17:** the gradient stops use the raw `#f4f7fa00` (transparent paper) instead of `transparent` or `color-mix(in srgb, var(--paper) 0%, transparent)`. That breaks if `--paper` ever changes.
3. **proposal-a.css 5:** `max-width:min(620px,48%)` wraps the Journal lede at 1366. That makes the Journal banner 259 px while the others are 240 px, so the banners vary in height page to page.
4. **proposal-b.css 4, 19 and 20:** the window geometry hangs on magic fallbacks (`var(--sayo-h,480px) * .2 + 42px`, `var(--crane,140px) * 1.9 + 34px`) plus two height patches at 1500 px and 2200 px. If the rail or Sayo size changes, the window detaches. Use a grid slot or a wrapper behind `.home-rail` instead.
5. **journal-palette-proposal.css 22-27:** the same feTurbulence data-URI is inlined 5 times. Put it in one `--leaf-grain` custom property.
6. **proposal-a.css 6-8 and 14, and proposal-b.css 12-14 and 18:** the scene-per-page mapping is duplicated across the two files, and Board is reached by `:has(.bingo-card)` while the others use a class. When one option ships, map the scenes in `Art.tsx` (`scene-hero`, which already exists) instead of CSS `:has`.

## Not counted (pre-existing or decided)

- Two Sayos on Today (Bao's restore, Dec 18). The third one is counted above under major 3.
- The overlay detector's `#183048 on #183048` on every page. This is the current-page pill with a pseudo-element fill, so it's a false positive, and it appears on live as well.
- The navy cloth cover (K2) and Zen Maru (K9). The palette file keeps both.

**0 critical · 4 major · 6 minor**

By file:
- proposal-a.css: 2 major (1, 2) · 3 minor (2, 3, 6)
- proposal-b.css: 1 major (1) · 2 minor (4, 6; minor 6 is shared with A)
- leftbar.css: 1 major (3) · 1 minor (1)
- journal-palette-proposal.css: 1 major (4) · 1 minor (5)

B carries 1 major and A carries 2.

---

## Re-run at HEAD (2026-12-22, d1345ba)

Verb: `hallmark audit leftbar.css proposal-a.css proposal-b.css journal-palette-proposal.css`, following `references/verbs/audit.md`. Read-only, graded against DESIGN.md.

| File | sha1 |
|---|---|
| leftbar.css | 3fa9f6ce |
| proposal-a.css | f7b06eaf |
| proposal-b.css | 4f35280a |
| journal-palette-proposal.css | d5489058 |

**Evidence:**
- `final/` shots at 1366, 1920, 2560 and 390.
- `final/measure.json`.
- The re-measured contrast and sidebar numbers in critique-ab.md, "Re-run at HEAD".

**Structural check:** still no AI-template structure and no stamps.

### Earlier findings: closed or not

| Earlier finding | Status now | Evidence |
|---|---|---|
| Major 1: decorative band pushes the work down | **Still major, reduced** | A's min-height went from 240 to 180 and B's strip from 120 to 96. Journal and Board now start at 261 (A) and 277 (B), against 164 live. Today is 313 (A) and 371 (B), against 240 live, so it didn't improve |
| Major 2: full-bleed painting under the rail (A) | **Still major** | The worst decile improved to 9.00 and 8.30 at 1920 and 2560, but single pixels drop to 2.80 and 1.73. The rod and curtain still sit under the rope. The fix now takes 3 breakpoint patches (proposal-a.css 12, 17, 18) and the paper sliver is 57, 28 or 4 px depending on width |
| Major 3: the companion pseudo-element changes the sidebar's height | **Overflow closed; root cause open** | leftbar.css 11-15 hides her on Home, on Today and at max-height 900, so there is no overflow (650/650 at 1366x650). But `::after` still adds 118 px to the column where she shows, so on ≥900 px windows the menu moves 118 px between pages. The fixed-height slot was not adopted |
| Major 4: mid-render token improvisation (journal palette) | **Open, grew** | The new lines 75-76 add `#6f5016` twice, `#fbf7ee`, and 3 more `!important` instead of `var(--j-gold-ink)`. The file now holds 34 lines with raw hex and 4 `!important` |
| Minor 1: raw `#e2c07f` in leftbar.css | **Open** | It still appears twice (lines 4 and 6), and the old `var(--metal,…)` fallback was removed. There are 5 `!important` |
| Minor 2: raw `#f4f7fa00` | **Open, grew** | 8 uses in proposal-a.css |
| Minor 3: A's max-width wraps text | **Open, spread** | The Journal lede still wraps at 1366, and the 56% cap on `.today-top > *` now wraps Today's identity line |
| Minor 4: B's window geometry hangs on magic fallbacks | **Escalated to major** (new major 5) | |
| Minor 5: feTurbulence data-URI inlined 5× | **Open** | journal-palette-proposal.css 22-27 |
| Minor 6: scene mapping duplicated, Board reached by `:has` | **Open, grew** | proposal-a.css 22-29 now repeats B's phone-strip blocks almost line for line |

### New findings

- **Major 5: fixed-offset geometry with no mobile rule.**
  - **Where:** proposal-b.css 4-6, 19-20.
  - **Problem:** `.home-page::before` is placed by `left:42px` and `right:calc(var(--sayo-h,480px)*.2 + 42px)`, with height patches only at 1500 px and 2200 px. At 390 the frame is about 258 px wide, cut off under the rail and touching the dateline (`final/b-home-390.png`).
  - **Fix:** A grid slot or wrapper behind `.home-rail`, plus a `max-width:720px` rule that drops or widens the window.
- **Minor 7: three image systems in A.**
  - **Where:** proposal-a.css 3, 12 and 21-29.
  - **Problem:** A uses a full-bleed Home, half-width carded banners on desktop and strips on phones. They don't share one frame language.
  - **Fix:** One frame, as B does.

### Counts

| | Critical | Major | Minor |
|---|---|---|---|
| Before (d75a7a3, frozen 18:54) | 0 | 4 | 6 |
| Now (d1345ba) | 0 | 5 | 6 |

**Now: 0 critical · 5 major · 6 minor**

The six minors now are the earlier minors 1, 2, 3, 5 and 6, plus the new minor 7. Earlier minor 4 moved up to major 5.

By file:
- proposal-a.css: 2 major (1, 2) · 4 minor (2, 3, 6, 7)
- proposal-b.css: 2 major (1, 5) · 1 minor (6, shared)
- leftbar.css: 1 major (3, partly closed) · 1 minor (1)
- journal-palette-proposal.css: 1 major (4) · 1 minor (5)

None of the earlier findings is fully closed. The overflow half of major 3 is the only clean fix. The counts rose because major 5 is new and visible at 390, and because the journal palette's rule added more raw values.
