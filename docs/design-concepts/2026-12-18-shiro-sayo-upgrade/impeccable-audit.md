# impeccable audit: port-comp.html (round 2), Dec 18

Target: `docs/design-concepts/2026-12-18-shiro-sayo-upgrade/port-comp.html`, served on the test origin `http://127.0.0.1:5181` (home and today, morning and night, with `&still` and without). Fresh built-in-browser tab, closed after. Detector run: `impeccable.cmd detect --json` on that file only.

## Audit health score

| # | Dimension | Score | Key finding |
|---|-----------|-------|-------------|
| 1 | Accessibility | 3 | "From SHIRO" label is 4.42:1 in the morning (14px bold, needs 4.5) |
| 2 | Performance | 4 | Lean: webp art, frames preloaded with a 700ms cap, transform/opacity only; no `font-display` on the two @font-face rules |
| 3 | Theming | 3 | Token set with a working night swap; a few literal colours (`#dfe5ec`) outside tokens |
| 4 | Responsive design | 4 | No overflow at 1366x650, 1920x1000, 2560x1300; sidebar fits at 650; every target is at least 44px. Phone is fallback only (not scored down) |
| 5 | Implementation integrity | 3 | `[hidden]` frog row shows in the morning because `.plank{display:flex}` overrides it |
| **Total** | | **17/20** | **Good** (was 16/20) |

## Previous findings: status

| Previous finding | Status | Evidence |
|---|---|---|
| P1 night contrast | **Fixed** | Night tokens (`--sea #0f5578`, `--sea-text #1c3f66`, `--ink-soft #2c3650`) measured against the dimmed paper (avg 197,204,211; darkest 187,194,202): lowest is "Day 7" 20px bold at 4.51-5.00:1 (large text, needs 3:1); all body text 6.6:1 or more |
| P2 hover 4.49:1 | **Fixed** | `--sea-hover #126890` with cover text: 5.66:1 |
| Arrival could blank | **Fixed** | 700ms timeout races the frame decode; a key or tap jumps to the end (checked: all five items at opacity 1, Sayo back on `v5-hello`, session flag set). The timeline needs animation frames to advance: a background tab holds the text at 0 until it is shown, then it plays |
| Sidebar 7px over at 650 | **Fixed** | 1366x650: nav scrollHeight 650 = clientHeight, bottom block ends at 628 |
| Frog bubble overflow | **Fixed (removed)** | The frog column no longer has a bubble. Its CSS (`.frog-col .bubble`) and `.corner` are now dead code |
| Duplicate button names | **Fixed** | Rings are "Kept: <task>", suggestions "Add to today: <task>"; all 10 button names unique |

## Detector

1 warning, 9 advisories. All known false positives: `cramped-padding` on `.ritual` (border-image inset) and `design-system-color` advisories (comp tokens). The earlier `low-contrast` hits on nav, brand and caption no longer fire.

## Findings by severity

No P0. No P1.

- **[P2] Morning frog row shows before a frog is picked.** Location: `.plank{display:flex}` (line 96) beats the `hidden` attribute on `[data-frogrow]` (line 168). Category: integrity. Impact: the page asks "What's your frog today?" while the list already shows "Eat the frog: Finish the cover letter draft", which also repeats SHIRO's "Draft the cover letter". Fix: add `[hidden]{display:none!important}` or `.plank[hidden]{display:none}`. Command: `/impeccable harden`.
- **[P2] "From SHIRO" contrast 4.42:1 in the morning.** Location: `.slip .from` uses `--sea #1878a8` on the slip paper (245,243,241). WCAG 1.4.3. Fix: use `--sea-text` (5.93:1). Night already passes (7.32:1). Command: `/impeccable colorize`.
- **[P3] Fonts load with no `font-display`.** Lines 12-13. The default blocks text up to 3s on a slow load. Add `font-display:swap`. Command: `/impeccable optimize`.
- **[P3] Dead CSS and placeholder links.** `.frog-col .bubble`, `.corner`, `.plank .src` have no markup; Journal, Horizon, Progress, Board and Settings go to `#`. Fine for a comp; clear before the port. Command: `/impeccable distill`.
- **[P3] Plank grain under link text.** "Add to today" (`--sea-text`) is 5.2:1 on the plank's average but 3.78:1 on its darkest grain pixel. Watch it if the plank art darkens.
- **[P3] Phone fallback has no navigation.** Under 900px the nav is hidden with nothing in its place. Out of scope for this desktop gate.

## Positive findings

- Real landmarks (`nav`, `main`), one h1 per view, h2s in order, labelled input, `role=img` rails with plain-language labels, decorative art `alt=""` or `aria-hidden`.
- Focus rings on every control; the primary keeps an inset ring that survives its octagon clip.
- Reduced motion has its own path (opacity only, no walk) instead of a global kill.
- The night palette is one token swap on `body.night`.

## Recommended actions

1. **[P2] `/impeccable harden`**: honour `[hidden]` on planks so the morning list starts without the frog row.
2. **[P2] `/impeccable colorize`**: switch `.slip .from` to `--sea-text`.
3. **[P3] `/impeccable optimize`**: `font-display:swap` on both faces.
4. **[P3] `/impeccable distill`**: drop the dead bubble, corner and src rules.
5. `/impeccable polish` last.

Not verified: real-time arrival playback in a visible window (the pane was hidden, so frames only advanced on screenshots; the skip path and end state were checked); Edge itself.
