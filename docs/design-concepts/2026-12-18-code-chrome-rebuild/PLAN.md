# Plan: rebuild Reboot's UI chrome in code (plan only; nothing built until the Brain relays Bao's call)

## Why
- **Bao said** (Dec 18, looking at the live Board): "what the heck is this design? This is text on image, not
  frontend design from code". Rule now in KEEP.md (never-again) and DESIGN.md: **no UI chrome from images; text
  never sits on a picture.** Pictures stay only for real illustration: Sayo, the cranes as art, Bond, the scenes.
- **Bao said** (Home comps): "I like first one more, but the color of the left bar and main should be a bit closer to
  the old reboot". He picked the morning comp (KEEP K18). This colour change folds into the same rebuild.
- **Open, not Claude's call:** whether the live site rolls back to Worker `7efc8cd4-621c-4c73-a3af-4f9601035f7c`
  while this is rebuilt. The Brain's pick is to roll back. That's Bao's decision, then an ops brief for GPT.

## What is image chrome today (inventory, Dec 18, HEAD 4e269f3)
Every `url('/art/...')` in the CSS, sorted into **replace** (chrome) and **keep** (illustration).

| # | Piece | Image(s) | Where | Verdict |
|---|---|---|---|---|
| 1 | Board tags (the 36 cells) | `kit2/cell-white`, `cell-ice`, `cell-pink` | crane.css:196-201 | **Replace** |
| 2 | Row planks (to-dos, promises, gym, SHIRO rows, Home day column) | `kit2/plank.webp` | crane.css:260, 294, 411, 487; home.css:76 | **Replace** |
| 3 | Paper slips (step card, SHIRO note, Home day slip) | `kit/slip.webp` | crane.css:398; home.css:35, 57 | **Replace** |
| 4 | Primary button | `kit/button.webp` | crane.css:46 (the Dec 1 navy fill rule mostly covers it) | **Replace** |
| 5 | Secondary buttons, "Add to today", small frames | `kit/tab-3.webp` | crane.css:59, 322, 379, 416 | **Replace** |
| 6 | Current nav item | `kit/tab-1.webp` | crane.css:36 | **Replace** |
| 7 | Check rings (open, kept) | `kit/ring-empty`, `ring-kept` | crane.css:91, 269, 298 | **Replace** |
| 8 | Sayo's speech bubble | `kit/bubble.webp` | crane.css:101 | **Replace** |
| 9 | Paper grain under all text (page and sidebar) | `kit/ground-paper.webp` | crane.css:11, 21, 236 | **Replace** (flat colour) |
| 10 | Journal cover background | `kit/book-cover.webp` | crane.css:119 | **Replace** |
| 11 | Home rail bar and empty hooks | `kit/rail.webp`, `kit/hook-empty.webp` | home.css:16, 17, 26, 37, 58 | **Replace** (SVG) |
| 12 | Bond strip rail (empty and today states) | `kit2/rail-empty`, `rail-half` | crane.css:171, 179 | **Replace** (SVG) |
| 13 | Old night pictures behind text | `sidebar-night.webp`, `scene-night.webp` | styles.css:733, 750 | **Replace** (remove; already overridden) |
| 14 | Home wall picture behind the greeting | `kit/home-ground.webp` | home.css:8, 12; crane.css:84, 115 | **Decision 1** below |
| 15 | Cranes on the rails (kept days) | `kit/crane-hang-1..3`, `kit2/rail-crane-1..6` | home.css:19-21; crane.css:175-178 | **Keep** as art (no text on them) |
| 16 | The board's crane stamp | `kit/tile-crane.webp` | crane.css:110 | **Keep** as art (a picture of a crane, not a box) |
| 17 | Today's half-folded crane on the rail | `kit/tile-half.webp` | home.css:26 | **Keep** as art |
| - | Sayo, Bond, the frog art, the step art | `<img>` in TSX | Art.tsx, Home.tsx, Ritual.tsx, Bond | **Keep** (illustration) |

## The code replacements (crane-wall palette, tokens only)
One small set of drawn-in-code pieces, defined once in a new `src/crane/chrome.css`, replacing every picture above.
Ink lines are `--ink-pen` at 1.5px, the same line weight as the contest's line art. No gradients-as-decoration,
no glow, no drop shadows beyond the existing `--shadow-1/2`.

