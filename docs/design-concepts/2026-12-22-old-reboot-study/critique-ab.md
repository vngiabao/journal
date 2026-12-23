⚠️ DEGRADED: single-context (run by a coordinator's read-only subagent; Assessment A was written from the renders and measurements before the detector and the browser overlay ran, but not in an isolated sub-agent)

# Impeccable critique: proposal A vs proposal B on Home, Today, Journal and Board

Read-only, 2026-12-22, HEAD d75a7a3. No src/ edits.

**What was judged.** The proposal CSS was being edited while this run started (proposal-a.css changed at 18:51, after most of the `ab/` renders). So every number below comes from a frozen copy taken at 18:54:

| File | sha1 |
|---|---|
| leftbar.css | a543d072 |
| proposal-a.css | 16cc7b97 |
| proposal-b.css | 1ff8a20c |
| journal-palette-proposal.css | d5489058 |

A = leftbar.css + proposal-a.css. B = leftbar.css + proposal-b.css. Live = the branch with nothing injected. The journal palette was not injected into the A/B runs, so it is judged in `hallmark-audit-ab.md` and `renders/journal-proposal-*.png`, not here.

**Method.** The proposals were injected onto http://127.0.0.1:5181/?shiro=demo&tour=off&hour=9 with Playwright (channel msedge, `page.addStyleTag`, reduced motion). Pages: `#Home`, `#Today`, `#Journal`, `#Reboot Board`. Sizes: 1366x768, 1920x1000, 2560x1300, plus 1366x650 for the sidebar. Fresh shots of the frozen CSS are in the scratchpad (`shots/A-*.png`, `shots/B-*.png`). The older `ab/` set shows an earlier proposal-a.
- Detector: `impeccable detect --json src/Home.tsx src/Today.tsx src/Journal.tsx src/Board.tsx` returned `[]` (exit 0). The proposals are CSS-only, so the CLI can't scan them.
- Browser overlay: the `detect.js` overlay was injected through `impeccable live-server` on all 4 pages under live, A and B at 1920x1000. The live server was stopped afterwards.

Baseline: `../2026-12-18-shiro-sayo-upgrade/build-check/critique-parity.md`, 30/40.

## Contrast on the scene banners (measured)

**How it was measured.** The text of each target was set to transparent and the page was screenshotted. Then every 4th pixel inside the element's box was sampled, and the text colour was compared against two values: the median backdrop, and the "worst decile" (the darker or lighter 10th percentile, whichever gives less contrast). Text colours: h1 #181830, lede #3a4560 (Today's identity line #181830), dateline #306090, and the crane rail's day letters #181830.

| Page · element | Size | Live median | A median / worst decile | B median / worst decile |
|---|---|---|---|---|
| Home · h1 | 1366 / 1920 / 2560 | 15.4 / 15.2 / 15.4 | 16.1 / 16.1 / 16.1 · worst 15.98 | 15.4 / 15.2 / 15.4 · worst 14.56 |
| Home · lede | all | 8.3-8.5 | 8.88 · worst 8.81 | 8.34-8.48 · worst 7.96 |
| Home · dateline (14px) | all | 5.8-5.9 | 6.10 · worst 6.05 | 5.78-5.88 · worst 5.50 |
| Home · rail day letters (16px) | 1366 / 1920 / 2560 | 15.2 / 15.1 / 15.4 | 13.9 / 13.6 / 13.5 · **worst 6.27 / 6.69 / 8.95** | 13.9 / 14.1 / 14.6 · **worst 7.62 / 6.79 / 5.75** |
| Today · h1 / identity / date | all | 15.9 / 15.9 / 6.0 | 16.1 / 16.1 / 6.1 | 15.95 / 15.97 / 6.04 · worst 5.88 |
| Journal · h1 / lede | all | 15.95 / 8.78 | 16.11 / 8.88 · worst 8.81 | 15.93 / 8.79 · worst 8.55 |
| Board · h1 / lede | all | 15.95 / 8.78 | 16.11 / 8.88 · worst 8.81 | 15.93 / 8.79 · worst 8.55 |

**Worst contrast in either option:** B, Home's crane day letters at 2560x1300, worst decile **5.75:1** (median 14.6). In A, the same letters at 1366x768 have a worst decile of **6.27:1**. Every heading, lede and dateline passes 4.5:1 at every size in both options.
- A passes because the frozen version puts the words on solid paper: the gradient stays opaque to 50% (58% on Today), and the painting sits only in the right half.
- B passes because the strips carry no words at all.

An earlier run on the pre-18:51 proposal-a gave Home's dateline a worst decile of 1.77:1 at 1366x768 (median 4.69). That version had the painting fading behind the date. The current file fixes it.

## Measured layout cost

| Page | Live: first content starts at | A | B |
|---|---|---|---|
| Journal (1366x768) | 164 px | **335 px** (heading 259 tall; the lede wraps) | **304 px** |
| Board (1366x768) | 164 px | **316 px** | **304 px** |
| Journal / Board (1920, 2560) | 164 px | 316 px | 304 px |
| Today (all sizes) | 240 px | 290 px | **372 px** |
| Home | no change in height (912 px at 1366x768) | painting behind the rail | framed window behind the rail |

The left bar (both options), `leftbar.css` line 7: Sayo under the caption moves the menu 118 px lower on every page except Home (Home hides her, line 11).
- At 1366x768 the sidebar is 876 px tall in a 768 px window, so **108 px of the footer falls off-screen** ("Private on this device" is gone; "Saved on this device" sits at y751).
- At 1366x650 it is 703/650. Live is 768/768 and 650/650.
- At 1920x1000 it fits (the footer starts at 741).

## Design health

| # | Heuristic | Live | A | B | Key issue |
|---|---|---|---|---|---|
| 1 | Visibility of system status | 3 | 3 | 3 | No change. The banners carry no status |
| 2 | Match with the real world | 4 | 4 | 4 | Both bring back places: morning window, evening harbour, post office. It's the October philosophy, and it reads as Reboot's world |
| 3 | User control and freedom | 3 | 3 | 3 | No change |
| 4 | Consistency and standards | 3 | 3 | 4 | A uses two systems: a full-bleed painting on Home and right-half card banners elsewhere. B uses one framed-window language: the Home window and the page strips share the border, radius and ink line |
| 5 | Error prevention | 3 | 3 | 3 | No change |
| 6 | Recognition over recall | 3 | 3 | 3 | No change |
| 7 | Flexibility and efficiency | 3 | 2 | 2 | Every daily visit scrolls further. Journal and Board start 140-170 px lower, and B's Today starts 132 px lower. At Bao's real 1366 window (about 650 px tall) the board's first row and the book's top sit near the fold |
| 8 | Aesthetic and minimalist | 3 | 3 | 3 | A: the Journal and Board banners are the best-looking pieces in either set, with crisp painting and words on paper. But on Home the full-bleed morning painting fights the crane rail (W's crane sits on the curtain), and a 28 px paper sliver shows above the painting. B: the Home window is the strongest single move, with cranes hung in front of a framed morning. But the strips on Today, Journal and Board are decoration with no job, and they push the work down. Both put 3 Sayos on Today (sidebar, corner, frog step) |
| 9 | Error recovery | 3 | 3 | 3 | No change |
| 10 | Help and documentation | 2 | 2 | 2 | Tour only |
| | **Total** | **30/40** | **29/40** | **30/40** | Band: Good |

## Design specificity

Both options are authored for this product. The six watercolours are Reboot's own, with no people, and they are matched per page (harbour for the journal, pigeonholes for the board). No other app could lift them. B's "cranes hung in front of a window onto the hour" is the most specific idea in the set: the rail turns from a UI widget into an object in a room. A's right-half banners are a known pattern (title on paper, picture on the right), but the paintings carry it.

**Deterministic scan.** CLI: 0 findings on the four page files. Overlay, 1920x1000: the counts were identical for live, A and B (Home 3, Today 4, Journal 5, Board 3). So the proposals add no detector findings. Every hit is already on the branch:
- `low-contrast #183048 on #183048` on every page. This is the current-page pill, whose white fill is a pseudo-element (`.nav-ink`) the detector can't see, so it's a false positive.
- Today: three `#181830 on #183048` hits (likely hidden or overlaid elements, not visible in the shots).
- Journal: `radial-spotlight-glow` on `.writing-room`, `low-contrast #1878a8 on #183047` (the streak number on the navy room, 2.8:1, a real pre-existing issue), `nested-cards` and `codex-grid-background` (the dot ruling).
- Home: `hero-eyebrow-chip` (the dateline above the greeting, a house pattern) and `repeating-stripes-gradient` (the rope).
- Board: `skipped-heading` (h1 followed by an h3) and `nested-cards`.

## What works

- **B's Home window** fills the empty band that the parity round left with a framed morning, and the cranes read clearly against it because the frame gives them an edge. At 1366x768 the window ends at y285, the greeting sits at 318, and Sayo and the note keep their places.
- **A's Journal and Board banners.** The harbour at dusk over "A little room to reflect" and the pigeonholes beside "Your board" are the closest thing in either set to the October Reboot Bao asked for. The words sit on solid paper at 16:1.
- **Left bar.** The gold icons (#e2c07f on navy, about 7.5:1), the gold "Show me around" and the 20 px reminder bring back the lamp-light note. Hiding the sidebar Sayo on Home (line 11) keeps Home to one Sayo.

## Priority issues

1. **[P1] Both options push the work down on every visit.**
   - **Why:** Journal and Board content starts at 304 px (B) or 316-335 px (A) instead of 164 px. B's Today starts at 372 px instead of 240 px. Ease of daily use is Bao's first rule ("Today ~one screen"), and at a real 1366 window the board's first row is half under the fold.
   - **Fix:** B strips at 72-88 px instead of 120 px, and no strip on Today (its corner already has Sayo and the morning). Or A banners at a 168 px min-height with the h1 and lede on one baseline row.
   - **Suggested command:** /impeccable layout.
2. **[P1] The left bar's Sayo overflows the sidebar on short windows and makes 3 Sayos on Today.**
   - **Why:** `leftbar.css` line 7 adds 104 px plus a 14 px margin. At 1366x768 the sidebar becomes 876/768 and the footer's privacy line leaves the screen. Today then shows the sidebar Sayo, Sayo's corner and the frog-step Sayo. That runs against the file's own "one Sayo per view" note (line 11).
   - **Fix:** Also hide her when `max-height:820px`, and on pages that already show a Sayo (`.app:has(.sayo-corner, .home-page)`). Or swap her for the small chibi head in the caption row so nothing moves.
   - **Suggested command:** /impeccable adapt.
3. **[P2] A's Home painting fights the crane rail.**
   - **Why:** The full-bleed watercolour puts pale-blue cranes on a pale sky and on the curtain (W, T). It also leaves a 28 px paper sliver above the painting's top edge, and the rail's letters drop to a worst decile of 6.3:1. The cranes are the week's record, so they need the cleanest ground on the page.
   - **Fix:** Take B's framed window for Home in either option.
   - **Suggested command:** /impeccable layout.
4. **[P2] A uses two image systems.**
   - **Why:** Home is a full-bleed painting with a fade, while the other pages use carded right-half banners. The app stops reading as one hand.
   - **Fix:** One frame language, as B does.
   - **Suggested command:** /impeccable polish.
5. **[P3] B's strips have no relationship to the heading below them.**
   - **Why:** Each strip sits 20 px above its h1 as a separate band. It reads as a picture above a page, not as a place that opens the page.
   - **Fix:** Let the h1 overlap the strip's bottom edge on a paper tab, or drop to 88 px and tuck the dateline onto it.

## Persona red flags

- **Bao at 1366 in Edge (about 1366x650 real):** opens the Board on B and sees the strip, the title and the counts, with the first row of tiles half cut. On A the banner and counts fill the screen. On Today the sidebar's privacy line is gone in both.
- **Bao opening the app at night:** both options show the morning painting on Home and Today at any hour, because the time-of-day option C isn't built. At hour 20 a sunrise reads wrong.
- **Bao on the phone (390):** not measured in this run. The banner and strip rules have no mobile query, so check B's 120 px strip and A's 240 px banner at 390 before anything ships.

## Minor observations

- A's `max-width:min(620px,48%)` (line 5) wraps the Journal lede at 1366, so the Journal banner is 259 px tall while the others are 240.
- The A/B renders in `ab/` predate the 18:51 edit to proposal-a.css. The Home and Today shots in that folder no longer match the file.
- Moods on the Journal still render as near-identical blues in the A/B shots, because the journal palette isn't injected there.

## Questions to consider

- Is the strip on Today needed at all, when Today already opens on Sayo's corner and the morning?
- Could the Home window be the only painting that follows the hour, so it is the one place that changes and the strips stay still?
- Would B's Home combined with A's Journal and Board banners at 168 px give Bao both of the pieces that work?

Questions skipped: run as a coordinator's subagent; the coordinator relays the pick to Bao.

---

## Re-run at HEAD (2026-12-22, d1345ba)

Method: dual-agent (A: a741ec6735090f0db · B: a52b9558feef9dfc3). Assessment A judged the `final/` shots and `final/measure.json` without seeing detector output. Assessment B ran the CLI detector, the `detect.js` overlay and the contrast and sidebar measurements on http://127.0.0.1:5181/?shiro=demo&tour=off&hour=9 (Playwright, Edge, reduced motion). The coordinator checked `final/b-home-390.png` by eye. Read-only: no src/ edits.

**What was judged:** the committed files at HEAD.

| File | sha1 |
|---|---|
| leftbar.css | 3fa9f6ce |
| proposal-a.css | f7b06eaf |
| proposal-b.css | 4f35280a |
| journal-palette-proposal.css | d5489058 (unchanged since the first run except the 4-line "+ Add in gold" rule) |

**Scope:** the changes in 1a92cb1, 6ec1cff, efa7511 and d1345ba. These are real gold in the left bar, A's words only on paper, B's window lined up with the rail, one Sayo per view, the sidebar Sayo only on tall windows, shorter banners (A 180 px min-height, B 96 px strips), and A on phones using a strip above the words.

### Scores, before and after

| # | Heuristic | Live | A before → now | B before → now | Note |
|---|---|---|---|---|---|
| 4 | Consistency | 3 | 3 → 3 | 4 → 4 | A now has three image systems: a full-bleed Home, half-width cards on desktop, and strips on phones. On tall windows the sidebar menu moves 118 px between pages |
| 7 | Efficiency | 3 | 2 → 2 | 2 → 2 | Journal and Board are 97-113 px closer to the top than before, but still below live. Today did not improve |
| 8 | Aesthetic | 3 | 3 → 3 | 3 → 3 | A: Home's painting still fights the rope at 1920 and 2560. B: the Home window breaks at 390 |
| others | 1, 2, 3, 5, 6, 9, 10 | unchanged (3, 4, 3, 3, 3, 3, 2) | unchanged | unchanged | |
| | **Total** | **30/40** | **29 → 29** | **30 → 30** | Band: Good |

The fixes closed real defects, but each option picked up a new one of similar weight, so neither total moves.

### Earlier issues: closed or not

| Earlier issue | Status | Evidence |
|---|---|---|
| P1 Both options push the work down | **PARTLY** | At 1366, Journal and Board now start at 261 px (A) and 277 px (B). Before it was 304-335; live is 164. At a real 1366x650 window the Board's first row fits (it ends at y580 in A, y596 in B). Today did not improve: A is at 313 px (it was 290, because the 56% max-width now wraps the identity line) and B is at 371 px (it was 372). Live is 240 |
| P1 The left-bar Sayo overflows on short windows and makes 3 Sayos on Today | **CLOSED** | sidebarOverflow is 0 in all 40 rows. At 1366x650 the sidebar is 650/650 in both options on Today and Journal, and the sidebar Sayo is display:none. Today shows 1 Sayo image (`.companion`). The frog step uses frog-sit.webp, not Sayo. Assessment A read it as a Sayo from the shot; Assessment B's DOM check settles it |
| P2 A's Home painting fights the crane rail | **OPEN** | Rail day letters' worst decile is 16.1 / 9.00 / 8.30 at 1366 / 1920 / 2560 (it was 6.27 / 6.69 / 8.95), but single pixels drop to 2.80 and 1.73. The curtain rod runs just under the rope, W's crane sits on the curtain, and at 2560 the painting starts at about y4. The paper sliver above the painting is 57 / 28 / 4 px depending on width |
| P2 A uses two image systems | **OPEN, now three** | Full-bleed Home, card banners on desktop, strips on phones |
| P3 B's strips are unrelated to the heading | **OPEN, smaller** | The strip is 96 px instead of 120. It still floats about 20 px above the h1 as a separate band |

Rail contrast in B: worst decile 14.65 / 14.75 / 15.10 (it was 7.62 / 6.79 / 5.75). Every heading, lede and dateline passes 4.5:1 at the worst decile in both options; B's dateline has the lowest value, 5.47. One caveat: the rail letters compute to #3a4560, not the #181830 used in both runs, so real rail contrast is somewhat lower than these figures. That wasn't measured.

**Detector:** the CLI on `src/Home.tsx`, `src/Today.tsx`, `src/Journal.tsx` and `src/Board.tsx` returned `[]` (exit 0). The overlay at 1920x1000 gives identical counts for live, A and B: Home 3, Today 4, Journal 5, Board 3. These are the same rules as in the first run, including the false positive on the current-page pill. Neither option adds or removes a finding. The live server ran on port 8400 and was stopped, so no overlay tab remains open.

### Open issues at HEAD

1. **[P1] B's Home window breaks on phones** (`final/b-home-390.png`, checked by eye).
   - **Problem:** `left:42px` and `right:calc(var(--sayo-h)*.2 + 42px)` leave a frame about 258 px wide. It is cut off under the rail, the cranes overlap it, and its bottom touches the dateline at about y200. It reads as a glitch.
   - **Fix:** At `max-width:720px`, drop `.home-page::before`, or run it full width under the rail at a set height.
   - **Command:** /impeccable adapt
2. **[P1] Today still opens lower than live in both options.**
   - **Problem:** A starts at 313 px and B at 371 px; live is 240. Today is the page Bao opens every morning ("Today ~one screen"). At 1366x650 in B, the frog step's header sits at about y519, so only the question and 2 options show above the action bar.
   - **Fix:** No banner or strip on Today in either option, since Sayo's corner already opens the page. In A, let the identity line run full width.
   - **Command:** /impeccable layout
3. **[P2] A's Home painting under the rail.**
   - **Problem:** The painting still sits under the rail (see the table above).
   - **Fix:** Use B's framed window in both options. It now holds 14.6+:1 behind the rail at every desktop size.
   - **Command:** /impeccable layout
4. **[P2] The sidebar menu jumps 118 px between pages on tall windows (≥900 px).**
   - **Problem:** At 1920, Home's menu starts at y204 and Journal's at y322, because the sidebar Sayo still adds to the column on pages without their own Sayo. That breaks muscle memory for the main nav.
   - **Fix:** Reserve a fixed-height Sayo slot on every page, or move her below the menu.
   - **Command:** /impeccable polish
5. **[P3] The phone values in measure.json don't match the shots.**
   - **Problem:** It reports A/B Journal at 411/325 and A/B Today at 584/449. But the A-vs-B pixel diff at 390 differs only inside the strip band, and both files set the same padding-top of 112 px.
   - **Fix:** Re-measure the 390 rows before quoting them to Bao.

**Persona notes:**
- **At night:** both options still show the morning painting on Home and Today at every hour.
- **On the phone (390):** in both options, Today's frog options sit below the fold. Live at 390 wasn't measured, so it's unknown whether this is new.
- **Minor:** A's Journal lede still wraps at 1366 ("Private, on / this device."). Moods on the Journal now show distinct colours.

**Verdict:** No P0. Two P1s are open: B's Home at 390, and Today in both options. A third earlier P1, the sidebar Sayo overflow, is closed. B's Home window plus A's Journal and Board banners, with no Today banner, remains the strongest mix.

Questions skipped: run as a coordinator's subagent; the coordinator relays the pick to Bao.
