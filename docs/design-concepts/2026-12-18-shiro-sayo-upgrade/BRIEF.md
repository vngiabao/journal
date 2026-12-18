# Reboot x SHIRO x Sayo: the Dec 18 upgrade (Gate 1 brief, draft)

Model: Claude Opus 5.5 (DESIGN-RECIPE asks design chats to run on Fable 5.2; this side session was started on Opus.
Flagged to Bao at the gate.) Lead skill: impeccable (product UI row, SKILL-PLAYBOOK).

## Bao's words this starts from
- **Bao said** (Dec 18): "after the figma design, I lowkey wanna make a massive update to project reboot too given what
  shiro has been proceeding and what we design for those figma. Integrate shiro to that, and make that massive
  design/visual upgrade with sayo".
- **Bao said** (Nov 28, contest chat, SHIRO msg e256b25b): "even feel free to go better than project reboot og, with
  shiro's standard, etc. and i can come back and update project reboot".
- **Bao said** (Dec 1): "no hard rules, except bond chasing cursor. can add sayo to reboot too"; on the sidebar: "i like
  the darker blue better ... this is too bright".
- Kept items and the never-again list: `../../../KEEP.md` (K1-K12). The contest's record:
  `../../../../Figma Make Challenge/DESIGN-APPROVED.md`.

## Philosophy (proposal)
- **Audience:** Bao alone. Twice a day (a 2-minute morning, a 2-minute evening), mostly at his desk in Edge on a big
  screen, sometimes on his phone. He knows the app; he's tired at night and rushed in the morning.
- **Application:** keep his word to himself. Pick the frog, keep today's promises, close the day with one line, and
  see the 36 commitments and the long line move. Everything else is a room he visits weekly.
- **Feeling:** "a drawn world that's on my side." For this audience that means: the work itself is the picture (cranes
  are kept promises, not decoration), Sayo answers what he does, nothing nags, and it's at SHIRO's finish (Bao, Nov 13:
  "Shiro is the best quality of all project we have so far").
- **Decisions:** keep the crane wall (K2), deep navy shell (K3), Zen Maru Gothic (K9). The upgrade is in four places:
  1. a **home screen** that is the front door (DESIGN-TASTE, Nov 11 ruling) instead of opening on the Board's tour;
  2. **Sayo as a living companion**, built from SHIRO's approved puppet rig and moves (`Shiro/assets/sayo/current/`),
     reacting to the ritual the way Bond reacts to the hand (Bond stays exactly as he is, K1);
  3. **the crane wall at full strength on desktop:** today the desktop is flat cream panels; the contest's painted world
     (rail, pinned slip, seal map, plan rail) comes across;
  4. **SHIRO inside Reboot:** SHIRO's suggested to-dos, today's calendar line and a one-line brief, as paper notes he
     takes with one tap (flows agreed with SHIRO main, `reboot-upgrade-integration-proposal.md` in the shared notes).
- **Where Bao's taste must not override:** a tired-night screen still gets one thing to do; no guilt meters (K12).

## Gaps seen in the live build (Dec 18, test origin 127.0.0.1:5181, seed data)
- Opens on "Reboot Board" with the tour; no home screen.
- The Board still spells **R E B O O T** across the grid (never-again: "the word reboot has nothing to do with the
  board", Nov 28).
- Today on desktop: flat cream panels; the crane wall art barely shows; Sayo is one small still in the corner.
- Not ported from the contest: seal-map board with hanging cranes, the pinned paper slip, the plan rail, the Delivery
  opening, Sayo's page.
- No SHIRO anywhere.

## effects-radar find (Dec 18; run per moment, CHARM.md)
| Moment | Considered | Verdict |
|---|---|---|
| Arriving at the home screen | Text conforms to a surface (words inked on the washi wall / the pinned slip) | take: words live in the world (DESIGN-TASTE, Dec 12) |
| Hanging a kept day / touching the rail | Object click momentum (cranes swing on their hooks, spring physics) | take: the crane is the data; the swing says "it's real" |
| Keeping a promise | Checkmark draw | already covered by the approved sakuga keep burst (K4): no second effect |
| Taking a SHIRO suggestion into today | Genie scroll (the note pulled into the list) | maybe: only if the comp shows it reads as "taken in"; else a plain slide |
| Dismissing a SHIRO suggestion | Delete collapse with undo | take (forgiving: undo) |
| Everything else (Liquid cursor, 3D flythrough, particles, hyperspace, tunnels) | - | nothing fits; particles break the sparkle ban |

## Finding: Reboot's Sayo files aren't SHIRO's current art (Dec 18)
None of the 20 files in `public/art/sayo/` byte-match anything in `Shiro/assets/sayo/current/` (md5 check). They may
be resized re-encodes of approved art, or older poses. The upgrade takes every Sayo from `current/` only; the old set
is checked by eye before it's replaced (if any is old art, it's deleted, per "rejected means deleted").


