# Hallmark audit: the parity restore and its fixes (f98c430, e4594a9, eefabed)

Date: 2026-12-18. Read-only, no source edits. Verb: `hallmark audit src/home.css src/crane/crane.css src/Home.tsx src/App.tsx src/Todo.tsx`, following `references/verbs/audit.md`. DESIGN.md is in place, and the new code was checked against its tokens.

Previous run: `hallmark-audit-parity.md` (f98c430 only). That run found 0 critical, 2 major and 4 minor.

Evidence: screen-check on http://127.0.0.1:5181/?shiro=demo&tour=off&hour=9 for #Home and #Today (`sc-Home-parity.txt`, `sc-Today-parity.txt`, overwritten), plus getBoundingClientRect measurements in headless Edge at 1366x650, 1366x768, 1536x864, 1680x900, 1920x880, 1920x1000 (hour 20) and 2560x1300. I viewed Home at 1366x650, 1680x900 and 1920x880, and Today at 1920x880, 1920x1000 (hour 20) and 390x844.

## What the fixes changed (e4594a9, eefabed)

- `src/home.css` 135-136: the order is note, then quote, then day. From 1900 px wide and 820 px tall, with no day column, the quote takes the `day` area at the top.
- `src/tokens.css`: `--sidebar-top` and `--sidebar-bottom` are removed.
- `src/crane/crane.css` 444 and 567: `.shiro-suggests` and `.ritual-card` lose their caps, so both run the full row.
- `src/crane/crane.css` 590-591: sidebar rows are 40 px tall on windows of 820 px height or less, and the phone bar has 6 columns.
- `src/App.tsx` 138: Home is on the phone bar.
- `src/Todo.tsx` 110: the empty prompt reads `hourNow()`.

## Previous findings

| Previous | Status |
|---|---|
| Major 1: fold loss at 1366x650 (the quote pushed SHIRO's note down) | **Fixed for the note.** The note is back at 467-673. It caused the new major 1 below |
| Major 2: orphaned quote mid-wall at 1920 | **Fixed at 1900 px and up with height of at least 820** (the quote sits at x854, y396, level with the date). **Still there at 1680-1899** (major 2 below) |
| Minor 1: two Sayos on Today | Decided (Bao's restore), so not counted |
| Minor 2: dead sidebar tokens | **Fixed** |
| Minor 3: redundant `.home-quote .day-quote::before{color:var(--metal)}` | **Still there** (`src/home.css` 128) |
| Minor 4: two `!important` on the sidebar | Still there (crane.css), deferred to the crane.css cleanup |
| Unverified: the 1680-1899 grid | Now measured; see major 2 |

## Findings

### Critical

None. Every new value is a token (`--fs-label`, `--s-*`, `--ink-soft`, `--blue`). Headings stay upright. No chrome is redrawn. No text is under 14px at any size. Nothing scrolls sideways at 390.

### Major

1. **Tell:** a hero character falls below the fold, which is a regression.
   **Where:** `src/home.css` 56 (`.home-sayo` is `position:absolute; bottom:0`) together with 135 (the quote now follows the note in one column).
   **What:** the quote adds about 100 px under the note, and Sayo rides the page bottom down with it. At 1366x650 she runs 526-838, so only her hair is on the first screen. At ee98beb she ran 425-737 and her head and chest showed. At 1366x768 the cut grew from 43 to 144 px.
   **Fix:** in the `max-height:760px` (or one-column) rule, pin Sayo to the first screen (`top:calc(100svh - var(--sayo-h)); bottom:auto`). Another option is to fold the empty prompt into one "Write a line" link in the note's foot so the column doesn't grow.

2. **Tell:** an orphaned element in dead space, left in a narrower band.
   **Where:** `src/home.css` 65-66 (`'front quote' / 'note day'`, `.home-quote{align-self:end}` for 1680-1899 px).
   **What:** at 1680x900 the empty quote sits at x790, y491-568. Its top matches neither the date (382) nor the button (516), and nothing sits above or below it.
   **Fix:** lower line 136's breakpoint to 1680 px, or set `.home-quote{align-self:start}` in the 1680 rule so it lines up with the date.

### Minor

1. **Tell:** a touch target under 44 px. **Where:** `src/crane/crane.css` 590. **What:** sidebar rows are 40 px tall on windows of 820 px height or less. **Fix:** keep 44 px and take the space from the sidebar's top margin or the tagline instead.
2. **Tell:** a redundant override, carried from the last run. **Where:** `src/home.css` 128. **Fix:** delete the line.
3. **Tell:** a wide, empty panel. **Where:** `src/crane/crane.css` 567 (the full-row card). **What:** in the evening at 1920 there are no suggestions, so the card is 1576 wide with one line in its right pane, leaving about 870x250 px of empty sheet. This is Bao's parity choice, so it's flagged but not argued. **Fix, if wanted:** cap `.ritual-card` when `:not(:has(> .shiro-suggests))`.
4. **Tell:** a time read that doesn't update. **Where:** `src/Todo.tsx` 110. **What:** `hourNow()` is read on render only. **Fix:** none needed, or derive it from the page's `now`.
5. **Tell:** `!important` on the sidebar and the tabbar grid. **Where:** `crane.css` 236-237 and 591. **Fix:** fold it into the crane.css cleanup.

## Screen-check versus the last run

| Page | Parity (f98c430) | After (eefabed) | New |
|---|---|---|---|
| Home | 3 FAIL dead-space (1366 46%, 1920 51%, 2560 59%), 11 WARN | 3 FAIL dead-space (1366 45%, 1920 52%, 2560 61%), 10 WARN | No new FAIL. All 3 are known: the band under the rail (option B) and the right wall. The 390 near-miss WARN cleared (1 to 0) |
| Today | 0 FAIL, 7 WARN | 0 FAIL, 7 WARN | No new FAIL. The 390 near-miss edges went from 4 to 5 (new: 16 vs 20, 82 vs 88, 262 vs 269; one dropped). The likely cause is the six-place bar's narrower columns |

The numbers don't catch major 1. The 1366x650 shot shows Sayo cut to her hair.

**Count: 0 critical · 2 major · 5 minor.**
