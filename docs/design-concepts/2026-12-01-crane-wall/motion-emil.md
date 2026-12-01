# Keep burst, emil review (Dec 1 2026), src/crane/sakuga-keep.ts

Should it animate? A keep is the app's core reward, but to-dos are kept many times a day. So the motion is split by frequency.

| Before | After | Why |
| --- | --- | --- |
| Full burst (lines + flecks) on every check | Full burst only on the frog, A tasks and promises; plain to-dos get the ring squash alone | Frequent actions stay quiet; the rare, hard keeps earn the impact frame |
| n/a (new) | Squash 60ms power2.out, stretch 110ms expo.out, settle 110ms sine.inOut (280ms) | Press feedback under 300ms, no overshoot bounce |
| n/a (new) | Lines draw 110ms, erase 150ms past the round cap; flecks shrink to 0 by 450ms | Drawn, not faded (sakuga); whole moment under 500ms |
| Animating stroke-dashoffset | Kept, on 6-8 tiny SVG lines only | Not transform/opacity, but the paint area is a few pixels; no layout |
| n/a | Nothing under prefers-reduced-motion (listener returns; #sakuga-layer display:none) | Reduced motion respected twice |
| n/a | One deduped capture listener; every node removed on complete, 900ms safety | No leaks across hot reloads |
