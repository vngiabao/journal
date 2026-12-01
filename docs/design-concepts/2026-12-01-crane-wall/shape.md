# Shape brief: Project Reboot in the crane wall world (Dec 1, 2026)

Labels: **Bao said** = his words with the date. **Proposal** = Claude's. Nothing unlabelled is Bao's.

## What Bao asked for
- **Bao said** (Dec 1, 2026, in the Figma contest chat): "with this amazing new designs, I want you to go back and redesign project reboot. feel free to add brain along the way too, but the og web should be fix with this new brainstorming. do all massive fix you need. no hard rules, except bond chasing cursor. can add sayo to reboot too".
- "This amazing new designs" is the crane wall world Bao approved for Reboot daily on Nov 28 ("Yes, Sayo's colours", "crane>dojo>patchwork", the keep motion "Yes approve"), shipped at https://rhythm-dodge-60804730.figma.site.

## 1. Job and audience
- Bao, at a desk (Edge, large display, often 1920 or 2560 wide) and on his phone. Mode: **Operate**: a daily discipline tool with 36 commitments, the Journal, Horizon, Progress and the Board.
- The job doesn't change. The world does: from Violet Evergarden paper and night paintings to Sayo's crane wall.

## 2. Outcome and proof
- Every page reads as the same drawn world as Reboot daily: washi ground, thin ink line, Sayo's palette, octagon buttons, paper rings, cranes for kept things.
- Sayo replaces the chibi Bao as the companion everywhere (Bao, Nov 26, for the contest: "i dont wanna have my ai image on it"). Bond stays and keeps chasing the cursor.
- No feature, record or data path changes.

## 3. Directions considered (Proposal)
| | A. Skin the real app (picked) | B. Phone frame on desktop | C. Rebuild on the contest code |
|---|---|---|---|
| What | Swap tokens (palette, Zen Maru Gothic), then one crane layer (`src/crane/crane.css`) maps kit art onto the existing parts: sidebar, buttons, cards, checks, the board, bubbles | Center a phone-sized app on desktop like the contest, painted room around it | Port all of Reboot's features into the Make app's components |
| Keeps | every feature, Bond, sync, layouts that already use the wide screen | the contest look 1:1 | the contest code |
| Costs | some parts need hand fitting | wastes a big screen (Bao's rule: use the screen); Bond needs floor space | weeks; high risk to 36 commitments' history |

**Pick: A**, because Bao said "the og web should be fix", and it keeps every feature and Bond while changing the whole look. This is the same method the contest used (`crane.css` loaded last over the existing components), so it's proven. Signature moments from the contest (the keep crane, the sakuga burst) come in a second pass once the skin holds.

## 4. Scope and boundaries
- In: every page (Today, Journal, Horizon, Progress, Board, Settings, ritual cards, tour, toasts), desktop and phone.
- Untouched: data, engine, sync, Cloudflare Access, Bond's behaviour (Pet.tsx), the 36 commitments and their history.
- Anti-goals: no night paintings, no Violet Evergarden gold, no chibi Bao, no letter-spaced caps, no text under 14px.

## 5. Constraints
- Self-hosted fonts only (the Worker's CSP is `font-src 'self'`), so Zen Maru Gothic comes from @fontsource.
- Readability floor from Bao's brain (20px body desktop, 18px phone, 14px minimum).
- Nothing deploys without Bao's yes; deploys go to GPT.
