# Hallmark audit: Bao's sheet picks at HEAD 4eb0edb (Home B, Today B)

Date: 2026-12-18. Read-only, no source edits. Replaces the earlier audit of the eddd7f5 picks that sat at this path.

Scope: only the two new blocks.
- `src/home.css` 117-120: Home pick B, the rail grows down (`--crane:clamp(80px,8.4vw,176px)`, `.hr-hook` height `× 1.9`) and Sayo smaller (`--sayo-h:min(48vh,480px)`, 721-1100 px `min(38vh,340px)`).
- `src/crane/crane.css` 571-580: Today pick B, a two-column grid on `.today-page.has-ritual` from 1500 px, with SHIRO's suggestions in column 2, row 3.

Not judged: the layouts themselves (Bao picked them, KEEP K19), the crane-wall world, and every KEEP row. Only execution defects of this change.

Evidence: `docs/design-concepts/2026-12-18-code-chrome-rebuild/evidence-picks/` (10 shots), plus live measurements on http://127.0.0.1:5181/?shiro=demo&tour=off (hour=9 and hour=20) at 1366x650, 1536x864, 1920x1000 and 2560x1300.

**Working-tree note.** While this audit ran, another chat changed `src/crane/crane.css` without committing it. The Today block now starts at 1760 px, uses `minmax(0,1fr) clamp(464px,24vw,640px)` and sets `max-width:none` on the card. The findings below are for HEAD. Where that change already fixes a finding, the finding says so.

## Measured (HEAD)

| Check | Result |
|---|---|
| Hook box vs crane art, 1920x1000 | hook box 161x306. Art is 152x188 at `contain`, top-aligned, so it draws 161x199. **107 px of every hook box is empty** |
| Rail-to-greeting band, 1920x1000 | crane art ends at about 265, greeting starts at 464. About 200 px of bare wall |
| Rail-to-greeting band, 2560x1300 (shot) | crane art ends at about 285, date at 555. About 270 px of bare wall |
| First screen, 1366x650 | hook 115x218 (76 px empty). Page is 812 tall. SHIRO's note runs from 541 to 748, so only 109 of its 207 px show. Sayo runs from 500 to 812, so only her head (150 px) shows |
| Today grid, 2560x1300, hour=9 | columns 1080 + 560, gap 48. Card 1080 wide, suggestions 560 wide. The bond strip stops at x 2008 while the page and footer run to 2472 |
| Today grid, 2560x1300, hour=20 (evening ritual) | still `display:grid`, columns 1080 + 560, but **no `.shiro-suggests` renders**, so column 2 stays empty |
| Today, 1500-1759 px (HEAD math, 1536x864) | content about 1192 px wide. Column 2 takes at least 340 px plus the 48 px gap, which leaves the two-pane card about 804 px (it was 1080) |
| Today 2560 evidence shot vs HEAD | the shot shows suggestion rows about 1024 px wide and the strip running to 2472. HEAD caps column 2 at 560, so this shot was not taken from HEAD's CSS |
| Mobile (390) | both blocks are gated at `min-width:721px` (Home) and `1500px` (Today), so mobile is untouched. The 390 shots match |
| Text under 14px, overflow | none added. Both blocks change only sizes and the grid |

## Findings

### Critical

None.

### Major

