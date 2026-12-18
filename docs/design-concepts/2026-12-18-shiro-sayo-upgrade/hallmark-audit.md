# Hallmark audit: port-comp.html (round 2)

Date: 2026-12-18. Verb: `hallmark audit`, read-only. No edits were made to the comp.
Target: `port-comp.html` (224 lines), rendered at http://127.0.0.1:5181/... with `?v=home|today&t=morning|night&still`.
Rendered at 1366x650 (Bao's 1366 window), 1920x880 and 1024x650, in a fresh built-in browser tab that was closed afterwards. The phone fallback was not graded, and dead space at 1920/2560 was left with the Brain, as the brief asked.
Kept items (kit/kit2 paper art, Zen Maru Gothic as the only font, the navy sidebar, Sayo and Bond) were judged on execution only, not on whether they belong.

Structural fingerprint: pass. This is no AI template. Home is an asymmetric front door (crane rail, greeting, slip, Sayo standing at the right edge). Today follows the OG order (becoming plus trail, the ritual, the list). The file has no Hallmark stamp, and it is a comp, so the stamp check does not apply.

## Previous round (1 critical / 5 major / 6 minor): status

| # | Earlier finding | Now |
|---|---|---|
| 1 | Focus ring clipped by the octagon clip-path (critical) | **Fixed.** `.primary:focus-visible` now draws an inset ring (line 41). |
| 2 | Night half wired | **Partly fixed.** The copy, the input removal, the frog row, the wind-down Sayo on Today and the dropped suggests all switch now. Still open: the orphan label, the dead "Next step" button, and the Home pose at night (see M2, m1). |
| 3 | Three mascots on one screen | **Fixed.** Each screen now shows two characters: Home has Sayo and Bond, Today has Bond and frog Sayo. |
| 4 | Bond placement | **Fixed.** Bond leads the trail on Today and sits by the primary button on Home. |
| 5 | List width | **Partly fixed.** Columns are capped at 880px, but at 1366 the frog row wraps to 2 lines (M3). At night, half the band is empty (m2). |
| 6 | Dead checkboxes and hrefs | **Partly fixed.** The rings toggle now. 5 nav links are still `href="#"`, and 7 buttons do nothing (M4). |
| 7 | Card-in-card button | **Fixed.** No `.secondary` is left in the markup. The CSS is dead (m4). |
| 8 | Narrow bubble | **Fixed.** No bubble in the markup. The CSS is dead (m4). |
| 9 | Duplicate status lines | **Fixed.** "Day 7" appears once per screen, and the sidebar has one motto and one status line. |
| 10 | Literals | **Mostly fixed.** One colour literal (`#dfe5ec`) and a few px font literals are left (m5). |
| 11 | Bare `1fr` | **Fixed.** Every track is `minmax(0,…)` or has a floor. |
| 12 | No small layout | **Fixed as a fallback** (`max-width:900px`). The band between 900 and about 1200px still breaks (M1). |

## Critical

**C1. State lies: the frog row shows before a frog is picked.**
- Where: line 168 (`data-frogrow hidden`) against line 96 (`.plank{display:flex}`).
- What happens: the author's `display:flex` beats the `hidden` attribute. In the morning the list already shows "Eat the frog: Finish the cover letter draft" while the ritual above it still asks "What's your frog today?". Measured: `hidden=true`, computed `display:flex`, the row is 463x71 at 1366. The core ritual contradicts itself on first look.
- Fix: add `[hidden]{display:none!important}`, or `.plank[hidden]{display:none}`.

## Major

**M1. Wrap-to-two-lines clickable text and a crushed ritual at about 1024-1200px.**
- Where: lines 75 and 104 (the header's fixed 440px column), line 81 (the 3-column ritual), line 107 (the fallback starts only at 900px).
- What happens at 1024x650: the h1 "Good morning, Bao." breaks over 3 lines (148px tall). "Write your line" wraps to 3 lines, "Write it first" to 2 and "Skip this step" to 3. The ask column is 190px wide and the answer column 216px, so the placeholder is clipped.
- Fix: add a `max-width:1200px` step. Stack the header there, drop the ritual to 2 columns (frog Sayo goes under the ask), and set `white-space:nowrap` on `.text-btn` and `.primary`.

**M2. Night is still half wired: an orphan form label and a dead "Next step".**
- Where: line 161, and lines 192-193.
- What happens: the input is removed, but `<label for="frog">Done ticking?</label>` stays. It now points at nothing and is styled as a field label above empty space. "Next step" has no handler.
- Fix: at night, turn the label into a `<p class="kicker">`, and give "Next step" a step-2 state (even a stub), or show the step-2 copy.

**M3. List width: the frog row wraps at Bao's 1366 window.**
- Where: line 94 (two equal columns) and line 168.
- What happens: each column is 463px, so "Eat the frog: Finish the cover letter draft" breaks to 2 lines while every other plank is 1 line. The plank art stretches to 71px.
- Fix: give the list the wider track (`minmax(0,1.4fr) minmax(0,1fr)`), or shorten the label to "Frog:".

**M4. Dead hrefs and buttons in a comp Bao will click.**
- Where: lines 116-120 (5 nav links are `href="#"`), and lines 122, 150, 153, 164 and 173-174 ("Show me around", "Write your line", "See the trail", "Write it first", "Skip this step", 2x "Add to today").
- What happens: the comp jumps to the top or does nothing when clicked.
- Fix: mark the nav links that aren't built as `aria-disabled="true"` with no href. Wire "Write it first" to reveal the frog row (this also proves C1), and "Add to today" to append a plank.

## Minor

- **m1. Night Home pose.** Line 142: Sayo waves the morning "hello" pose under "Still up, Bao." The wind-down art exists and is already used on Today. Fix: swap `#sayo-img` to `sayo/s-wind-down.webp` at night, and end the arrival on that pose too (line 213).
- **m2. Empty half at night.** Lines 94 and 195: once suggests is removed, the list keeps a 463px track beside an empty column. Fix: add `.lower:has(.list:only-child){grid-template-columns:minmax(0,880px)}`, or give the list `grid-column:1/-1`.
- **m3. Today's crane is off-style.** Line 55: the kit2 `half.webp` is a thin line sketch at 54% of a hook, beside painted cranes. At 1366 it reads as a scribble. Fix: size it to match `--crane` and use a painted half-fold from the kit set.
- **m4. Dead CSS.** Lines 42-43, 86 and 101-103: `.secondary`, `.frog-col .bubble` and `.corner` are left over from the removed elements. Fix: delete them.
- **m5. Leftover literals (mid-render token improvisation).** Line 36 has `#dfe5ec`. Line 22 has `20px`, and the brand mark, `.dots` and the trail use px sizes that aren't tokens. Fix: add `--night-ground`, and use `--fs-*` for the brand line.
- **m6. A stock web input among the paper art.** Line 90: an 8px-radius, 1px-border input is the one plain form control in a paper world. Fix: give the field a paper or slip edge (border-image from the kit), or an underline-only field on the slip.

## Count

1 critical · 4 major · 6 minor
