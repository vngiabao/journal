# Critique detector evidence: port-comp.html

## Detector (round 3)

Run 2026-12-18 (Assessment B, isolated from Assessment A).

### CLI scan

Command, from the project root: `impeccable detect --json docs/design-concepts/2026-12-18-shiro-sayo-upgrade/port-comp.html`. Exit 2, **10 findings**: 1 warning and 9 advisories. Round 2 also had 10, but the hover contrast and low-contrast findings are gone from the CLI scan.

| # | Rule | Severity | Location | Verdict |
|---|---|---|---|---|
| 1 | cramped-padding | warning | `<section class="ritual">` (line 157, CSS line 81) | **False positive.** The ritual's 26px/34px border is the slip art itself, drawn with `border-image ... fill`, so it is the paper and not a frame around it. Measured in the browser: the nearest text sits 26px inside the slip's outer edge on all four sides. In the screenshot the inset looks comfortable. |
| 2 | design-system-color | advisory | body background `rgb(244,247,250)` | Advisory: the colour is a token not listed in DESIGN.md. |
| 3 | design-system-color | advisory | h1 text `rgb(24,24,48)` | Advisory. |
| 4 | design-system-color | advisory | `.primary` button `rgb(24,48,72)` (navy) | Advisory. |
| 5 | design-system-color | advisory | aside "From SHIRO" border-top `rgb(0,0,0)` | Detector artefact (an unset or zero-width border reads as black), so not real. |
| 6 | design-system-color | advisory | "From SHIRO" label `rgb(24,120,168)` | Advisory. |
| 7 | design-system-color | advisory | "Who are you becoming?" `rgb(58,69,96)` | Advisory. |
| 8 | design-system-color | advisory | input background `rgb(253,253,251)` | Advisory. |
| 9 | design-system-color | advisory | input border `rgb(214,226,234)` | Advisory. |
| 10 | design-system-color | advisory | line 36: `#dfe5ec` night fallback under the paper texture | Advisory. |

The colour advisories (2-10) are palette drift against DESIGN.md. They are not defects. Each is either kept intentionally by adding it to the DESIGN.md palette, or mapped to an existing token.

### Browser overlay

A new built-in-browser tab opened on 127.0.0.1:5181. The live server ran on 8400. Mutation preflight passed (the title was set to `[Human] ...` and a script tag was appended). `detect.js` was injected after scrolling to the top, with a 3 s wait before reading.

| View | Console findings | Detail | Verdict |
|---|---|---|---|
| `?v=home&still` | 1 | low-contrast 1.1:1, `#183048` on `#14283c`, on `nav a.on` ("Home") | **False positive.** The active tab paints a light paper tab with `border-image: tab-1.webp ... fill`. The detector reads the dark nav behind it. |
| `?v=today&still` | 1 | the same rule on `nav a.on` ("Today") | False positive, same cause. |
| `?v=today&t=night&still` | 1 | the same rule on `nav a.on` | False positive, same cause. |

Each page drew 3 overlay boxes, but the console reported only 1 finding per page. In the today screenshot, the labels sat on the brand, the tagline and the active tab. These are the known round-2 false positives for light text on the dark nav. Note: the clock was 00:xx, so `body.night` was also on without `t=night`.

### Round-2 items re-checked

- **Hover contrast:** fixed. `.primary:hover` now uses `--sea-hover #126890` with `#f7f5f1` text, which measures 5.66:1 (round 2 was 4.49:1).
- **Ritual padding:** still flagged, but it is a false positive (see row 1).
- **Nav, brand and caption low-contrast:** still false positives.

### Real findings

There are no real defects. Only the 9 DESIGN.md palette advisories remain, and they need a decision: document each colour in DESIGN.md or map it to a token.

### Cleanup

- The tab was closed.
- The live server (8400) was stopped.
- `port-comp.html` and the repo's HTML contain no `detect.js` or live tags.
- 127.0.0.1:5174 and journal.gbaonvo.com were not opened.
