# Polish log: what happened to each item from critique round 2 (critique-build-r2.md, 18 items)

Commits: 3acabfa, 2daaf39, 5ad9d44, c6e24b0, and this pass.

| # | Item | Done? | How / why |
|---|---|---|---|
| 1 | Future-day rail letters fail contrast (~3:1) | applied | The pale crane moved to `.hr-hook.is-ahead::after` and only it fades (.6). The hook and letter stay at opacity 1. Measured letter colour: ink-soft rgb(58,69,96) |
| 2 | Daypart mismatch at 17:00 | applied | The greeting says evening from 17 on Home and Today (2daaf39). Today's painting is evening from 17 and night from 21 (3acabfa), so it matches the ritual's EVENING_HOUR |
| 3 | Night Home grey wash, lede 4.27:1 | applied | Night words are in full ink (2daaf39). The night painting has a long top fade (6fb283e) |
| 4 | Sidebar Sayo moved the nav | applied | She now sits in `.sidebar-bottom::before` in the foot gap, so the nav doesn't move. She shows from 850px tall |
| 5 | Phone frog input below the fold | applied | The Today strip is 56px, so the first step is on the first screen (Today-390) |
| 6 | Focus ring in the book ~2.2:1 | applied | The ring is gold ink `--j-gold-ink` (3acabfa) |
| 7 | Raw 18px radius | applied | Changed to `var(--r-sheet)` (16px, the scale's sheet radius) |
| 9 | Raw `#f4f7fa00` fade stops | applied | Changed to `color-mix(in srgb,var(--paper) 0%,transparent)` |
| 10 | Progress uses scene-journey | kept | Journey is Progress's own painting. Only Settings, a tool page, shares nothing and stays plain |
| 11 | Wide Home dead band | applied | A full-width painted band under the cranes by day (6fb283e, 5ad9d44, c6e24b0). screen-check still reports "top-middle dead space" because it counts elements, and that block is painted now |
| 12 | Journal and evening Today both use scene-evening | kept | There are only 6 October paintings. A new evening painting for Today would be a separate Dreamina job |
| 13 | Today wide banner shows the window and curtain | partly | Set to `right 22%` at 1700px+. A painting composed for the wide banner would be a separate Dreamina job |
| 14 | Orphans ("on / this device.", "and / at 40.") and the Board's double intro | skipped | This copy is outside this build (no copy changed here). It's a follow-up |
| 15 | "Write it" vs "Write it first" | needs Bao | It's a copy and wording ruling |
| 16 | Horizon "CAREER" in letter-spaced capitals | needs Bao | It's an existing Horizon style. Bao rules on it |
| 17 | 14 `!important` | kept | They override crane.css's own `!important` rules. To be folded into crane.css when it's next cleaned |
| 18 | Duplicate `-webkit-mask` / `mask` pairs | kept | Both are needed: Edge/Chrome read `-webkit-mask-composite`, and the standard property covers the rest |
| 8 | Token drift (alpha foil and similar) | partly | The moods, lamp gold and moon ink are lifted into tokens. The alpha foil values stay local to `.book` |
