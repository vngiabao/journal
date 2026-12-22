# Feature parity: old Reboot (cbf168c) vs the branch

Bao, Dec 18: "do you have all the features of the old reboot? Like the planning and quote of the day? and the color of
the background is less blue thatn the old reboot, while the left bar is not well design and the same beautiful blue
like before. how did the old one fill the space? study. the new figma only add elements, not scrapping all the features
away".

**Method.** Old main (cbf168c, the version live before Dec 18) ran from a separate worktree on port 5182, beside the
branch on 5181. Both got the same sample data and the same fixed clock (9:00, 14:00 and 20:00) and were shot at 1366,
1920 and 2560 wide. On every page, a script listed what is actually rendered and visible: headings, blocks, buttons,
pictures, background art and sidebar text (`parity/inventory.json`). The tables below come from that diff and from the
old source, not from whether files exist. Shots: `parity/old-*`, `parity/branch-*` (before the fixes), `parity/fix-*`
(after).

## The table

| Screen | Feature or content in the old Reboot | Branch before the fix | Now |
|---|---|---|---|
| Front page | Opened on **Today**: greeting, identity line + Rewrite, Bond's trail strip, the morning or evening **planning ritual** (frog, then the next three; evening check-in) | Opens on **Home** (new, added); the planning ritual is one tap away ("Plan my morning") and Home previews the suggested frog and the next three | **Moved, kept**: the ritual is unchanged on Today; Home is added in front of it, with the day preview and the button |
| Today | Sayo's **corner bubble** ("Good morning! 3 promises are waiting for you today.") beside the greeting, during the ritual too | **Missing** while the step card showed (hidden by a review rule, "one Sayo per view") | **Restored** |
| Today | **Quote of the day** ("Today's line", editable, in the list view after the ritual or Skip) | Kept (list view) | **Kept**, and **added on Home** too (the same editable line) |
| Today | Bond's trail strip, identity statement + Rewrite, ritual card (frog, top three, every-day ticks, evening check-in), "Skip the plan and show my list", list view (to-dos, promises, quote, training) | Kept. The escape link moved into the card's action row ("Skip the plan, show my list") | **Kept / moved** |
| Today | - | SHIRO suggests (added) | Added |
| All pages | The **washi paper grain** (`kit/ground-paper.webp`) over paper **#f4f7fa** | **Missing**: the grain was deleted with the rejected chrome images (it is a backdrop, not chrome), and the paper moved to #f0f4f8 | **Restored**: grain back, paper #f4f7fa, on Home's wall too |
| Sidebar | Navy **#14283c** with the same washi grain multiplied in; light words; the current place lit | Flat gradient #172c49 to #13243d, no grain | **Restored** to the old look (grain over #14283c); the nav and the lit tab stay code |
| Sidebar | Brand, caption, Today / Journal / Horizon / Progress / Reboot Board, Settings, "Progress isn't linear. Keep showing up.", Saved on this device, Show me around, Private on this device | Kept; Home added; "Reboot Board" reads "Board" | **Kept** |
| Journal | Every heading, entry block and button; the book cover | Kept; the cover is CSS now (Bao's rule: anything with text is code) | **Kept** (grain restored) |
| Horizon | Every heading, mind map and button | Kept | **Kept** |
| Progress | Every heading, chart and button | Kept | **Kept** |
| Board | The 36 tags, dates, filters, search, the table | Kept; search and filters sit behind "Find or filter" | **Moved** (one tap) |
| Board | The **REBOOT letters** across the card | Removed | **Stays removed**: Bao's never-again, Nov 28: "the word reboot has nothing to do with the board" |
| Settings | Every section; "Tour: Reboot Board" | Kept; the tour reads "Tour: Board" | **Kept** |
| Chrome pictures | Rails, rings, planks, slips, cells, tabs as pictures | Rebuilt in CSS (Bao, Dec 18: "for the ones with text or interactive on it, it supposed to be done with code") | Code, same jobs |

Nothing else was missing: on Journal, Horizon, Progress and Settings, every rendered heading, block and button matches.

## How the old one filled the space (1366, 1920, 2560)

- **Front page = Today.** At 1920x1000 the old page was full from top to bottom with no blank band. Header: the date,
  a 54px greeting and the identity line on the left, Sayo's bubble and Sayo top-right (Sayo about 150px tall). Then a
  full-width trail strip (64px), a full-width ritual card (about 470px), the escape link and the footer. Dense,
  one column, the card stretching edge to edge. At 2560 the same column filled to 2472px; at 1366 it scrolled a
  little (about 230px).
- **Background.** Paper #f4f7fa with the 256px washi grain tiled over it. The grain gives the cool, slightly blue cloth
  Bao remembers; flat #f0f4f8 without it reads greyer. Cards sat on the grain as solid sheets (#fbfaf7).
- **Sidebar.** Navy #14283c with the same grain multiplied in, so the blue has cloth in it, not a flat gradient.
- **Density.** About 6 blocks on the first screen (header, bubble, trail, card, escape, footer). The branch's Home has
  rail, greeting, button, note, day column and Sayo, and now the quote fills the empty slot under "Then".

## What changed in the code (commit after this file)
- `public/art/kit/ground-paper.webp` restored from cbf168c; `--ground` is the grain again; `--paper` #f4f7fa.
- `.sidebar` is the old grain over `--blue-deeper` (#14283c), multiplied.
- `.has-ritual .sayo-corner{display:none}` removed: Sayo's bubble shows beside the step card again.
- Home renders `MorningQuote` (Today's line) in the grid slot that was empty.

## Correction, Dec 22: the sidebar
Bao: "but this bar is not fixed?" This audit compared against cbf168c, which was already after the Dec 1 crane redesign.
The Reboot Bao means is the one before Dec 1 (788f5a7). Its sidebar had the watercolour night art
(`public/art/sidebar-night.webp`: stars, paper cranes, hills, a lit village) under a navy veil, which filled the space
below the menu. cbf168c had already swapped that for flat navy. Fixed on the branch: the art is back behind the
code-built menu. Before and after: `docs/design-concepts/2026-12-22-sidebar/index.html`.
