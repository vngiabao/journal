# Option A build: feature parity and KEEP diff

Build: commit 846cca0 on top of 36e8de7 (the last commit before this build, which is the version Bao saw). The change is CSS only: `src/crane/painted.css` is new, and `src/main.tsx` has one added import line. No component, route, copy or data changed (`git diff --stat 36e8de7..846cca0 -- src`: 2 files, +129, 0 removed). So no element can have left the DOM. Everything below was checked on the renders in this folder.

## Feature parity (before = 36e8de7, which deploys as live a9c62ee plus the sidebar art)

| Feature or content | Status | Where it is now |
|---|---|---|
| Sidebar nav, the octagon current tab, tagline, reminder quote, "Saved on this device", "Show me around", "Private on this device" | kept | Same nav. Icons and the tour link are lamp-gold. The reminder is 20px |
| Sidebar night painting (520c21f / 6678792) | kept | unchanged |
| Home: week rail with cranes, dateline, greeting, frog line, the day's button, SHIRO's note, "A line to start the day?", big Sayo, idle clip (K20), Bond | kept | The background is now the time-of-day painting. Every element sits where it did |
| Home wide-screen day column (K17), rail grows down (K19) | kept | unchanged markup and layout |
| Today: greeting, "Who are you becoming?", Write it, Sayo's bubble and corner Sayo, Day-one trail, ritual card (frog, write it down, skip) | kept | `.today-top` opens on the morning painting, and the words sit on paper |
| Journal: date strip, book (navy cover K2), masthead, entry no., ornament, quote of the day, mood picker, writing page, + Add | kept | Cream leaves, gold labels, five distinct moods, gold + Add |
| Board: heading, counts, new-beginning card, Board/List/Week, filter, 36 cells (K6) | kept | Heading banner on the board scene. Cells are untouched (code-built) |
| Horizon: heading, maps (K11) | kept | Heading banner on the review scene |
| Phones: bottom tab bar, top bar | kept | Headings get a 96px picture strip above the words |

Missing: none.

## KEEP diff

- **K1 Bond:** no change (`src/Pet.tsx` untouched).
- **K2 crane wall, octagon tab, navy cover:**
  - kept;
  - the gold dot stays dropped, so the octagon owns its pseudo-element;
  - the cover is untouched.
- **K3 deep navy sidebar:** kept. Only the icons are gold.
- **K5 Sayo, not chibi Bao:**
  - the sidebar companion is Sayo (sayo-wave.webp, current art);
  - it shows on 900px+ tall windows, on pages with no Sayo.
- **K6/K8 board:** cells untouched.
- **K9 Zen Maru Gothic:** no new font.
- **K10/K12 ritual and no guilt:** untouched.
- **K16-K20:** untouched (the background layer only).
- **Never-again rows:**
  - no chibi Bao and no light sidebar;
  - no picture-made chrome: paintings are backdrop art only, and text sits on paper;
  - the code-built week rail letters over Home's painting get a paper or moonlight halo, which the row allows ("may sit behind code-built elements as backdrop");
  - no feature removed;
  - Sayo art only from current.
