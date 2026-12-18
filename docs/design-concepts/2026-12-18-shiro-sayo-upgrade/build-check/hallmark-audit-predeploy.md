# Hallmark audit before deploy: Home (option B) and Today (planks, seven sizes), HEAD c51a041

Scope: src/Home.tsx, src/home.css, the end sections of src/crane/crane.css (lines 396-502), src/ritual. Read-only audit with the hallmark `audit` verb.
Rendered at http://127.0.0.1:5181/?shiro=demo&tour=off with hour=14 and hour=22 in Microsoft Edge (Playwright, channel msedge, reduced
motion). Sample data came from seedSample in tests/visual.mjs, run from a temp script under tests/ that was deleted after the run.
Views: Home, the Today step card, and the Today list (reached through .rs-escape on desktop and .rs-escape-top on the phone), each at
1366x650, 1920x1000, 2560x1300 and 390x844. Shots and numbers are in `shots-predeploy/` (24 screenshots, zoom-todo-*.png, measure.json).

Known open P3s, not listed again: the frog plank looks the same as the others; bare space under the planks; Home at 1366x650 scrolls 42px.

## Measured

- Page errors: 0 across all 24 renders. No horizontal scroll at any size.
- Text floor: no text under 14px in Home or #main at any size.
- Home (option B) at 1920x1000: the day column is at x 844, y 345, 540 wide, and its top lines up with the date line (front top 345).
  The gap to Sayo is 59px. At 2560x1300 (zoom 1.25) the column is at x 1021, 750 wide, and the gap to Sayo is about 297px. The column is
  hidden at 1366 and 390 and at night (by design).
- Font sizes in use on Today (desktop): the step card uses **14, 16, 18, 20, 23, 26, 44**. The list uses 14, 16, 18, 20, 26, 34, 44.
  23px is off the seven-size scale (Pick 3). On the phone the card uses 20 instead, so the scale holds there.
- Plank rows (todo, promise, exercise, SHIRO, Home day) all carry `plank.webp` as their border image at every size.

## Major

1. **Tell: type off the system scale (an eighth size).** Where: src/ritual/ritual.css:75 (`.rs-task`), :88 (`.rs-choice-text`) and :132
   (`.rs-left-text`), each `font:500 23px/1.25`. Measured 23px on the morning choices and the evening task rows at 1366, 1920 and 2560.
   Pick 3 (crane.css:491) says Today reads on seven sizes only, and only the phone override at ritual.css:328 brings them to 20.
   Fix: set all three to `var(--fs-body)` (20) or 26px on desktop, and delete the phone override so one rule holds.
2. **Tell: ragged left edge in a list (the check column breaks on finished rows).** Where: src/crane/crane.css:489
   (`padding-inline: var(--s-3) var(--s-2) !important` on the plank rows) overrides src/styles.css:2082
   (`#main .todo-list.big li.done{padding-left:calc(44px + var(--s-3))}`). Finished rows drop the A-E chip (src/Todo.tsx:94), so their check
   moves 58px left: x 347 against 405 on open rows at 1366 (see zoom-todo-1366.png). This came in with Pick 2.
   Fix: add `.todo-list.big > li.done:not(.rewrite-row){padding-left:calc(var(--s-3) + 44px + var(--s-3)) !important}` after crane.css:490,
   keeping the existing `.is-closed` reset at ritual.css:199 (it also needs `!important` to win there).

## Minor

3. **Tell: a counter that wraps.** Where: src/styles.css:1692 `.training-count`. "0 of 7" breaks onto two lines (37x32 at 1366, 35x32 at
   390). Fix: `white-space:nowrap`.
4. **Tell: gym names on three lines.** Where: src/crane/crane.css:500 (the exercise planks). At 1366 "DB concentration curl" takes three
   lines, past the two-line goal of commit 4bf84bc. Fix: let the sets column shrink (`flex:none; min-width:0` on the name, a smaller gap)
   or give the gym card a 360px minimum before it shares the row.
5. **Tell: a fluid size that leaves the scale.** Where: src/ritual/ritual.css:105 `.rs-go-frog strong` `clamp(26px,2.2vw,32px)` reaches 32px
   from about 1450px wide. Not seen on screen in this run (that step didn't show). Fix: a fixed 26px.
6. **Tell: empty wall at night on wide screens.** Where: src/Home.tsx:28 (`showDay` is false at night). At 1920x1000 and hour 22 the door
   is 740px wide and the next 700px of wall to Sayo is bare. This is by design (daytime only), so it's context for Bao, not a blocker.

## Structural fingerprint

Not the AI template. Home is an asymmetric front door (rail, door, a two-column day, a character), and its stamp in src/home.css:1
("front door (wall + door + companion)", "system: DESIGN.md") matches what renders. The tokens and art all come from tokens.css and
public/art/kit and kit2, and no drift from DESIGN.md was found.

0 critical · 2 major · 4 minor
