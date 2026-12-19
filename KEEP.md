# KEEP ledger: Project Reboot

Started Dec 18, 2026, for the SHIRO + Sayo upgrade (Bao, Dec 18: "after the figma design, I lowkey wanna make a
massive update to project reboot too given what shiro has been proceeding and what we design for those figma.
Integrate shiro to that, and make that massive design/visual upgrade with sayo").

Rule (WORKING-STYLE, "Keep ledger", Bao Dec 3): a note changes only what it names. Before anything is shown to Bao,
the new version is diffed against every row here. A missing or changed kept item blocks the showing unless Bao's
words allow it. Rebuilds carry every row across.

Rows are taken from the recorded rulings in DESIGN-APPROVED.md, DESIGN.md ("The crane wall") and
`../Figma Make Challenge/DESIGN-APPROVED.md`. Only quoted words are Bao's.

## Kept
| # | What | Bao's words, date | Where it lives | Still |
|---|---|---|---|---|
| K1 | Bond chases the cursor (Pocket Bond: walks after the cursor, sprints to clicks, covers eyes while you write, jumps on a kept promise, sleeps when idle) | "no hard rules, except bond chasing cursor" (Dec 1) | `src/Pet.tsx`, `src/bond/`, `public/art/dog` | before-after-1366.jpg |
| K2 | The crane wall world in Sayo's colours (octagon frames, paper rings, painted planks, hooked paper tags, the week rail with 7 rings, the paper bubble, the navy cloth journal cover) | "Yes, Sayo's colours"; "crane>dojo>patchwork" (Nov 28) | `src/crane/crane.css`, `public/art/kit`, `kit2` | `../Figma Make Challenge/docs/redesign/decision-board-r4.png` |
| K3 | Deep navy sidebar with washi grain | "for this i like the darker blue better. dont have to be the original, but this is too bright" (Dec 1) | `--blue-deeper`, `public/art/sidebar-night.webp` | before-after-1920.jpg |
| K4 | The keep-a-promise motion (sakuga burst: squash, six ink lines, paper flecks, under 500ms) | "Yes approve" (Nov 28, after watching keep-a-promise.webm) | `src/crane/sakuga-keep.ts` | `../Figma Make Challenge/docs/redesign/motion/keep-a-promise.webm` |
| K5 | Sayo replaces the chibi Bao everywhere; frog is frog-costume Sayo | "i dont wanna have my ai image on it. can you recombine the theme with sayo on it instead" (Nov 26); "can add sayo to reboot too" (Dec 1) | `src/Art.tsx`, `public/art/sayo`, `public/art/frog` | before-after-1366.jpg |
| K6 | The board is a big part; every feature stays (36 tiles: white, ice middle ring, pink centre) | "the board is a big part" (Nov 26); "do all massive fix you need" (Dec 1) | `src/Board.tsx` | screen-check/sheet.png |
| K7 | Eat That Frog is named, so people know the book | "you gotta state the eat that frog, bc it might be confusing for people not knowing the book" (Nov 26) | `src/Frog.tsx` | - |
| K8 | A tracker for every goal on the board, no in-motion lock-in | "in reboot, you have tracker for all"; "i dont like the in motion lock in" (Nov 28) | `src/Board.tsx` | - |
| K9 | Zen Maru Gothic, one face, self-hosted | Nov 28 crane wall pick ("Type: Zen Maru Gothic") | `src/tokens.css` | - |
| K10 | Today is a short guided ritual (morning: frog, today's three, go; evening: tick, mood + one line, tomorrow's frog; Sunday plan) and Bond is the reward for showing up | picked "Ritual + Bond" after "not motivate me to come back ... Think about a way so that I wont drop this" (Oct 30) | `src/ritual/`, `src/Today.tsx`, `src/bond/` | - |
| K11 | Horizon is only the mind maps: one hand-drawn Buzan map per time horizon, "Me" centred | picked "Horizon = just the mind maps" (Oct 30); "me should be the middle of a topic ... 5 - 10 - 15 etc should be different graph" (Oct 24) | `src/horizon/` | - |
| K12 | Missed days never shame ("Bond missed you"); no guilt meters | Oct 30 ritual ruling (Reboot memory feedback-ritual-bond) | `src/bond/` | - |
| K13 | The Figma Make contest's "Reboot with Sayo" art is the style anchor for Reboot's look and Sayo (strong influence, not a copy; K2/K3 stay) | "note that the art of the reboot should follow a bit to what we designed for the figma make challenge" (Dec 18, relayed by SHIRO main) | `../Figma Make Challenge/` (kit art, `docs/redesign/decision-board-r4.png`, live https://rhythm-dodge-60804730.figma.site) | `public/art/kit/home-scene.webp` |
| K14 | Best of both: the OG Reboot's good parts stay, renovated with the contest's art; never a strip-and-replace | "I want the best of both world and renovate from there, not just stripping all the good stuff of project reboot and replace with this ... there are so many good things from the og ver. Ensure to have the best possible" (Dec 18) | whole app | - |
| K15 | **The Reboot Sayo icon (picked):** a paper crane with a zigzag crease on her head while she peeks up from below, ahoge as the rising zigzag arrow, navy tile. The peek is fine (she peeks from below with the crane; not a floating head) | "first and second is cute"; then "2nd so cute" (Dec 18) | docs/design-concepts/2026-12-18-shiro-sayo-upgrade/icon/ | option-2-crane-peek-gemini-preview.png |
| K16 | **Bao's four picks (approved):** Home's wall on big screens carries the day (frog first, then the next three) as a second slip beside SHIRO's note; Today's list rows are the same painted plank as SHIRO's rows; Today reads on seven type sizes (14, 16, 18, 20, 26, 34, 44); the Board at 1366 stays 3 across so row.square numbers read in order | "Approve/ask brain" (Dec 18, relayed by the Brain chat: the four picks from the hand-over) | src/Home.tsx, src/home.css, src/crane/crane.css | - |
| K17 | **Home on big screens, option B (picked):** from 1900 px wide the day (frog, then the next three) is a second column beside the greeting, level with the date line; the rail stays the one week view. Option A (the day slip beside SHIRO's note) archived | "B + polish pass" (Dec 18, relayed by the Brain chat) | src/Home.tsx, src/home.css; docs/design-concepts/2026-12-18-shiro-sayo-upgrade/home-fill/ | filled-1920x1000.png |
| K18 | **Home, the morning comp (picked), with the sidebar and main background a bit closer to the old Reboot.** Everything else he liked stays: the cranes, Sayo, SHIRO's note, the layout. The sidebar stays deep navy (Dec 1). The Today-strip fill for wide windows stays a separate, labelled option | "I like first one more, but the color of the left bar and main should be a bit closer to the old reboot" (Dec 18, relayed by the Brain chat) | src/tokens.css, src/crane/crane.css (sidebar), src/home.css | - |
| K19 | **Bao's sheet picks:** Home option B, the rail grows down (bigger cranes on longer hooks fill the wall, less blank space); Sayo smaller on Home. Today option B: the step card stays narrow with SHIRO's suggestions in a column beside it on wide windows. Bond resting beside the day's button until the cursor moves (MAIN's pick) stands, no objection | "in both home sayo too big. B stretch element better and less blank space. today also B" (Dec 18, relayed by MAIN) | src/home.css, src/crane/crane.css; docs/design-concepts/2026-12-18-code-chrome-rebuild/for-bao/ | home-b-rail-down.png, today-b-beside.png |
| K20 | **Sayo's idle breath on Home: Dreamina clip A** (Seedance 2.5, 4 s, one breath and one blink, from the approved hello still). Bao accepted its slight blue drift in the hair's teal and the eyes. It plays over the drawn still on wide screens with motion allowed; reduced motion, phones and browsers without VP9 alpha keep the drawn still | "Ship A" (Dec 18, relayed by MAIN) | public/art/sayo/motion/idle.webm, src/Home.tsx (IdleClip), src/home.css | docs/design-concepts/2026-12-18-sayo-motion/compare.html |

## Never again
| What | Bao's words, date |
|---|---|
| An AI image of Bao (the chibi Bao) | "i dont wanna have my ai image on it" (Nov 26) |
| The bingo line drawn through the board (the count stays) | "Remove it" (Nov 30, contest chat, asked what the blue bingo line through the cranes is; the bingo count and Sayo's cheer stayed) |
| A light, bright sidebar | "this is too bright" (Dec 1) |
| An in-motion lock-in on the board | "i dont like the in motion lock in" (Nov 28) |
| The word "reboot" used as the board's name or theme | "the word reboot has nothing to do with the board" (Nov 28) |
| A radial life wheel (rings, spokes, web) | "omg it looks so creepy" (Oct 23) |
| A fresh GPT world brainstorm or new world renders when the contest design already exists | "why would you need gpt again when we already design figma make? did you consult with main chat and bao brain" (Dec 18) |
| Sayo as a floating head only (icons, marks, anywhere): show her body, cropped is fine, in her chibi ratio | "dont do just the head. that looks creepy. add her body in even cropped is find. keep that ratio" and "having head only is kinda creepy in 1" (Dec 18) |
| Icon option: a crane hanging from a rail with her blue rose, no face | not picked (Dec 18: he liked only 1 and 2) |
| Guilt meters ("Getting started x/y", "where to next" checklists) | Oct 30 ritual ruling |
| Old Sayo art from anywhere but `Shiro/assets/sayo/current/` | "note that the figma accidentally bring up the old sayo" (Nov 26) |
| **UI chrome made from images**: stretched pictures used as cards, planks, slips, buttons, tabs, rings or the rail, with text placed on top (the Board cells `kit2/cell-*.webp`, `plank.webp`, `slip.webp`, `button.webp`, `tab-*.webp`, `ring-*.webp`, the rail images). Rule: no UI chrome from images; text never sits on a picture. Pictures stay only for real illustration (Sayo, the cranes as art, the dog, the scenes) | "what the heck is this design? This is text on image, not frontend design from code" (Dec 18, looking at the live Board) |
| **Code, not pictures, for anything with text or interaction**: every element that carries text or that you can click, tap or focus (Board cells, planks, slips, buttons, tabs, check rings, rail days, bubbles, cards) is built in code (CSS/SVG, crane-wall palette). Pictures stay only for pure art with no text and no interaction (Sayo, the dog, scenes, decorative cranes) and may sit behind code-built elements as backdrop. The rejected chrome images are deleted, with no archive copy | "for the ones with text or interactive on it, it supposed to be done with code" (Dec 18) |
| **A redesign that removes old features**: every new design (the Figma crane world, any later one) adds elements on top of the old Reboot and never drops a feature, block or piece of content the old one showed (the planning ritual, the quote of the day, Sayo's bubble, the washi grain, the navy sidebar). Before showing a redesign, run a parity check against the last live version | "do you have all the features of the old reboot? Like the planning and quote of the day? ... the new figma only add elements, not scrapping all the features away" (Dec 18) |
| Sayo idle clip B (5 s, two breaths, a slow sleepy blink, a slight turn early on) | not picked: "Ship A" (Dec 18); deleted with its prompt and canvas node |

## Open (for the Dec 18 upgrade, not Bao's words yet)
- `public/art/chibi-*.webp` and `public/art/bao-*.webp` are still in the repo after K5. Check whether any code still
  serves them; if not, raise deletion with Bao (rejected means deleted).
