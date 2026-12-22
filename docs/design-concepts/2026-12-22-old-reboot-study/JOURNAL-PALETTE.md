# Journal palette: the Nov 28 book vs the live crane journal

Dec 22, 2026. Bao, looking at the live Journal day page: "and this color design is not good". His standing rule:
"the new figma only add elements, not scrapping all the features away".

Old = commit `788f5a7` (Nov 28, before the Dec 1 crane redesign). Live = branch `redesign-board-journal-pups`.
Both files keep the same line numbers, because the crane redesign swapped values in place and put its overrides in
`src/crane/crane.css`.

## Limits from KEEP.md (binding, approved by Bao)

- **K2:** the navy cloth journal cover stays. The Nov red leather cover (old `styles.css:2060`, `--red-hover #8c2833`)
  does **not** come back.
- **K9:** one face, Zen Maru Gothic. The old Cormorant Garamond, Courier Prime and Caveat do **not** come back.
- Inside those limits, these come back: warm cream on both leaves, gold labels and divider in place of teal, five
  distinct mood colours, and readable labels.
- Code rules: the cover and anything with text stay CSS, never images (Bao, Dec 18). Text contrast is at least 4.5:1,
  and labels are 14px or larger.

## Old vs live, value by value

| Element | Old (788f5a7) | Live (branch) | Where it changed |
|---|---|---|---|
| Cover | oxblood leather `#8c2833` to ink (`styles.css:2060`, wins over the navy at 1953) | navy cloth `--blue #183048` | `crane/crane.css:110-113`, `!important`. **Kept (K2)** |
| Cover stitching | `#c9a15a73` dashed (`styles.css:1320`) | `--cover-stitch #d8eef573` | `crane/crane.css:17,114`. Untouched |
| Leaf | `--page-leaf #fbf7ee` | `#fbfaf7` (blue-white) | `tokens.css:46` |
| Leaf 2 | `--page-leaf-2 #f6f0e2` | `#f2f6f8` (cool blue) | `tokens.css:46` |
| Gutter | `--page-gutter #d8caae` | `#c9d8e2` (blue-grey) | `tokens.css:46` |
| Spine band | `#ece2cd` at 95% (verso), `#ebe1cb` at 4% (recto) | same warm values, still hard-coded | `styles.css:1324-1325`. **This is the muddy band.** A warm cream stripe now sits between a cool leaf and a cool gutter |
| Paper grain | brown-tinted noise (`.45 .38 .25`, alpha .06) | same | `styles.css:1324-1325`. A warm grain over a cool leaf adds to the mud |
| Page rule | `--page-rule #e7dcc6` | `#dfe8ee` | `tokens.css:46`; prompt rows `styles.css:1345` |
| Writing ruling | `#e5d6b8` lines, later gold dots `color-mix(--gold 45%)` | sea-blue dots `#1878a8` at 45% | `styles.css:1404,1930` (follows global `--gold`) |
| Foil (frame, divider lines, page edge) | `--gold #c9a15a` | `--gold #1878a8` (sea blue) | `tokens.css:12`; `.book{--foil}` `styles.css:1319,1953` |
| Page frame border | `#c9a15a4d`, outline `#c9a15a33` | `#1878a84d`, `#1878a833` | `styles.css:1394` |
| Frame corners | gold | `var(--gold)` = sea blue, `!important` | `crane/crane.css:347` |
| Label ink (folio-top, running head, date line, page no.) | `--gold-text #6f5016`, Courier Prime caps | `#306090` (steel blue), Zen Maru 14px | `tokens.css:12`; used at `styles.css:1327,1331,1398,1400` |
| Folio | `--page-folio #655a43` | `#306090` | `tokens.css:46` |
| Divider ornament (✦ and rules) | `#c9a15a` star, gold hairlines | `#1878a8` star, teal hairlines | `styles.css:1335-1337` via `--foil` |
| Epigraph quote mark | `#c9a15a8c` | `#1878a88c` | `styles.css:1402` |
| Selected mood chip | border `#d4c3a0`, fill `#fffdf7` | `#bccdd8`, `#fbfcfd` | `styles.css:1343-1344` |
| Mood: Great | `--metal #e2c07f` | `#1878a8` | `tokens.css:12`, rule `styles.css:1957` |
| Mood: Good | `--green #1f6b57` | `#1a6890` | `tokens.css:20` |
| Mood: Okay | `--gold #c9a15a` | `#1878a8`, **identical to Great** | `tokens.css:12` |
| Mood: Low | `--blue #23467a` | `#183048` | `tokens.css:10` |
| Mood: Difficult | `--violet #5a5490` | `#306090` | `tokens.css:14` |
| Date figure "22" | Cormorant 104px, `--blue-deep #172c49` | Zen Maru 104px, `#183048` | `styles.css:1329`. Fine; kept |
| Headers and labels font | Cormorant Garamond (serif), Courier Prime (mono caps), Caveat | Zen Maru Gothic everywhere | `tokens.css:37`. **Kept (K9)** |

