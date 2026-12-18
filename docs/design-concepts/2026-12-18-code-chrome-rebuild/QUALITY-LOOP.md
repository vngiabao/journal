# Quality loop: code-chrome rebuild

The rule (`~/.claude/bao/QUALITY-LOOP.md`) is two rounds, then stop. A third round needs a written reason.

| Round | What | Result |
|---|---|---|
| 1 | Build: all UI chrome as CSS, the colours closer to the old Reboot, 40 rejected images deleted (commit adc2cad) | bao-design-review: Gate 0 FAIL ("generic boxes"); hallmark: 0 critical, 3 major |
| 2 | One fix round: the crane wall's shapes drawn in code (commit f3f7579) | bao-design-review: Gate 0 FAIL ("still reads as an AI-made SaaS screen with a few crane decorations") |
| 3 | **Layout pass** (Brain's pick (a), Dec 18) | this round |

## Why a third round (written reason)
The second Gate 0 failure named **layout** problems, not polish:
- Home's wall is mostly empty, with nothing hung on the rail.
- The Board's top half is ordinary app controls, and the tags have no framed grid of hooks.
- Today's step card is a wide two-column box with half of it empty.

Rounds 1 and 2 only redrew the pieces (chrome); they never changed where things sit. A further chrome round can't
fix a layout problem, so this round changes layout only, and its scope is fixed by the Brain:
1. all seven days hung on the rail;
2. a framed board with its hooks, and the app controls tucked away;
3. a narrower step card on Today.

**Guard (KEEP):** Bao picked the morning Home comp today ("I like first one more", colours closer to the old
Reboot). The crane rail and cranes, Sayo, the SHIRO note and the new colours stay. Everything stays in code; no text
on pictures. Nothing deploys.

**Stop:** after this round's gates, report whether Gate 0 passed. No fourth round without the Brain or Bao.

## Round 3 result (commit a73c8f8)
bao-design-review: **Gate 0 FAIL.** The Board ask is met (a framed wall with bolts and hooks). Home is partly met:
all seven days hang, but a dead band sits between the rail and the greeting (121px at 1920, 204px at 2560). Today is
met as written only: the card is narrower, but the page beside it is now half empty. The P0s are the Home dead band
and three different right edges on Today. P1s: the frog and "Then" slips read as form fields; kept cranes weren't
seen in colour (the sample keeps no days); tag cranes are clipped at the edges.
KEEP diff: K3, K6, K16, K17 hold. K18 drifts from the picked comp: the SHIRO note lost its curled scroll (the scroll
was the slip picture that Bao's rule removed), and the dog moved.
Real Edge (1366x768, 1920x1000, 2560x1300, 80% zoom, 390x844): no h-scroll, no text <14px, no text on a picture,
0 page errors; the step button is on the first screen; keyboard focus shows on "Find or filter".
Stopped here as instructed. No fourth round without the Brain or Bao.