| Piece | Code | Notes |
|---|---|---|
| **Tag** (board cell) | `--sheet` fill, 1.5px `--ink-line` border, 10px radius; the hook is a 14x22 inline SVG (stroke only) centred on the top edge; ring 1/2 states as `--sky` and a pale pink fill (a new `--blush` token, taken from the cell-pink art) | Text sits on flat fill. Done state keeps the crane stamp (art) in the corner, never under text |
| **Plank** (row) | `--sheet` fill, 1.5px `--ink-line` border, 8px radius, a 4px `--sky-2` left inset strip drawn as an inner box-shadow (not a coloured border, per the craft floor) | Same in Today, gym, SHIRO rows, Home day column. Narrow lists keep the same shape (no squeezed ends) |
| **Slip** (card, note) | `--sheet` fill, 1.5px `--ink-pen` border, 14px radius; a folded corner from a CSS `clip-path` plus one `::after` triangle in `--paper-deep`; the clip that holds it is the existing hook SVG | Night step card keeps the navy panel as a flat fill |
| **Buttons** | Primary: flat `--blue` fill, the octagon `clip-path` (kept from Dec 1), `--cover-text`; secondary: transparent, 1.5px `--ink-pen` border, same octagon | Hover/active/focus/disabled states from the existing rules |
| **Nav current** | `--sheet` fill octagon on the navy bar, `--blue` text | Same shape language as the buttons |
| **Check ring** | 26px circle, 2px `--ink-line` border; kept = `--green` fill and a stroke check SVG | The crane mark for a kept promise stays art, beside the row, not under text |
| **Speech bubble** | `--sheet` fill, 1.5px border, 14px radius, a CSS triangle tail | |
| **Rail and hooks** | One inline SVG: a 2px rod with end caps, hooks as 1.5px J strokes; kept days hang the crane art on the hook | Home rail and the Bond strip rail share it |
| **Journal cover** | Flat `--blue` cover with a 1.5px inset `--cover-text` rule | |
| **Page and sidebar ground** | Flat colours, no grain. Sidebar: the old Reboot gradient `#172c49 → #13243d`. Main: `#f0f4f8` (halfway between now `#f4f7fa` and the old `#edf1f7`) | Bao's colour ruling (K18); previewed in `colour-preview/` |

Files: new `src/crane/chrome.css` (the pieces); the rules in `src/crane/crane.css` and `src/home.css` that set
`border-image` or chrome `background` images are deleted, not overridden (fewer `!important`). `src/tokens.css`
gets the two colour changes. The `public/art/kit*` files for replaced chrome stay on disk until Bao approves the
rebuild, then move to `art-src/archive/` with a note (not deleted).

## Decisions for the Brain (my pick first)
1. **The Home wall picture** (`home-ground.webp`), which the greeting sits on. (a) Replace it with code: a flat wall
   in the main colour, with the window light as a soft CSS shape and no text over any picture. The cranes, Sayo and
   Bond stay as art. (b) Keep the picture as a scene, with the door (greeting, button, notes) on a solid code panel.
   **Pick: (a).** Under (b), text still sits near a picture, and Bao's words are "text never sits on a picture".
2. **Line character:** (a) clean 1.5px ink lines (pick), or (b) a slightly hand-drawn wobble through an SVG filter.
   (b) risks looking like a costume, so I pick (a) and keep the hand feel in the art (Sayo, cranes).
3. **Rollback of the live site while this is rebuilt:** Bao's call (the Brain picks roll back).

## Build order once Bao says go (one owner, one pass, then the gates)
1. `chrome.css` pieces with an 8-state demo page (default, hover, focus, active, disabled, loading, error, success).
2. Swap Board tags, then Today (planks, step card, rings, buttons), then Home (rail, slips, wall), then the sidebar
   and nav, then Journal's cover and Sayo's bubble.
3. Colours in `tokens.css`.
4. **Done-test, measured:**
   - `grep "url('/art/kit"` in the CSS returns only the keep rows (15-17);
   - a script finds no text element whose box sits on a background image;
   - Today stays at seven type sizes.
5. **Gates** (impeccable leads):
   - `shape`, build, `critique`, `polish`;
   - `hallmark audit`;
   - screen-check;
   - bao-design-review and skills-steward;
   - real Edge windows at 1366x768, 1920x1000, 2560x1300, 390x844 and a zoomed-out window.
6. Before/after sheet (old Reboot, live now, rebuilt) at 1920 for Bao. Nothing deploys without his yes.