Why the crane palette broke the journal: the Dec 1 retheme renamed tokens in place ("gold = sea blue, green = deep
sea blue, violet = cheek pink", `tokens.css:4-5`). Every journal rule that said "gold" or "green" turned blue at once.
The few hard-coded warm values that were left (the spine band and the paper grain) now clash with the cool leaf.

## Why the old one worked

1. **One temperature.** The leaf, rule, gutter, grain and foil were all warm. The paper read as one material, so the
   eye went to the words.
2. **Gold meant "printed".** Running heads, folio, divider and frame shared one ink (`#6f5016` text, `#c9a15a` foil),
   so the book's furniture sat back and the writing came forward.
3. **The cover made the contrast.** Cream pages inside a dark cover is a strong figure-ground. It works with navy as
   well as it did with oxblood.
4. **Moods were hues, not shades.** Gold, green, blue and violet read at a glance. The live set is five blues, two of
   them the same colour.
5. One honest flaw: the old Great `#e2c07f` and Okay `#c9a15a` were close (ΔE2000 8.3), and Great was 1.6:1 on the
   leaf. The fix below corrects both.

## The fix

File: `docs/design-concepts/2026-12-22-old-reboot-study/journal-palette-proposal.css`. Injected after `styles.css`
and `crane/crane.css`, it changes only the journal. Global `--gold` stays sea blue for the rest of the app.

1. **Journal-local tokens on `.book`:** `--leaf #fbf7ee`, `--leaf-2 #f6f0e2`, `--gutter #d8caae`, `--foil #c9a15a`,
   plus `--j-gold-ink #6f5016`, `--j-folio #655a43`, `--j-rule #e7dcc6` and `--j-star #a8781c`.
2. **Leaves:** the old verso and recto gradients over the same grain, all warm. The phone and focus-writing variants
   are included.
3. **Frame and corners in foil.** The `!important` corner rule from `crane.css:347` is matched.
4. **Labels:** folio-top, running head and date line in `#6f5016`, weight 700 at 14px; the page number too. Section
   labels ("How was today?", "A reminder") stay `--ink-soft #3a4560`.
5. **Divider:** gold hairlines with a `#a8781c` star (3.7:1, up from the old 2.3:1).
6. **Mood colours** on the light leaf, the Today check-in (`.mood-pick`) and the past-page tags. These are the old hues,
   each darkened until it reaches 3:1 as a graphic:

   | Mood | Proposal | On the leaf `#fbf7ee` |
   |---|---|---|
   | Great | `#a8781c` amber gold | 3.66:1 |
   | Good | `#1f6b57` green (old) | 5.95:1 |
   | Okay | `#8c7f68` warm stone | 3.67:1 |
   | Low | `#23467a` blue (old) | 8.81:1 |
   | Difficult | `#7a4f9a` violet | 5.76:1 |

   The closest pair is Low and Difficult at ΔE2000 19.4, and Great and Okay are at 16.0. The old closest pair was 8.3,
   and live has 0.0 (Great = Okay).
7. **On the navy date strip,** lighter twins: Great `#e2c07f`, Good `#7cc4a4`, Okay `#c9bfae`, Low `#8fb2e3`,
   Difficult `#c3a6e6`. Each is 6.2:1 or more on `#183048`, and the closest pair is ΔE 13.4.

### Measured (Edge, injected, 1920×880)

| Text | Colour | Size / weight | Contrast on `#fbf7ee` | On the spine band `#ece2cd` |
|---|---|---|---|---|
| Folio-top, running head, date line | `#6f5016` | 14px / 700 | 6.93:1 | 5.76:1 |
| Folio | `#655a43` | 14px / 500 | 6.34:1 | 5.27:1 |
| "How was today?", "A reminder" | `#3a4560` | 14px / 600 | 8.93:1 | 7.42:1 |
| Writing placeholder | `#7a6f58` | 21px | 4.63:1 | 3.85:1 (text never sits on the band) |
| Divider star (decoration) | `#a8781c` | 14px | 3.66:1 | — |

Live, for comparison: the labels were `#306090` at 6.13:1. They passed on paper, but steel blue at 14px and
weight 500 read as faint. The fix is the hue and the 700 weight, not only the ratio.

No text under 14px in `.book` (checked in the DOM). Font is Zen Maru Gothic throughout (K9). Cover is `rgb(24,48,72)`,
the navy cloth (K2).

Renders: `renders/journal-proposal-1366.png`, `-1920.png`, `-2560.png`, compared with `renders/live-journal.png` and
`renders/nov-journal.png`.

### Left open

- The "+ Add" button on the verso is still a pale sea-blue pill. It is outside this palette pass, but it is now the
  one cool object on a warm page. Proposal: give it a gold-ink outline or a navy fill.
- Moving these values into `tokens.css` (for example `--page-*` back to warm, plus a `--mood-*` set) is cleaner than
  an override file. That is main's call, since main owns `src/`.
