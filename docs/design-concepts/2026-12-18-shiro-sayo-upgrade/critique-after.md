# impeccable critique, round 3: Assessment A (design review)

Target: `port-comp.html` on the test origin (http://127.0.0.1:5181/...port-comp.html?v=home|today&t=morning|night&still).
Seen Dec 18 in a fresh built-in-browser tab at 1366x650 and 1920x1000, all four states (home/today x morning/night).
Detector not run (Assessment B's job). Rounds before: 23/36, then 24/36.

## Design specificity verdict
**Authored for this product.** Nothing here could be lifted into another journaling app unchanged. The week is a rail of
hung paper cranes (a crane per day shown up, today's half folded); the frog step names Eat That Frog and has
frog-costume Sayo in her own column; Bond sits beside the one button; SHIRO speaks through a pinned paper slip; list rows
are the contest's painted planks with paper rings. The OG's shell (deep navy sidebar, "Progress isn't linear. Keep
showing up.", "Who are you becoming? Write your line", Show me around) is back, so the "best of both" ask (K14) reads.
Remaining sameness: the wall itself is a flat pale grey-blue wash. The contest's painted world (washi grain, seal map,
light) is mostly absent behind the content, so the page reads as "pale app with nice stickers" more than "a drawn world"
at 1920.

## Nielsen heuristics (9 scored; 9 n/a: a static comp has no error states to recover from)
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 2 | Morning Today asks "What's your frog today?" while today's list already shows "Eat the frog: Finish the cover letter draft". Cause: `[data-frogrow]` has `hidden`, but `.plank{display:flex}` overrides it (computed `display:flex`, `hidden:true`). Step dots, Day 7 and the rail are otherwise clear. |
| 2 | Match system / real world | 3 | Cranes per day, "Still up, Bao.", "Day 7 is almost kept" are human. "Skip this step" and "Next step" are generic system words in an otherwise warm voice. |
| 3 | User control and freedom | 3 | Skip step, skippable arrival, toggling rings. No way to dismiss a SHIRO suggestion (the brief's "delete collapse with undo") and no back from step 2. |
| 4 | Consistency and standards | 3 | One rail component on both pages, one button shape, one slip. Home Sayo is the same pose morning and night while Today's Sayo changes (frog / wind-down cup). |
| 5 | Error prevention | 2 | SHIRO suggests "Draft the cover letter" while the frog is "Finish the cover letter draft": a duplicate is one tap from being added. Nothing marks a suggestion that already exists. |
| 6 | Recognition rather than recall | 3 | Kicker + hint + placeholder tell him what to type. "See the trail" doesn't say where it goes. |
| 7 | Flexibility and efficiency | 2 | Twice-a-day ritual, but no visible keyboard path (Enter to commit the frog, a key for Next) and no quick-add on the list. |
| 8 | Aesthetic and minimalist design | 3 | Much calmer than round 2: one Sayo per view, one bubble gone, 20px reading text. Weak: the wall is bare, Home's middle band is empty, Today at 1920 leaves ~277px empty under the list. |
| 9 | Error recovery | n/a | Static comp; no failure states shown. |
| 10 | Help and documentation | 3 | Eat That Frog explained in one line, Show me around kept in the sidebar, hints under the input. |
| **Total** | | **24/36** | **Flat vs round 2 (24/36).** Round-2 issues fixed (night collision, 18px text, too many voices), but the frog-row bug and the duplicate suggestion cost what was gained. Fix P1-1 and P1-2 and this is 26/36. |

## Cognitive load
- Today morning at 1366: 7 decision targets above the fold (Write your line, See the trail, input, Write it first, Skip,
  two Add to today) plus three list rings. Above the 4-option guideline, but grouped (header / ritual / two lists), so it
  scans.
- The contradiction in P1-1 is the real load: two sources disagree about whether the frog exists, and he has to work
  out which is true before he can act.
- Home is light: one line, one button, one note. Passes.
- Night Today: one job ("Which promises did you keep?" then Next step). Passes.

## Emotional journey
- **Peak:** Home arrival. "Good morning, Bao." with Day 7, Bond by the button and Sayo full height is warm and fast.
- **Valley:** the morning Today frog step, because the list already answers the question it asks, and SHIRO suggests the
  same task again. Feels like the app isn't listening.
- **End:** night Home ("Day 7 is almost kept. Close the day in two minutes.", SHIRO: "Rest now.") is the best copy in the
  comp: no guilt, a clear finish line. Night Today ends on a plain "Next step"; no reassurance that the day is safe yet.
- No celebration is visible in the comp for keeping a promise (K4's burst is in the app, not here); fine for a still.

## What's working
1. **The rail as the trail.** A crane per day shown up, today half folded, with an honest aria-label. It turns Bond's
   trail (K10) into the contest's art without a guilt meter (K12).
2. **Night is its own state.** Dimmed wall, "Still up, Bao.", one evening job, no calendar line, no suggestions at night,
   wind-down Sayo with a cup. Respects the tired persona.
3. **OG shell restored and dressed.** Navy sidebar, caption, Write your line, Show me around: K3 and K14 hold.

## Priority issues
- **[P1] The frog row shows before the frog is picked (morning Today).** `hidden` is overridden by `.plank{display:flex}`,
  so the list says the frog is done while step 1 asks for it. Fix: add `.plank[hidden]{display:none}` (or toggle a class),
  and show the frog row only after "Write it first". Check the night state still reveals it. Command: /impeccable harden.
- **[P1] SHIRO suggests a task already on today's list.** "Draft the cover letter" vs the frog "Finish the cover letter
  draft". In the real build this is the trust test for SHIRO-in-Reboot. Fix: in the comp, swap the suggestion for a real
  non-duplicate; in the spec, de-duplicate against today's list and mark "already on today" instead of offering Add.
  Command: /impeccable clarify.
- **[P2] The wall is bare at 1920.** Home has an empty middle band between rail and greeting; Today leaves ~277px of flat
  wash under the list. The contest's painted world (grain, seal map, light) isn't behind the content. Dead space is with
  the Brain, so this is flagged, not ruled. Fix: bring the contest's wall texture and one world element into the empty
  band, or let the list/ritual grow. Command: /impeccable layout.
- **[P2] No way to say no to SHIRO.** Suggestions have Add only. Fix: a quiet "Not today" with undo (the brief's take on
  delete-collapse). Command: /impeccable harden.
- **[P3] Generic action words in a warm voice.** "Next step", "Skip this step", "See the trail". Fix: "Done, next",
  "Not now", "See all the cranes". Command: /impeccable clarify.

## Persona red flags
**Bao tired at night:** lands on Home, "Close the day" is the one button: good. On Today the step says "Tick them on
today's list below", but at 1366x650 only the frog row and two rows show above the fold; a longer list means scrolling
past the Next step button and back. Night Home Sayo is still the daytime waving pose, so the world doesn't wind down with
him on the first screen he sees. Nothing tells him the day is already counted (Day 7 "almost kept") once he's on Today.

**Bao rushed in the morning:** clicks "Pick today's frog", sees the frog already in the list, and has to decide whether
to retype it or skip (P1-1). SHIRO offers the same task again (P1-2). No Enter-to-commit or keyboard path is shown; each
extra click on a 2-minute ritual matters.

**First run (no goals yet):** not shown in the comp. The list, rail and Day 7 all assume history; the empty state is open.

## Minor observations
- Home's rail sits tight under the top edge at 1366 (cranes clipped close to the rail art); fine at 1920.
- The hint under the input is 16px; reading text elsewhere is 20px. It's a hint, but the gap between 16 and 20 is visible.
- Suggestion planks are 720px wide at 1920 for 3-word rows; the "Add to today" link sits far from its text.
- Today's half-folded crane (`kit2/half.webp`) reads as a small paper boat at both sizes, not as a crane in progress;
  the meaning only exists in the aria-label.

## Questions to consider
- What if the frog step disappeared once a frog exists, so morning opens on "today's three"?
- Should SHIRO's suggestions appear only after the frog is picked, so the morning stays one job at a time?
- What would the wall look like if the cranes Bao has kept this month filled the empty band at 1920?
