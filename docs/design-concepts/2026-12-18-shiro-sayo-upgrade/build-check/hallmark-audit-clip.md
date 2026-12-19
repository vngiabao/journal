# Hallmark audit: Sayo's idle breath (IdleClip + .home-sayo-clip)

Date: 2026-12-18. HEAD a04ed7a. Verb: `hallmark audit src/Home.tsx src/home.css`, following `references/verbs/audit.md`.
Scope: commits 436d4c0 (ship clip A) and 134dded (one breath per visit, no-dip fade, stop on reduced motion or narrow window, visible-tab start). Read-only; no source edits.
System: `design.md` / `DESIGN.md` at the root (system-managed project). Tokens live in `src/tokens.css`; motion budget is DESIGN.md line 346 (`enter` 0.23,1,0.32,1, 160-300 ms, transform and opacity only).

## Live check (http://127.0.0.1:5181, Chromium, 1024 px wide)

- `idle.webm` is 491x720, 4.042 s. Frame 0 corner alpha = 0, so the VP9 alpha decodes in Chromium.
- Mean per-pixel difference between frame 0 and the last frame, over Sayo's pixels: 1.07 / 255. The breath ends on the pose it starts on, so the 300 ms fade-out over the still at `ended` shows no ghost.
- Not checked: Safari / iOS, a real Edge window at Bao's four sizes, the clip-on-still alignment by eye (the `align-check.png` sheet from the build is the evidence for that).

## Critical

None. No structural tell (this is one layered element, not a page shape), no re-drawn chrome, no copy, no italic, no invented content.

## Major

1. **Token bypass: `--ease-out` does not exist** (anti-patterns, "Mid-render token improvisation", gate 48).
   Where: `src/home.css:145`, `transition:opacity .3s var(--ease-out,ease-out)`.
   The project's curve is `--ease` (`cubic-bezier(.23,1,.32,1)`, `src/tokens.css:49`); `--ease-out` is defined nowhere in `src`, so the fallback browser keyword `ease-out` always wins. The clip is the only Home motion off the house curve.
   Fix: `transition:opacity 300ms var(--ease)`.

2. **No alpha check beyond the codec: Safari can show a solid box over Sayo** (state discipline: the error/fallback state is incomplete).
   Where: `src/Home.tsx` IdleClip, `canPlayType('video/webm; codecs="vp9"')`.
   Safari on macOS 11.3+ and iPadOS answers yes to VP9 WebM but does not decode WebM alpha, so the clip would paint its transparent area opaque (black) over the still for 4 s. iPad landscape and Mac Safari both pass the 721 px gate. Not verified on a device; this is from Safari's known WebM support.
   Fix: before setting `is-clip`, draw the first frame to a 1x1 canvas at a known-transparent corner and require alpha 0 (the same test the audit ran), or add an HEVC-alpha `<source type='video/mp4; codecs="hvc1"'>` first and keep WebM second.

## Minor

3. **`onEnded` timeout is never cleared.** `src/Home.tsx` IdleClip, `window.setTimeout(()=>setOn(false),400)`. If Home unmounts inside those 400 ms, it sets state on an unmounted component. Harmless in React 18, but untidy. Fix: keep the id in a ref and clear it in the effect cleanup.
4. **No off-screen pause** (emil should-fix 3, partly done). Visibility and reduced-motion are now handled; an `IntersectionObserver` is not. With one 4 s play per visit the cost is small, so this can stay. Fix if wanted: skip `play` when `.home-sayo` is not intersecting.

## What holds

- WCAG 2.2.2: `loop` is gone; one 4.04 s breath, under the 5 s line. emil's must-fix is closed.
- Fade shape: the still stays at opacity 1 while the clip fades in, then steps out with `transition:opacity 0s .3s`; at `ended` the class drops, the still returns at once and the clip fades over it. No dip.
- Opacity only, `pointer-events:none`, `aria-hidden` on the wrapper, loads on idle after the tab is visible, unmounts on reduced motion or below 721 px, not rendered at night or during the walk-in.
- Magic offsets (`left:-3.645%`, `height:104.37%`) are commented with what they mean; acceptable for a clip framed wider than the still.

## Count

0 critical · 2 major · 2 minor
