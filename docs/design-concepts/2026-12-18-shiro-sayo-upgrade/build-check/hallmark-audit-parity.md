# Hallmark audit: parity commit f98c430

Date: 2026-12-18. Read-only, no source edits. Verb: `hallmark audit src/home.css src/crane/crane.css src/Home.tsx`, following `references/verbs/audit.md`.

Scope: only what `git show f98c430 -- src public` changed:
1. Grain background restored: `--ground` is the washi tile over `--paper` (`src/crane/crane.css` 11-13), `--paper` is now #f4f7fa (`src/tokens.css` 7), and Home's wall sits on `--ground` (`src/home.css` 14).
2. Old sidebar: grain multiplied over `--blue-deeper` (`src/crane/crane.css` 233-239).
3. Sayo's corner is shown again on Today: the `.has-ritual .sayo-corner{display:none}` rule was removed (`src/crane/crane.css` 434-435).
4. Quote of the day on Home: `<MorningQuote>` in `.home-quote` (`src/Home.tsx` 73-75). The grid areas are in `src/home.css` 65-66 and 82-83, and the light-paper restyle is in 125-132.

Evidence: `screen-check.mjs` on http://127.0.0.1:5181/?shiro=demo&tour=off&hour=9 for #Home and #Today (`sc-Home-parity.txt`, `sc-Today-parity.txt`), compared with `sc-Home-picks.txt` and `sc-Today-picks.txt`. Clean screenshots came from a separate run per page, so the two pages couldn't overwrite each other's `.bao-check` shots. I viewed Home at 1366x650 and 1920x880, and Today at 1366x650. No source was edited.

## Findings

### Critical

None. Every new colour and background goes through a token (`--ground`, `--paper`, `--blue-deeper`, `--ink`, `--metal`). Headings stay upright. No chrome is redrawn. No text is under 14px.

### Major

1. **Tell:** fold loss regression at the smallest window.
   **Where:** `src/Home.tsx` 75 (`.home-quote` sits between the door and the note in the single-column flow) and `src/home.css` 125 (no short-window rule for it).
   **What:** at 1366x650 the empty quote ("A line to start the day?" plus "Write a line") takes about 100px above SHIRO's note. The note now starts at about y=567, so only its first line shows, and Sayo shows only her hair. The ee98beb fix had put the note at 467-673. This undoes that fix.
   **Fix:** below 1680px, place `.home-quote` after `.home-note` in the flow (or in the `max-height:760px` rule). An alternative is to collapse the empty state to the single "Write a line" button.

2. **Tell:** orphaned element floating in dead space.
   **Where:** `src/home.css` 82-83 (`grid-template-areas:'front day' 'note quote'` from 1900px).
   **What:** at 1920x880 the empty quote sits alone at x≈855, y≈785, in the middle of the wall. Its left edge lines up with nothing, `.home-day` above it is empty at hour=9, and Sayo stands about 700px away. It reads as stray text, not a placed slip. The FAIL is still there: a 31% top-middle gap.
   **Fix:** when there's no quote yet, fold the prompt into SHIRO's note as one line, or into the door under "Plan my morning". When there is a quote, put it in the `day` column's top-left so it shares the column edge.

### Minor

1. **Tell:** the same character twice in one view.
   **Where:** `src/crane/crane.css` 434-435 (the corner is restored).
   **What:** on Today at 1366x650, the corner Sayo with her bubble ("Pick one promise to keep") and the frog-hood Sayo in the step card are both in view, giving two voices and two instructions. Bao asked for this restore ("the new figma only add elements, not scrapping all the features away"), so it is flagged and not counted against the build.
   **Fix:** none now. If Bao wants it later, make the bubble echo the step card's own question.

2. **Tell:** dead tokens.
   **Where:** `src/tokens.css` 7 (`--sidebar-top`, `--sidebar-bottom`).
   **What:** the sidebar no longer reads them.
   **Fix:** remove them, or point the old-sidebar rule at a named `--sidebar` token.

3. **Tell:** a redundant override.
   **Where:** `src/home.css` 128.
   **What:** `.home-quote .day-quote::before{color:var(--metal)}` repeats the base rule in `styles.css` 798.
   **Fix:** delete the line.

4. **Tell:** `!important` on the sidebar background and blend mode.
   **Where:** `src/crane/crane.css` 236-237.
   **What:** this follows the existing crane.css pattern, but it adds two more forced declarations.
   **Fix:** leave it for now, and fold it into `styles.css` when crane.css is cleaned up.

5. **Unverified:** I didn't measure the 1680-1899px grid (`'front quote' / 'note day'`), and I didn't zoom in to check the 256px grain tile for visible repeats at 2560. Neither is counted.

## Screen-check versus the picks

| Page | Picks (ee98beb) | Parity (f98c430) | New |
|---|---|---|---|
| Home | 3 FAIL dead-space (1366 50%, 1920 55%, 2560 67%), 11 WARN | 3 FAIL dead-space (1366 46%, 1920 51%, 2560 59%), 11 WARN | No new FAIL. All 3 are known, and each is smaller. The narrow-strip WARN eased (36→54% at 1920, 31→50% at 2560) |
| Today | 0 FAIL, 7 WARN | 0 FAIL, 7 WARN | The first screen is fuller (1366 11→5%, 2560 45→26% empty). The 390 near-miss edges went from 3 to 4 (new: 33px vs 40px) |

The numbers improved, but the Home 1366 shot shows the fold regression in Major 1, which the numbers alone don't catch.

**Count: 0 critical · 2 major · 4 minor** (plus one unverified item).