1. **Tell:** hollow element (the hook boxes grow, but the cranes don't).
   **Where:** `src/home.css` 119, `.hr-hook{height:calc(var(--crane) * 1.9)}`, with the art set at line 100 to `background-position:center top; background-size:contain`.
   **What:** the commit says "bigger cranes on longer hooks", but the paperclip and crane are a single image at a fixed 152:188 ratio. The extra height is empty box below each crane: 107 px at 1920 and 76 px at 1366. That box pushes the greeting down and leaves a 200-270 px empty band between the rail and the greeting at 1920 and 2560. That is the "blank space" Bao picked B to remove.
   **Fix:** size the box to the art, `.hr-hook{height:calc(var(--crane) * 1.24)}` (188/152), and make the hooks longer for real by drawing the string. Set `.hr-hook{background-position:center bottom}` and draw a pen line from the rail down to the clip with `.hr-hook::after{content:'';position:absolute;left:50%;top:0;width:2px;height:calc(var(--crane)*.6);background:var(--ink-pen)}`. Then the extra height carries cranes and string, not air.

2. **Tell:** fold loss at Bao's smallest window.
   **Where:** `src/home.css` 119. The bigger `--crane` (115 px at 1366) and the 1.9 hook have no height guard.
   **What:** at 1366x650 the page is 812 tall. SHIRO's note is cut in half at the fold, and Sayo shows only her head (`home-1366x650.png`). The rail eats 218 px of a 650 px screen.
   **Fix:** tie the crane to height too, `--crane:clamp(80px,min(8.4vw,17vh),176px)`, and add `@media (min-width:721px) and (max-height:760px){.hr-hook{height:calc(var(--crane)*1.3)}}`. Then the note and Sayo's upper body land above the fold at 650.

3. **Tell:** empty column (a state the layout didn't cover).
   **Where:** `src/crane/crane.css` 574, `#main .today-page.has-ritual{display:grid;...}`.
   **What:** `has-ritual` is set for both the morning and evening rituals. `ShiroSuggests` renders only for the morning ritual (Today.tsx 63), and it returns null at SHIRO's night hours or with no rows (ShiroSuggests.tsx 14, 17). In those states column 2 is an empty 560 px track beside a card capped at 1080. Measured at 2560x1300, hour=20: about 1056 px of bare wall right of the card. The uncommitted 1760 px rewrite still has this problem: its empty column is `clamp(464px,24vw,640px)`.
   **Fix:** gate the grid on the column existing: `#main .today-page.has-ritual:has(> .shiro-suggests){display:grid;...}`, and apply the same `:has()` to the child rules.

4. **Tell:** cramped primary card (the breakpoint is too low).
   **Where:** `src/crane/crane.css` 573-574, `@media (min-width:1500px)` with `minmax(0,1080px) minmax(340px,560px)`.
   **What:** from 1500 to about 1760 px, column 2 takes its 340 px minimum first, which squeezes the two-pane step card from 1080 to about 800 px (1536 window). The task card is the one thing this screen is for, and it shrinks to make room for the side list. None of the evidence shots covers this range (they jump from 1366 to 1920).
   **Fix:** already in progress in the working tree: start at `min-width:1760px` and let the card take `minmax(0,1fr)`. Commit that, then add a 1600x900 shot to evidence-picks to show the card's width.

### Minor

5. **Tell:** ragged right edge. At HEAD, 2560: the grid tracks sum to 1688 px inside a 2136 px page, so the header strip ends at x 2008 while the footer rule runs to 2472. **Fix:** the working-tree `1fr` first column fixes this. Keep it.
6. **Tell:** stale evidence. `today-2560x1300.png` shows suggestions about 1024 px wide, which HEAD's CSS can't produce. **Fix:** re-shoot all of evidence-picks from the commit you name, and write the commit hash into the sheet.
7. **Tell:** Sayo shrinks twice at night. `.is-night .home-sayo{height:calc(var(--sayo-h)*.62)}` (home.css 58) now multiplies the new, smaller `--sayo-h`: 298 px at 1920 (it was 397), and 211 px at 721-1100. **Fix:** check the night shots. If she reads too small, raise the night factor to `.8` inside the pick-B media query.
8. **Tell:** a magic row number. `.shiro-suggests{grid-row:3}` assumes BondJourney always renders as child 2. If the strip is ever missing, the card auto-places in row 2 and the suggestions drop a row below it. **Fix:** place the card explicitly, `.ritual-card{grid-row:3}`, or name the areas with `grid-template-areas:"top top" "strip strip" "card side"`.
9. **Tell:** a hardcoded line. The 721-1100 Sayo override duplicates the existing `max-width:1100px` rule at line 59 (`min(46vh,420px)`). Two rules now set the same variable for the same range, and the later one wins only by source order. **Fix:** edit line 59's value instead of adding a second rule.

No structural AI-template tell. No Hallmark stamp in either file to check against. There is no `design.md` in Hallmark's sense, and the project's DESIGN.md / KEEP rows were respected.

**0 critical · 4 major · 5 minor**
