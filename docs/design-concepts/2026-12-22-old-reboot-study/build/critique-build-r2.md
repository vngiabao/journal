Method: dual-agent (A: ac3557b3b9cefb19a · B: aad23238080fb77d8)

# Impeccable critique, round 2: option A painted pages (HEAD 91f3e29)

Target: `src/crane/painted.css` and the screens it styles. Report only, nothing in `src/` was edited.

**Score: 27/40 (Acceptable, 1 point under Good).** Round 1 scored 28/40. The two round-1 P1s are fixed. The small drop comes from new findings round 1 missed: the 17:00 time-of-day mismatch, and the nav moving between pages.

**Caveat on the working tree.** While this run went on, another session changed `src/Today.tsx` and `src/crane/painted.css` without committing:
- Today's scene is now `shiroNight(hour)?'night':'morning'` instead of `sceneForHour`.
- The sidebar Sayo moved to `.sidebar-bottom::before`.
- The night Home mask feathers in from 8% to 34%.
- A new `.home-page::after` band was added.

The renders and Assessment A judged HEAD. Assessment B's browser pass saw part of the new edits through hot reload. The rows below marked "touched by WIP" need a re-check once that work lands.

## Design health score

| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of system status | 3 | Rail letters for future days are faded with the crane: about 3.0:1 by day and 2.3:1 at night |
| 2 | Match system / real world | 3 | At 17:00 Today says "Good afternoon", shows an Evening step, Sayo's morning line and the evening painting (Today-1366-h17.png) |
| 3 | User control and freedom | 3 | Skip and "Skip the plan, show my list" are both present |
| 4 | Consistency and standards | 2 | Three image systems (masked Home layer, right-half cards, phone strips). The sidebar Sayo moves the nav down about 118px on some pages only |
| 5 | Error prevention | 3 | Unchanged |
| 6 | Recognition rather than recall | 3 | "Write it" and "Write it first" sit on one screen |
| 7 | Flexibility and efficiency | 2 | At 390 the frog input is below the fold. Home has a dead band of about 200px at 1920 and 2560 |
| 8 | Aesthetic and minimalist design | 3 | Day pages are lovely. Night Home is a grey veil, and its painting has a hard top edge |
| 9 | Error recovery | 3 | Unchanged |
| 10 | Help and documentation | 2 | The tour is the only help |
| **Total** | | **27/40** | **Acceptable** |

## Design specificity verdict

**LLM assessment.** The design is authored for this product. Each painting does its page's job:
- Home: the hill town under the crane rope.
- Today: the hour's window.
- Journal: the harbour lamps.
- Board: a pigeonhole post office.
- Horizon: a map room.

Day Home is now the strongest screen in the app. The rail hangs in the painting's sky, the town opens to the right of the words, and Sayo stands in it. Three things still read as generic:
- Journal, Board and Horizon share one card template.
- Three image systems are in use at once.
- Night Home is a grey veil, where it should be a night.

**Deterministic scan.** `impeccable detect --json src` exited 2 with 200 findings: 198 advisory and 2 warnings.
- painted.css has 21 findings, all advisory:
  - `border-radius:18px` at :27 and :33 is off the scale.
  - Literal hex values appear at :16, :72, :74, :92, :94, :96, :116 and :150.
- Real token drift:
  - :116 hard-codes `#6f5016` and `#fbf7ee`, which are exactly `--j-gold-ink` and `--leaf`.
  - :150 hard-codes `#c9a15a`, which is `--foil`.
  - :72 and :74 are alpha versions of `--foil`.
- False positives:
  - The `#000`/`#0000` stops at :128, :134 and :141 are mask alpha, not colour.
  - The grain fills at :63-68 are SVG texture.
  - Both warnings (styles.css:242 legend key, styles.css:402 wax-seal depth).
  - The 161 legacy findings in styles.css.

**Visual overlays.** The detector was injected on Home at 9, Home at 22, Today, Journal and Settings, then the live server was stopped.
- The only recurring finding was a 1.0:1 contrast flag on the current nav tab. It is a false positive: the paper pill is drawn by `::before`, which the detector doesn't read.
- Journal also flagged a ruled-paper grid from styles.css:692.
- No visible text under 14px was found.
- No text sits on the Home painting where its mask is above 0.

## Overall impression

Option A works by day. The painting is now a backdrop and the words sit on paper. The biggest opportunity is time: the hour now picks the painting, but not the greeting, Sayo's line or the night wall. Let one daypart drive the whole page.

## What's working

1. **Day Home is composed, not pasted.** The masked `::before` layer (painted.css:125-129) keeps the greeting, SHIRO's note and the past days' letters on paper, at 9.0:1. At 2560 the clock tower falls between the two S cranes.
2. **The Journal palette is careful.** The tokens are named, five moods read as five moods, the disabled + Add is warm, and the grain is fixed.
3. **Today follows the hour.** The night strip at 390 is a highlight (Today-390-h22.png), and Settings now has a plain tool heading.

