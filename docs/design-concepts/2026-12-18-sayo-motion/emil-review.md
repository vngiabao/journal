# Sayo's idle clip on Home: emil-design-eng review

Date: 2026-12-18. HEAD 436d4c0. Lead skill: emil-design-eng. Read-only review; no source edits.
Code reviewed: `src/Home.tsx` (`IdleClip`, line 22-33, used in `.home-sayo` at line 104) and `src/home.css` lines 143-148.

## Verdict

Keep the motion, but it is not ready as shipped. The loop runs forever with no way to pause or stop it, which fails
WCAG 2.2.2 (Pause, Stop, Hide). That is the one must-fix. The crossfade has a small dip worth fixing; the rest is sound.

## 1. Should it animate at all?

Yes. Home is seen a few times a day, not hundreds, and the breath has a real job: it makes Sayo feel present on the
front door, which is the point of the companion (Ritual + Bond memory: Bond is the reward). It is ambient, low
amplitude, behind no interaction, and never delays input (`pointer-events:none`, loaded on idle). It fits the
"rare / delight" band of the frequency table. It should stay subtle and it should not run without end (see 4).

## 2. Easing and duration

- The 0.3 s `ease-out` fade is right for an element entering. For an ambient figure 300-400 ms reads calm; 300 ms is fine.
- The problem is the crossfade shape, not the curve. Both layers transition at once: the still fades 1 to 0 while the
  clip fades 0 to 1. Midway both sit near 50%, so Sayo dims and goes see-through for about 150 ms. On a figure with
  an alpha edge that reads as a flicker. Fix: keep the still at opacity 1 underneath, fade only the clip in on top, and
  hide the still after the clip's `transitionend` (or simply never hide it, since the clip is drawn over the same pose
  and covers it).
- The loop seam (frame 0 against the last frame of the 4 s clip) was not checked frame by frame in this review.

## 3. Reduced motion and interruption

- Reduced motion at load: `motionOK()` blocks the mount, so the file never downloads. Correct.
- Reduced motion switched on mid-session: the CSS rule hides the clip and brings the still back to opacity 1. Correct
  visually, but the hidden `<video>` keeps decoding. Better: listen to the media query and `pause()` the video.
- Unmount and navigation away: the idle callback is cancelled and `onPlaying(false)` resets the class. Correct.
- Night and walking states: the clip is not rendered. Correct.
- Error and no-VP9: falls back to the still. Correct.
- Gaps: no pause when the tab is hidden or Sayo is scrolled off screen (Chrome pauses some muted off-screen video on
  its own, other browsers do not); no handling for a window resized below 721 px after the clip loaded (the clip
  stays and plays in the 118 px phone slot); a stalled video (`waiting`) keeps a frozen frame, which is acceptable.

## 4. No pause or stop control: is it ok?

No. WCAG 2.2.2 (Level A) covers any moving content that starts on its own, lasts more than 5 s and sits beside other
content, decorative motion included. This clip is 4 s but loops forever, so it qualifies. `prefers-reduced-motion`
helps, but most auditors do not accept an OS setting as the required mechanism, and many people who are distracted by
motion never turn it on. `aria-hidden` does not exempt it either: 2.2.2 is about what people see.

Two compliant options, Claude's pick first:
1. **Play one breath, then rest on the still** (pick). Drop `loop`, play once (4 s, under the 5 s line), and let the
   still take over on `ended`. Optionally play one more breath when Home is shown again. No control needed, no new UI,
   and it keeps the "alive on arrival" feel.
2. Keep the loop and add a visible pause control (a small "Pause Sayo" button, or an app-wide motion switch in
   settings that also stops the GSAP moments). This adds UI to a calm screen, so it is the second choice.

## Before / After

| Before | After | Why |
| --- | --- | --- |
| `<video ... loop autoPlay>` plays forever | No `loop`; on `ended` set clip off and show the still (one 4 s breath per visit) | WCAG 2.2.2: auto motion over 5 s needs pause/stop/hide; one breath stays under 5 s |
| (alternative) loop with no control | Loop plus a visible "Pause Sayo" or app-wide motion switch | The other way to meet 2.2.2 if Bao wants the endless breath |
| `.home-sayo.is-clip img{opacity:0}` with both layers fading at once | Still stays at opacity 1 under the clip; only `.home-sayo-clip` fades 0 to 1 | Simultaneous crossfade dips the figure to ~50% mid-fade |
| `transition:opacity .3s var(--ease-out)` on the clip | Keep as is (300 ms, strong ease-out) | Right curve and length for an entering element |
| Reduced motion mid-session: `display:none` only | Also `matchMedia(NO_MOTION).addEventListener('change', ...)` that pauses the video | Hidden video still decodes and costs battery |
| No visibility handling | `document.visibilitychange` and an `IntersectionObserver` pause/play the video | Do not spend decode when nobody can see Sayo (Sonner principle: pause timers when hidden) |
| Width checked once at mount (`min-width:721px`) | Listen to the same query; unmount the clip below 721 px | A resize to phone width keeps the clip in the 118 px slot |
| Loop seam unchecked | Step frames 0 and last in DevTools at 0.25x | A visible hitch at the loop point would show every 4 s |

## Must-fix

1. WCAG 2.2.2: end the endless loop (one breath per visit) or add a visible pause control.

## Should-fix

2. Fade only the clip in over a fully opaque still.
3. Pause the video on reduced-motion change, hidden tab and off-screen.
4. Unmount the clip if the window drops below 721 px.

## Screen-check

`docs/design-concepts/2026-12-18-shiro-sayo-upgrade/build-check/sc-Home-clip.txt`: 2 FAIL, 10 WARN. Both FAILs are the
known dead-space ones (top-middle, 31% at 1920x880 and 31% at 2560x1180; the earlier `sc-Home.txt` had 33% and 42%).
No new FAIL from the clip.
