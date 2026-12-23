# The old Reboot, studied: the left bar, the right side, the Journal's colour

Bao, Dec 22: "didnt i toldyou the left bar design of the old reboot is better? See the philosophy behind that is
better. and think of ways to make the right better. we used to have more decoration/sceneries image/photo or
something, or sayo etc". And on the Journal: "and this color design is not good".

**Method.** All three versions ran side by side in Edge, each with the same sample data and a fixed clock (9:00, Dec 22):
- October Reboot (9a062f5, the first import) on :5183;
- late-November Reboot (788f5a7, the last before the Dec 1 crane redesign) on :5182;
- the branch on :5181.
For every page I listed the pictures and background art actually rendered (renders/, from the inventory script),
then read the old source directly (it's our own code): styles.css, tokens.css and App.tsx at each commit.

## What each version showed, per page (rendered, 1920x1000)
| Page | October | November | Live |
|---|---|---|---|
| Sidebar | night watercolour art, chibi Bao avatar | night watercolour art, chibi Bao avatar | flat navy + grain (art back on the branch since 520c21f) |
| Today | **painted morning scene banner** (open window, town, sky), Bao portrait with a speech bubble, the night scene card | Bond, frog art, chibi step art | Sayo's corner bubble, Bond, frog Sayo |
| Journal | **evening harbour scene banner**, Bao writing | Bond, red leather book | Bond, navy cloth book |
| Progress ("The journey") | **rolling-hills road scene banner** | Bond | Bond |
| Board | **post-office pigeonhole scene banner** | Bond | Bond, crane tag art |
| Review / Horizon | **study-room scene banner** | Bond | Bond |
| Home | (no Home) | (no Home) | crane rail, greeting, Sayo; a large empty band |

The six scene paintings (`public/art/scene-morning|evening|night|journey|board|review.webp`, 1376x768
watercolours, no people) are still in the repo. Nothing uses them now.

## The left bar: why the old one worked
1. **It was a window, not a panel.** The whole bar was a painting of a starry night over hills and a lit village, with
   paper cranes in the sky. The rest of the app is paper in daylight; the bar is the place you come home to at night.
   Flat navy is just a colour, while the painting is a place.
2. **The painting filled the space by itself.** The village and hills sat at the foot, exactly where the menu ends, so
   the gap between Settings and the reminder was never empty: it was the landscape. A plain fill can't do that.
3. **Lamp-gold was the only warm note.** Gold icons, a gold dot on the current page and gold "Show me around" echoed
   the lit windows in the village. The current page was lit like one window.
4. **Someone lived there.** The avatar under the caption gave the bar a person. By K5 that's Sayo now, never the
   chibi Bao.
5. **The reminder closed it like a line in a letter.** "Progress isn't linear. Keep showing up." sat larger (18px
   serif) above the footer.
Same in both: width 248px, menu 16px, footer 14-20px. Bao's "small" was a zoomed screenshot.

**Rebuild (leftbar.css, inside KEEP):**
- the night art behind the menu (520c21f, paper margins cropped in 6678792);
- gold icons, a gold dot on the current page and a gold tour link;
- Sayo full body (sayo-wave) under the caption;
- the reminder at 20px.
The octagon tab stays (K2), and so does Zen Maru (K9).

## The right side: three ways to bring the scenery back
- **A. Every page opens on its place** (the October philosophy). Each page heading becomes its painted scene: Today
  morning, Journal evening harbour, Progress hills road, Board post office, Horizon study. The words sit on paper,
  fading into the picture. Home opens on the morning painting behind the cranes, filling the empty band.
  effects-radar: nothing fits; the painting simply is there.
- **B. One window on Home, slim strips elsewhere.** Home's empty band becomes a framed window onto the hour, with the
  cranes hung in front of it. Other pages get a 120px strip of their place above the title, so the words keep the full
  width. effects-radar: "Clip-path reveal" ("opening a panel to show what's inside") fits the window opening once on
  arrival.
- **C. (not built) Time of day.** A or B, with the painting following the hour: morning, evening, night (all three
  paintings exist).
New paintings in the crane world's own palette would come from GPT or Dreamina later. The mockups use the existing six.

## The Journal's colour
See JOURNAL-PALETTE.md. Cause: the crane retheme recoloured the shared tokens in place, so the old gold became sea blue
and the five moods collapsed into near-identical blues. The fix stays local to the book: warm cream on both leaves,
gold labels and divider, five distinct moods (#a8781c, #1f6b57, #8c7f68, #23467a, #7a4f9a; closest pair ΔE 16), and
labels at 6.93:1. The navy cloth cover stays (K2), and so does Zen Maru (K9).

## Review rounds (QUALITY-LOOP)
There were four rounds, past the usual two. Reason: each round found real defects in the mockups that would have shown Bao wrong things: blue "gold", text on the painting, a misaligned window, two Sayos, sidebar overflow, and a squeezed phone layout. The final state is in final/measure.json, critique-ab.md and hallmark-audit-ab.md. One P1 is left on purpose, because it's Bao's trade-off to judge: the scenes push Today's first step down about 75 to 130px. The sheet says so.