## Priority issues

**[P1] Future-day rail letters fail contrast.**
- Where: src/home.css:28 (`.hr-hook.is-ahead{opacity:.55}`) and :107 (`opacity:.6`).
- Why: the opacity fades the 14px letter along with the crane, to about 2.9-3.2:1 by day and 2.3:1 at night. The week can't be read after dark.
- Fix:
  - Fade only the crane art: move the `is-ahead` crane into a pseudo-element with opacity, and keep the letter at full ink.
  - Colour future letters with `--ink-soft` (8.9:1 on paper).
  - Mark the future with the crane itself (an empty or unfolded hook), not by fading the letter.
- Command: /impeccable polish.

**[P1] Today at 17:00 shows four different times of day.**
- Where: `greeting()` at src/Today.tsx:135 (h<18 gives "afternoon"), the scene at Today.tsx:54, `SayoCorner`'s line from `companionFor`, and the ritual kind from `activeRitual`.
- Evidence: Today-1366-h17.png. The WIP edit (morning painting until night) makes it worse: the morning painting now sits under an Evening step card.
- Fix: add one `daypart(hour)` helper in src/shiro.ts and feed it to all four. Make evening start at the same hour for the greeting, painting, Sayo's line and the ritual.
- Command: /impeccable clarify, then polish.

**[P2] Night Home is still a grey wash.**
- Where: src/home.css:17-18 (the veil `#14283c33` to `59` over `--wall`) and painted.css:130.
- Why: the lede and "A line for today?" measure 4.27:1, under AA for 20px regular text. The painting's top edge cuts hard behind the T/F/S/S cranes.
- Fix:
  - Either tint the night wall into the navy ramp and switch to light ink, or drop the veil outside the painting.
  - Feather the top mask from 14% to about 30%. The WIP edit does this (8%→34%); re-render to confirm.
- Command: /impeccable colorize.

**[P2] The sidebar Sayo moves the nav between pages.**
- Where: the `.sidebar-caption::after` rule at painted.css:16 (HEAD).
- Evidence: Journal-2560 against Home-2560. Nav sits at y322 against y204.
- Fix: take her out of the nav flow. The WIP edit moves her to `.sidebar-bottom::before` (76px). Re-render at 2560 and check that the nav y stays the same on every page and the footer quote isn't crowded.
- Command: /impeccable layout. Touched by WIP.

**[P2] On phones the frog input sits below the fold.**
- Where: painted.css:43-44 (112px top padding plus the 96px strip on `.today-top` at ≤720px).
- Evidence: Today-390.png. "What's your frog today?" lands at y≈680, under the sticky bar. Bao's acceptance covers 1366 only.
- Fix: at ≤720px, shrink the strip to 56px and put the dateline in the same row, or drop the strip on Today.
- Command: /impeccable adapt.

**[P3] Wide Home has a dead band, and one scene is used twice.**
- Dead band: about 200px between the cranes and the greeting at 2560. Pull the greeting up, or let the hooks grow (Bao, Dec 18: rail grows down). The WIP `.home-page::after` band may be aimed at this.
- Reused scene: Journal (painted.css:30) and Today at evening both open on `scene-evening`.

## Round-1 issues

| Round-1 issue | Status |
|---|---|
| P1 rail letters on the painting | Fixed. The contrast problem above is a separate issue |
| P1 Today morning painting at night | Fixed. The WIP edit drops the evening scene, so check this again |
| P2 night Home grey | Open, partly addressed by WIP |
| P2 F crane over the clock tower | Fixed |
| P2 sidebar Sayo never shows at Bao's window sizes | Open by design. WIP lowers the cutoff to 849px height |
| P3 Settings and Progress share a scene | Settings fixed. Progress still falls back to `scene-journey` (painted.css:32) |
| Grain data URI | Fixed |
| Journal lede orphan ("on / this device.") | Open. Horizon has one too ("and / at 40.") |
| Hard-coded fade stops `#f4f7fa00` (painted.css:28, :34) | Open |
| `!important` count | Open, about 20 |

## Persona red flags

**Alex (power user)**
- The nav moves between pages on tall windows (HEAD).
- Every page spends about 190px on the painted card, with no compact mode.
- "Write it" and "Write it first" invite a mis-click.
- The Board needs two intros before the grid ("Your board." and then "Your board, a new beginning.").

**Sam (accessibility)**
- Future letters measure 2.3-3.2:1.
- The night Home lede measures 4.27:1.
- The foil focus ring inside the book (painted.css:95, `#c9a15a` on `#fbf7ee`) measures about 2.2:1, under 3:1 (WCAG 1.4.11).