## impeccable shape: the home screen brief (Dec 18)
Shape's interview was answered from Bao's files (SKILL-PLAYBOOK rule 5: Bao's brain answers the skill's questions);
the decisions only Bao can make (the A/B/C pick, the SHIRO flow list) go to him at Gate 1 through the Brain.
1. **Job and audience:** Bao, twice a day, at his desk in Edge (sometimes the phone). Mode: Operate, with a front
   door. Morning: rushed; evening: tired.
2. **Outcome and proof:** one obvious next step ("Start my morning" / "Close the day"); live numbers in text (days
   shown up, today's frog); success = ritual done in about 2 minutes. Real data only: his days, his promises, SHIRO's
   real suggestions.
3. **Selected direction:** port the Figma Make contest's approved design (Brain, Dec 18: SETTLED). Visual authority: the
   kept crane-wall art (KEEP K2), deep navy shell (K3), Sayo from SHIRO's current art.
4. **Scope:** a new Home (front door) plus Today, Board, Journal, Horizon, Progress, Settings brought into the same
   world (no page left behind). Untouched: data model meaning, Bond's behaviour (K1), the keep burst (K4), the
   36-goal registry. Anti-goals: guilt meters, the word REBOOT on the board, any image of Bao, glow.
5. **States and ranges:** first run (no goals yet), morning not started, mid-ritual, evening, day closed, missed
   days (never shamed), SHIRO note with 0-5 suggestions or SHIRO down (the note simply isn't there), offline.
6. **Interaction and layout:** greeting + one line + one button lower-left on the world; SHIRO's note pinned near
   today's page; Sayo reacts to ritual steps (puppet rig from SHIRO's current art); Bond keeps the floor and cursor.
   Phone gets its own layout (DESIGN-TASTE: web and phone can differ).
7. **Constraints:** React/Vite, IndexedDB local-first, Supabase sync via Bao's sign-in only, CSP self-hosted fonts,
   reduced motion everywhere, 14px floor / 20px reading. Open: which world (Bao), the flow list (Bao).

## Style anchor (Bao, Dec 18): the Figma Make contest art
**Bao said:** "note that the art of the reboot should follow a bit to what we designed for the figma make challenge".
Every image brief opens the contest's kit art (`public/art/kit/*`, which came from the contest) and
`../Figma Make Challenge/docs/redesign/decision-board-r4.png` as the style anchor; every new set is checked as a
contact sheet beside them (DESIGN-TASTE, Dec 12). Strong influence, not a copy; the crane wall (K2) and navy shell (K3)
stay. The contest's code is ours and on disk, so it is read
as source, not studied with REA (REA is for learning from others' sites).

## Course change (Dec 18, Bao's question)
**Bao said:** "why would you need gpt again when we already design figma make? did you consult with main chat and bao brain".
Answer: no Brain check ran before the GPT brainstorm and renders. That track (ideas C1-C6, G1-G5, renders A/B/C) is
stopped. The upgrade ports the contest's approved design instead; the revised plan went to the Brain (6 questions)
before anything else moves. Renders stay untouched until the Brain or Bao says keep or delete.

## Brain's answers (Dec 18) and the plan now
1. SETTLED: port the contest's approved "Reboot with Sayo" design; no new world brainstorm.
2. BRAIN'S PICK: the kit art at desktop width; GPT only for a piece a comp proves missing, after the Brain sees it.
3. SETTLED: replace all 20 `public/art/sayo` files with SHIRO's `assets/sayo/current`; tell the sayo-motion chat.
4. BRAIN'S PICK: "Integrate shiro to that" covers the flows (owner-only RLS, no A Story, no chat text, one-tap
   accept). The `reboot_suggestions` migration ships via GPT ops only after Bao's yes for that exact migration.
5. BRAIN'S PICK: the GPT renders and brainstorm are deleted (done Dec 18).
6. BRAIN'S PICK: a light gate: one comp of the ported home + Today at 1366 and 1920 beside live Reboot; both
   reviewers, then the Brain, then Bao picks once. The test is faithfulness to the contest design.

## Best of both (Bao, Dec 18: "I want the best of both world and renovate from there ... there are so many good things from the og ver")
Seen in the live OG (test origin, Dec 18) and the contest. Keep = stays as the base; Dress = the contest's art/frames go on it; Add = new.
| Part | OG has (keep) | Contest brings (dress / add) |
|---|---|---|
| Shell | deep navy sidebar with washi grain, white octagon on the current place, sidebar Sayo, "Progress isn't linear. Keep showing up." | - (already shared) |
| Home | none: opens on the Board's tour | **Add** the front door: crane wall, Sayo's Delivery walk-in, greeting + one live line + one octagon button |
| Today header | time-aware greeting ("Still up."), "Who are you becoming?" identity line with Write it | **Dress:** paper slip for today's line (pinned slip), Sayo's speech bubble art |
| Bond's trail | Bond + show-up trail strip ("Day one is today", "See the trail"): the reward loop (K10) | **Dress:** the trail drawn as the contest's crane rail (a crane per show-up day, half paper for today); Bond stays on it |
| Ritual | the guided morning/evening stepper (frog, today's three, go; evening tick, mood + one line) beside its input | **Dress:** sheet paper, octagon buttons, frog ring; the plan rail where a crane hangs per promise written (contest, Nov 30) |
| Promises | rows with checks and the keep burst (K4) | **Dress:** painted planks, paper rings, a crane in the ring when kept |
| Board | 36 commitments with real trackers for all (K8), filters, list view | **Dress:** hooked paper tags, seal-map hanging cranes; **drop** R E B O O T letters (never-again), no bingo line |
| Journal | the book with week strip, big date numeral, mood + prompts | **Dress:** navy cloth cover with sea-blue stitch, paper ground |
| Horizon | Buzan mind maps, Me centred, one per horizon (K11) | keep as is; new art only if it matches the kept look |
| Progress | the growth line (Forward / Fall, moments) | keep; dress the frame only |
| Sayo | small corner still, sidebar portrait | **Swap** to SHIRO's current art (puppet, moves, opening walk); she reacts to ritual steps |
| Bond | chases the cursor everywhere (K1) | untouched |
| SHIRO | - | **Add** the pinned "From SHIRO" slip: brief line, calendar line, suggested to-dos (one tap) |
| Weak in OG (fix) | a tour modal opens on every page; flat cream panels with a lot of empty card; disabled grey primary button; small Sayo | |

## Review record (Dec 18), on port-comp.html
### bao-design-review, round 1: FAIL (Gate 0)
Bao's ask half met: no contest boxes on Today, OG shell parts stripped. Nine defects: Today's next step below the fold
at 1366; frog Sayo over text; contest boxes missing; OG shell stripped; Home's two voices (bubble + slip) on no shared
edge; Home dead space; rail count vs label; hardcoded greeting; touch targets under 44px. All addressed in batch 1.
### impeccable critique, round 1 (dual-agent: A design review, B detector)
- **A: 23/36** (heuristics 1-8 and 10 scored; 9 n/a). P1: frog Sayo covers text; primary step below fold; primary button
  has no hierarchy. P2: Home composition at 1920; text under 20px (slip line, bubble, Day line) and "Add" vague.
- **B: detector exit 2, 16 findings.** broken-image (false positive: src set by JS; fixed anyway with a default src);
  cramped-padding x4 on `.sug` (real, rows rebuilt as planks); flat-type-hierarchy (false positive: vars unresolved by the
  static scan); 22px off-ramp (real, removed); design-system-color x9 (comp tokens; button border black is the
  border-image, false positive); browser low-contrast on the current nav item (false positive: paper tab painted by
  border-image).
- **Batch 1 fixes:** trail merged into Today's header (step above the fold at 1366); frog Sayo in her own column; ritual on
  the contest's paper slip art, list on planks; SHIRO suggestions as plank rows; Home slip is Sayo's delivered note (bubble
  removed); OG shell restored (zigzag mark, caption, icons, saved/show me around/private); time-aware greeting with the
  name on both pages, night variant; rail 6 kept + today half, labels match; 44px targets; primary = filled navy octagon;
  reading text 20px.
### emil-design-eng (Before / After / Why)
| Before | After | Why |
| --- | --- | --- |
| Home text arrives 420ms, 10px, 70ms stagger | 300ms, 8px, 50ms stagger, same ease-out | seen twice a day; a front door may arrive, quickly |
| Walk-in plays on every load, no skip | once per session (sessionStorage); any tap or key jumps to the end | repeat walks get old; a click never waits on her |
| Bubble shown while she walks | her note fades in (200ms) after the set-down | she speaks after she arrives |
| Octagon buttons had no press feedback | `:active` scale(.97), 160ms ease-out | a press must show it was heard |
| Reduced motion still moved the text | reduced motion = opacity only | movement removed, fades kept |
GSAP (gsap-core) builds it: one timeline, gsap.matchMedia for reduced motion.
### hallmark audit: 1 critical, 5 major, 6 minor
Critical: the octagon clip-path hides the focus ring. Major: night state half wired; three mascots on Today; Bond
collides at 1366 / floats at 1920 on Home; list rows ~1100px wide at 1920; dead checkbox `<i>` and nav links without
href. Minor: framed button inside framed plank; narrow corner bubble; duplicate saved/private lines; values outside
tokens; bare 1fr rail tracks; no layout under ~1100px.
### skills-steward: NOT APPLIED (proof missing on disk, audit and re-critique not run, phone, states, SHIRO rows in the list, Sayo below the fold on Today at 1366, frame preload, listener cleanup, hover gate). Fixed in batch 2.
### bao-design-review, round 2: Gate 0 PASS on direction; FAIL on 12 detail defects
Night Today ran the morning step; night was daylit; night slip repeated a past 2pm; "list is empty" over a full list;
"Add to today" inside the list; Sayo below the fold at 1366; bubble contradicted the step; planks ~1780px at 2560;
sidebar footer touching Settings; Bond on the slip curl; dead space (Brain); broken night shots. Fixed in batch 2.
### Batch 2 (hallmark + steward + round 2)
Focus ring inside the octagon (inset shadow); night: dimmed wall, evening step, night slip without the calendar line,
no SHIRO suggestions at night; one Sayo per view on Today (corner Sayo removed); Bond beside the Home button; SHIRO
suggestions in their own group; list capped (two 880px columns); real checkboxes and nav hrefs; one sidebar status
line; rail tracks minmax(0,1fr); tokens for the last literals; frames preloaded, listeners cleaned up; hover gated to
fine pointers; phone fallback (sidebar steps aside under 900px; phone is not designed in this comp).
### impeccable audit: 16/20 (a11y 3, perf 3, theming 3, responsive 3, integrity 4)
P1 night contrast; P2 hover 4.49:1, arrival could blank, sidebar 7px over at 650, frog bubble overflow, duplicate button
names. P3 toggles, hrefs, img sizes, reduced-motion scope.
### impeccable critique, round 2: A 24/36 (round 1: 23/36); B detector 10 findings (round 1: 16)
A: P1 night bubble over the input label; P1 18px reading text; P2 1920 composition; P2 too many voices on Today; P3
labels. B: hover 4.49:1 (real); cramped-padding on the ritual (false positive: border-image inset); colour advisories
(comp tokens); browser low-contrast on nav, brand and caption (false positives: background image the detector can't
read).
### Batch 3 (audit + critique round 2)
Night text tokens darkened for AA; hover shade #126890; reduced motion keeps colour feedback; sidebar fits 650; Today's
second bubble removed (Sayo speaks through the card; no overflow, no night collision, fewer voices); list rows and
section heads on 20px; "Write your line"; unique "Add to today" names; Home's SHIRO note under the greeting on one left
edge at every width; night step one job ("Which promises did you keep?" then Next); checkboxes toggle; arrival shows
the text after 700ms even if frames are slow.
### Round 3 (final) and why it ran (QUALITY-LOOP: "two rounds, then stop; a third needs a written reason")
Reason for a third round: round 2's fixes changed the night state and the list structure, and the hook and the
skills steward required the closing hallmark audit, impeccable audit and re-critique to run on the final code.
Results: hallmark 1 critical / 4 major / 6 minor (hallmark-audit.md); impeccable critique A 24/36 (critique-after.md;
rounds: 23, 24, 24). Batch 5, the last: the frog row hidden until the frog is written ([hidden] wins), SHIRO's sample
suggestion no longer duplicates the frog, "Not today" with undo, night drops the dangling label and uses one list
column, night Sayo winds down on Home and Today, a 1024-1250px step, leftover CSS removed. No round 4 (SHIRO main,
Dec 18: "Patching is a smell").
Why the score is flat: the points lost are mostly what a static comp can't show (error states, shortcuts, live
status), plus the large-window wall. It is not a direction problem. The direction is Bao's own (port the contest,
best of both); if he wants more, the next step is a structurally different B, not more patches.
