⚠️ DEGRADED: single-context (run by a coordinator's read-only subagent; Assessment A was written before the detector ran, but not in an isolated sub-agent)

# Impeccable critique: the parity restore on Home and Today (HEAD eefabed)

Read-only, 2026-12-18. Scope: commits f98c430 (grain and paper back, old navy sidebar, Sayo's corner on Today, quote of the day on Home), e4594a9 (the quote follows SHIRO's note in one column and takes the day's slot on wide walls; dead sidebar tokens removed) and eefabed (step card full row, SHIRO's row matches it below 1760, sidebar rows tighten at heights of 820 and under, Home on the phone bar, the empty-quote prompt follows the hour).

Before = `critique-picks.md` (ee98beb), 30/40.

Not scored as defects (decided): the band under the crane rail at 1920 (Bao's option B), the two Sayos on Today (Bao's restore), the "morning" SHIRO note (demo data).

Method: live at http://127.0.0.1:5181/?shiro=demo&tour=off with hour=9 and hour=20, `#Home` and `#Today`, in headless Edge with reduced motion. Sizes: 1366x650, 1366x768, 1536x864, 1680x900, 1920x880, 1920x1000, 2560x1300 and 390x844 (the last through screen-check). Element boxes were measured with getBoundingClientRect. Detector: `impeccable detect --json src/Home.tsx src/Today.tsx src/Todo.tsx src/App.tsx` returned `[]` (0 findings, exit 0). No browser overlay was injected.

## Measured

| View | Size | Result |
|---|---|---|
| Home h9 | 1366x650 | Note 467-673, the same as ee98beb, so the first-screen fix holds. The quote sits below it at 697-774. The page is 838 tall (it was 737). Sayo is bottom-anchored and now runs 526-838, so only her hair shows on the first screen. At ee98beb she ran 425-737 and her head and chest showed |
| Home h9 | 1366x768 | Note 541-747. Quote 771-848. Sayo 543-912, so 144 px is cut (it was 43) |
| Home h9 | 1680x900 | The 'front quote' / 'note day' grid. The empty quote sits at x790, y491-568. Its top lines up with nothing: the date is at 382 and the button at 516 |
| Home h9/h20 | 1920x880 | The quote takes the day slot at x854, y396, level with the date line. "A line for today?" shows at hour 20 |
| Today h9 | 1366x650 | Card 296-1318, SHIRO's row 296-1318 below it: one left edge and one right edge. Sidebar rows are 40 px tall and nothing at the foot clips |
| Today h9 | 1536x864 | Card 296-1488, SHIRO's row 296-1488. Last round this band had 3 different right edges; now it has 1 |
| Today h9 | 2560x1300 | Card 336-1826, suggestions 1858-2472, top-aligned at 336 |
| Today h20 | 1920x1000 | No suggestions. The card runs the full row, 296-1872, 1576 wide. Below the buttons its right pane is about 870x250 px of empty sheet |
| Today | 390x844 | The bottom bar holds 6 places, Home included. All labels fit and none wrap |

## Last round's issues

1. **H4 split edges from 1500 to 1759 px: FIXED.** The card and SHIRO's row now share both edges in this band.
2. **Home fold loss at 1366x650 (hallmark-parity major 1): FIXED for the note.** It is back to 467-673. The fix created a new issue with Sayo (P1 below).
3. **Orphaned quote at 1920 (hallmark-parity major 2): FIXED at 1900 px and up, as long as the window is at least 820 px tall.** It remains between 1680 and 1899 px (P2).

## Design health

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | The note's "2 suggestions for today" is on the first screen at 1366x650 again. |
| 2 | Match with the real world | 4 | Grain paper and the navy sidebar read as the old Reboot's paper and cloth again. The quote prompt changes with the hour. |
| 3 | User control and freedom | 3 | No change. |
| 4 | Consistency and standards | 3 | Up inside the score: Today has one edge system at every width. Home's quote at 1680-1899 lines up with no edge, so the score stays at 3. |
| 5 | Error prevention | 3 | No change. |
| 6 | Recognition over recall | 3 | Home is on the phone bar now, so it can be reached in one tap. |
| 7 | Flexibility and efficiency | 3 | No change. |
| 8 | Aesthetic and minimalist | 3 | The grain brings back warmth. Against it: Sayo is cut to her hair at 1366x650, and the evening card leaves a wide empty pane at 1920. |
| 9 | Error recovery | 3 | No change. |
| 10 | Help and documentation | 2 | Tour only. |

**Total 30/40, flat on the picks round (30). Band: Good (75%).** The Today edges got better and Sayo's fold got worse, and the two cancel out.

## Design specificity

Authored for this product. The washi grain, the navy cloth sidebar, the crane rope and the frog step can't be lifted into another app unchanged. The parity restore makes it more specific, not less.

## What works

- Below 1760 px, the step card and SHIRO's row now stack as one column with shared edges. This is the cleanest Today has been at 1366 and 1536.
- With no day column at 1900 px and up, the empty quote takes the day's slot, level with the date, instead of floating mid-wall.
- The six-place phone bar fits at 390 with no wrapping, and Home is one tap away.

## Priority issues

1. **[P1] Sayo pushed off the first screen at 1366x650 and 1366x768.**
   **Why:** `.home-sayo` is bottom-anchored (`src/home.css` 56). The quote now follows the note (`src/home.css` 135), which adds about 100 px to the page, so Sayo moves down with it. At 1366x650 only her hair shows. Home's one character beat is lost at Bao's most common window.
   **Fix:** On short windows (the `max-height:760px` rule), anchor Sayo to the first-screen bottom (`bottom:auto; top:calc(100svh - var(--sayo-h))`), or collapse the empty quote to one "Write a line" link inside the note's foot so the page doesn't grow.
   **Suggested command:** /impeccable layout.
2. **[P2] The empty quote floats between 1680 and 1899 px.**
   **Why:** `src/home.css` 65-66 places it in the `quote` area with `align-self:end`. At 1680x900 its top is at 491, which matches neither the date (382) nor the button (516).
   **Fix:** Extend the line 136 rule down to 1680 px, or set `align-self:start` there so it lines up with the date.
   **Suggested command:** /impeccable layout.
3. **[P2] Evening Today at 1920: the full-row card leaves about 870x250 px of empty sheet.**
   **Why:** The parity choice (crane.css 567) gives the evening step 1576 px with one line of content.
   **Fix:** This is Bao's parity call, so it isn't a must-fix. If he wants it changed, cap the card when `.shiro-suggests` is absent, or let the right pane hold the day's ticks.
   **Suggested command:** /impeccable layout.
4. **[P3] Sidebar rows are 40 px tall on windows of 820 px height or less** (`crane.css` 590). That is under the 44 px target. It's fine for a pointer, but tight for touch on a tablet.
5. **[P3] The quote prompt reads `hourNow()` at render** (`Todo.tsx` 110). It won't change from "start the day" to "for today" until a re-render after noon. This is harmless.

## Persona red flags

- **Bao at 1366x650 in Edge (the real window):** opens Home and sees the note but not Sayo. That's the regression in P1.
- **Bao on the phone:** the six-place bar works and Home is reachable. No flag.

## Questions skipped

Questions skipped: read-only subagent pass for a coordinator; the decisions go back to the coordinator.

## Known screen-check FAILs (recorded at 296ec58)
Home fails screen-check's dead-space test at 1366x650, 1920x880 and 2560x1180 (45/52/61% on the empty profile, no
day column). The band under the rail is Bao's picked option B ("B stretch element better and less blank space",
KEEP K19). The rest of the empty area is the empty profile's missing day column: with data, the frog, the next three
and Today's line fill it. Whether option B's band covers all three counts as Bao's call; it is on the sheet for him.