**Casey (390)**
- The frog input is below the fold.
- The Home cranes shrink to about 35px, and Sayo hangs off the rail's last ring.
- Night Home at 390 (Home-390-h22.png) wasn't reviewed in detail.

## Minor observations

- The Board painting has kanji signage on its posters, which brushes the "no text in images" rule.
- Horizon's "CAREER" map label is letter-spaced capitals. The map's names are exempt from the type steps, but not from "no letter-spaced capitals". Set them in sentence case, or get Bao's ruling.
- At 2560 the sidebar quote repeats the Journal epigraph on the same screen.
- Horizon's disabled "Put it on the map" is pale slate on ice and may not read as a button.

## Questions to consider

1. If the hour drives the painting, shouldn't one daypart drive every word and card on the page?
2. Why is night Home the only night that's a veil instead of a painting?
3. Could the future state live on the crane (an empty hook, unfolded paper) instead of a faded letter?

---

# Polish list (report only, not applied)

Items are in polish triage order. The drift class follows each fix.

**1. Misleading state or inaccessible**
1. **Future rail letters.** home.css:28 and :107. Move the opacity to the crane layer only and keep the letter at `--ink-soft` (local defect).
2. **One daypart for the page.** Today.tsx:135, :54, `companionFor` and `activeRitual`. Use a shared `daypart(hour)` helper (conceptual mismatch).
3. **Book focus ring.** painted.css:95. The foil `#c9a15a` measures about 2.2:1 on the leaf. Use `--j-gold-ink` `#6f5016`, or a 2px foil ring plus a 1px ink inner line, to reach 3:1 or more (local defect).
4. **Night Home lede contrast.** It is 4.27:1 at home.css:17-18. Lift the text to `--ink` on the veil, or lighten the veil behind the text column (local defect).

**2. Responsive and system drift**
5. **Phone strip on Today.** At ≤720px, painted.css:43-44 should be 56px with the dateline in the same row, so the frog input sits above the sticky bar at 390×844 (local defect).
6. **Sidebar Sayo out of the nav flow.** WIP. Verify that the nav y is identical on all 6 pages at 2560×1300 and 1920×1000 (local defect).
7. **Radius.** `border-radius:18px` at painted.css:27 and :33. Add a `--r-scene:18px` token to DESIGN.md `rounded`, or use the existing card value of 14px (missing token).
8. **Token drift.**
   - painted.css:116 should use `var(--j-gold-ink)` and `var(--leaf)`.
   - :150 should use `var(--foil)`.
   - :72 and :74 should be `color-mix(in srgb,var(--foil) 30%/20%/55%,transparent)`.
   - :92, :94 and :96 should get named tokens (`--j-placeholder`, `--j-rule`, `--j-edge`).
   - Class: missing token / one-off.
9. **Fade stops.** `#f4f7fa00` at painted.css:28 and :34 should be `color-mix(in srgb,var(--paper) 0%,transparent)` or `transparent`, so the fade follows the paper token (one-off).
10. **Progress page scene.** It falls back to `scene-journey` (painted.css:32, App.tsx:143). Give it its own scene or a plain heading like Settings (conceptual mismatch).

**3. Visual consistency**
11. **Night Home painting top edge.** Re-render with the WIP mask (8%→34%) at all four sizes, and check that the T/F/S/S cranes sit on a feathered sky (local defect).
12. **Wide Home dead band.** About 200px at 2560. Tighten the gap between the rail and the greeting at ≥1700px, or grow the hooks (layout).
13. **Scene reuse.** Journal and evening Today both use `scene-evening`. Accept it, or give the Journal its own harbour crop (P3).
14. **Text wraps.**
    - Journal lede "Private, on / this device." and Horizon "and / at 40.": add `text-wrap:balance` or a `&nbsp;`.
    - Board double intro: merge "Your board." and "Your board, a new beginning." into one heading.
15. **Label collision on Today.** "Write it" and "Write it first" are near-identical. Give the identity one its own verb, after Bao's ok on the copy (the factual-copy rule says ask first).
16. **Horizon "CAREER".** Letter-spaced capitals against "no letter-spaced capitals". Needs Bao's ruling or sentence case.

**4. Code cleanup**
17. **`!important`.** About 20 uses in painted.css. Most are fights with styles.css specificity. Scope them under `#main` or `.sidebar` and drop the flags, once the WIP lands.
18. **Duplicate mask.** The WIP `.home-page.is-night::before` repeats the full `-webkit-mask-image`/`mask-image` pair. Use custom properties (`--mask-x`, `--mask-y`) set per state, so only the stops change.

Not applied: this run was report-only. The critique snapshot stays open for the polish pass.
