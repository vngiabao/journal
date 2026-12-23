# Hallmark audit: src/crane/painted.css (option A, built)

Date: 2026-12-22. Verb: `hallmark audit src/crane/painted.css`, read-only, following `references/verbs/audit.md`. Frozen at commit 846cca0. DESIGN.md is present, so the file was graded against its system (paper #f4f7fa, ink #181830, blue #183048, Zen Maru Gothic).

**Evidence:** build/*.png at 1366x650, 1920x880, 2560x1180 and 390x844 (Edge, Playwright), Home also at hour 22; build/sc-*.txt (screen-check).

**Structural check.** There is no AI-template structure. This is a scoped overlay on an existing app with its own IA. No macrostructure stamp, so there's no stamp mismatch.

**The mockup audit's majors, re-checked on the build:**
- **Band pushes work down:** banners are 180px min. Today's first action sits at 290px at 1366, which Bao accepted with A.
- **Painting under the crane rail:** the new 21:9 paintings keep calm sky behind the rail letters. Day letters get a paper halo; night letters are light.
- **Sidebar Sayo overflow:** gated to tall windows and pages with no Sayo. The sidebar overflow measure is false at all four sizes.

## Critical

None.

## Major

1. **Mid-render token improvisation.** painted.css has 49 raw hex values. Lamp-gold #e2c07f repeats 5 times (sections 1 and 8), and the five mood hexes are repeated per selector.
   - **Fix:** Lift them into named tokens (`--lamp-gold`, `--mood-great` ... `--mood-difficult`, and the date-strip twins) at the top of the file, then reference them by name.

## Minor

1. **Missing system reference.** The header names KEEP and STUDY but not DESIGN.md.
   - **Fix:** Add the reference, and record the painted pages in DESIGN.md.
2. **14 `!important` declarations.** They are needed to win over crane.css's own `!important` rules, but they make the next override harder.
   - **Fix:** Acceptable as an overlay. Fold into crane.css when that file is next cleaned.
3. **Night Home lift crops the moon.** The -.13 offset keeps the lit village in the band and loses the crescent.
   - **Fix:** Acceptable, since the village carries the moment. A dedicated band-shaped night painting would fix it later.
4. **The phone strip rule is duplicated** for `.page-heading::before` and `.today-top::before`.
   - **Fix:** Share one selector list.

**Count:** 0 critical · 1 major · 4 minor

## Re-run at HEAD (after every fix, the last gate), Dec 23

Verb: `hallmark audit src/crane/painted.css`, at the commit after 8167774, which lifts the foil and gold-ink hexes into the `.book` tokens.

**Structural check.** Unchanged: a scoped overlay with no template structure. The header names the system: "design-system: DESIGN.md (crane wall)".

**Critical:** none.

**Major:** none. The earlier major, mid-render token improvisation, is resolved.
- Lamp gold, moon ink and the 10 mood colours are tokens in `:root`.
- The Journal palette is tokens on `.book` (`--leaf`, `--foil`, `--j-gold-ink` and so on). Repeated values now reference those tokens.
- The radius and the fade stops use tokens (`--r-sheet`, `color-mix` with `--paper`).
- About 25 raw values remain. They are one-off paper tints on single rules (selected mood, input hover, gutter stops) and `var()` fallbacks.

**Minor:**
- 25 `!important`, kept to win over crane.css. Fold them into crane.css at its next cleanup.
- Paired `-webkit-mask` and `mask` declarations, which are needed.
- No italic headers, no new fonts and no motion were added, and nothing is drawn as fake chrome.

**Mobile:** 390x844 renders have no sideways scroll and no text under 14px (build-metrics.json).

**Count:** 0 critical · 0 major · 2 minor

**Correction (skills-steward):** the token swap in 99fc3aa left two invalid values, `var(--foil)4d`, `33` and `8c`. These turned the Journal frame and the quote mark into full ink. Fixed with `color-mix` at the same alpha. The Journal renders now match 8167774 at 1366, 1920 and 390 (max pixel difference 1), and parity is identical. The count stands at 0 critical, 0 major and 2 minor.
