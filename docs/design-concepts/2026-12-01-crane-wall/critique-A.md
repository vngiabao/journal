# Critique, Assessment A (design review, written before the detector ran) - Dec 1 2026
Target: src/crane/crane.css over #Today and #Reboot Board, 1366/1920/390.

Design specificity: specific. Hooked paper tags for 36 commitments, a painted rail of cranes for the week, planks for to-dos, Sayo in her corner; no unrelated product could use this unchanged.

| # | Heuristic | Score | Note |
|---|---|---|---|
| 1 | Visibility of status | 3 | rail + score show the day; rail cranes small in line mode |
| 2 | Match real world | 4 | crane per kept day, tags on hooks, planks |
| 3 | User control | 3 | skip / undo exist (unchanged) |
| 4 | Consistency | 3 | octagon buttons everywhere; gym checklist still uses plain rows beside planked to-dos |
| 5 | Error prevention | 3 | unchanged |
| 6 | Recognition over recall | 3 | nav labels + icons |
| 7 | Flexibility | 3 | keyboard paths unchanged |
| 8 | Aesthetic, minimal | 3 | planks are heavy for long lists; rail paper box gone |
| 9 | Error recovery | 3 | unchanged |
| 10 | Help | 3 | tour + guide |
Total 31/40.

Priority issues
- P1 Ritual card: right column floated mid-height, leaving ~140px dead space at 1920 (fixed: rs-main top-aligned).
- P1 Board tag words collided with the hook at 1920 (fixed: padding from 37% of the tag).
- P2 Gym checklist rows are not planks while to-dos are; two row languages on one screen.
- P2 Upscaled 112px cell art looks soft at 2560.
- P2 8 font sizes on Today (pre-existing scale; Zen Maru only face now).
Strengths: one world across every page; Sayo replaces chibi Bao everywhere; the navy sidebar gives the frame Bao asked for.
