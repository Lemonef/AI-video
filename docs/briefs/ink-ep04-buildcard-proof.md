---json
{"id": "ink-ep04-buildcard-proof", "type": "normal", "risk": "low", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["videos/**", "tools/**", "tests/**", "docs/**", "engine/ink/parts/**", "engine/ink/ink/**", "engine/ink/rig/**", "engine/shared/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["engine/ink/Root.tsx", "engine/ink/compositions/SlideProof.tsx", "engine/ink/parts/layouts/tokens.ts"]}
---
# Goal
One 29 second Remotion composition `BuildCardProof` (1920x1080, 30 fps, 880 frames) that proves a new explain-card look for ep04: flat COLOURED cards, die-cut STICKERS, and a picture that BUILDS UP piece by piece, each piece landing exactly on the spoken word. When a new piece lands, the earlier pieces MOVE to make room, so the card is never static and never changes all at once.

# Files
- NEW `engine/ink/compositions/BuildCardProof.tsx`: the composition and its small helpers.
- `engine/ink/Root.tsx`: register it (id BuildCardProof, 1920x1080, 30 fps, durationInFrames from an exported const BUILD_CARD_PROOF_FRAMES). Change nothing else there.

# Assets (staticFile paths; the public dir is videos/pastly-life/04-pompeii-ink/assets; all have transparent backgrounds)
Stickers `ink/stickers/<name>.png`, all PORTRAIT or square-ish unless noted: stopwatch, tap, fountain, bath_tub, food_counter, toga, soda_box, jar, walker_worried (230x513), door_jars (687x611), town_row (1555x295, very wide row of houses).
Voice: `vo/b13.wav` starts at frame 0, `vo/b16.wav` at frame 421, `vo/b17.wav` at frame 723. Use `Audio` inside `Sequence`.

# Helpers to write
These are drawing helpers only, NOT card templates: each of the three cards is composed by hand for its own sentence.
- `t(sec)` = Math.round(sec*30).
- `Sticker({src, at, keys, h, tilt})`: an Img of height h whose centre sits at an animated point. `keys` is a list of `{f, x, y, s, r}` (absolute frames inside the card; position, scale, rotation) joined with `spring`-driven easing over 12 frames, so a sticker moves softly to its next place. Entry at frame `at`: scale from 0.2 to 1 with spring config {damping: 11, stiffness: 190, mass: 0.7} (one visible overshoot) and rotation from tilt-14 deg to tilt. Before `at` render nothing. Idle: after entry add a tiny life, rotation +-1 deg with a sine of period about 70 frames, phase different per sticker.
  Die-cut look: CSS filter with 8 chained `drop-shadow` calls of 7px in pure white with zero blur (right, left, down, up and 4 diagonals at 5px), then one last `drop-shadow(0 9px 0 rgba(0,0,0,.18))`. No blurred shadows anywhere.
- `Word({text, at, x, y, size, color, stamp})`: font Anton, uppercase, centred on x,y, white-space nowrap. Entry: scale 1.5 -> 1 in 5 frames with opacity 0 -> 1 in 2 frames. `stamp` = rotated -6 deg, inside a 10px border of the same colour with 18px padding and radius 14.
  Anton loading: copy the FontFace + delayRender pattern with `new URL('../../shared/fonts/Anton-Regular.ttf', import.meta.url)`.
- `Label({text, at, x, y})`: hand font "'Ink Free','Segoe Print',cursive", bold, size 58, colour #1d1a18, fades up 14px in 6 frames.
- `DrawnX`, `DrawnRing`, `Arrow`: SVG strokes (width 18, round caps, colour #c8372d) that draw themselves in 8 frames with strokeDasharray. Arrow is a slightly curved line with a two-stroke head, colour #1d1a18, width 12.
- `Card({from, to, bg, accent, children})`: AbsoluteFill with flat colour `bg` and ONE large flat shape in `accent` (see each card). A card enters with a hard wipe: a clip-path circle growing from the named point to full screen in 9 frames.

# Colours
sky #9dbdca, sky accent #b9d2dc; mustard #d9b85f, mustard accent #e6cc85; sage #a9b89a; blush #d9aaa5, blush accent #e7c6c2; plum #5d405d, plum accent #6f4f6f; ink #1d1a18; maroon #7a1f1f; paper #f5eedb.

# Card A: frames 0-420 (bg sky; accent = a large circle, radius 620, centre 960,620)
Times in seconds = when the word is spoken. Piece lands ON that time.
- 0.10 Word "QUICK GUESS" size 230 ink at 960,470; 0.35 stopwatch h 330 at 960,790. At 1.60 the word shrinks and slides to the top centre (scale .42, 960,110) and the stopwatch goes to the top right corner (1760,150, scale .5), where it stays for the whole card, ticking (rotation jumps +-4 deg every 15 frames).
- 2.00 tap h 430 at centre 960,560, Label "running water" 250px under its centre.
- 3.14 fountain h 430 lands right at 1300,560, the tap slides left to 620,560. Labels follow their sticker. Label "fountains".
- 5.06 bath_tub h 400 lands at 1480,560; the others slide to 440 and 960. Label "4+ baths". (At 4.70 nothing lands yet.)
- 6.90 food_counter lands: all four now sit in one row at x = 300, 740, 1180, 1620, y 500, heights scaled to 340. Label "hot food". From 7.10 to 8.30 the counter MULTIPLIES: eleven extra small copies (h 150) pop in one after another, 3 frames apart, in a neat row along the bottom, y 900, x evenly spaced from 160 to 1760, no overlap.
- 9.88 everything except the stopwatch shrinks and drops out downwards in 8 frames.
- 10.00 the screen is SPLIT: left half mustard wipes in from the left edge, right half sage from the right edge, meeting in the middle in 10 frames, with a 14px paper coloured line between them. The stopwatch moves onto the line at 960,170.
- 11.12 left: a "big city": the town_row sticker at width 820 stacked in three rows behind each other (centres y 620, 690, 760, back rows smaller and higher, clipped inside the left half), Word "BIG CITY?" size 150 ink at 480,330.
- 12.06 right: a "small town": ONE town_row at width 560, centre 1440,760, Word "SMALL TOWN?" size 150 ink at 1440,330.
- 12.60 to 13.75: a Word "?" size 420 maroon lands on the line at 960,600 and pulses (scale 1 to 1.06) to the end.

# Card B: frames 421-722, voice b16 (times from frame 421) (bg blush; accent = a wide band, full width, y 700 to 1080). Wipe in from point 960,540.
- 0.40 Word "THE LAUNDRY" size 110 ink at 960,110. A washing line (thin curved ink line across the whole width, y about 210) draws itself.
- 2.02 toga h 360 lands at 960,400 hanging under the line.
- 2.72 a WATER DROP drawn in SVG (fill #6fa8c4, ink outline 10px, height 230, same white die-cut filter) lands at 360,790, Label "water".
- 3.76 soda_box h 250 lands at 960,790, Label "soda"; a "+" (Anton 150 ink) lands between drop and box.
- 4.38 HARD BEAT: the whole background flips in one frame from blush to mustard (accent to mustard accent); jar h 330 slams in at 1540,760 from scale 2.2 to 1 in 5 frames; the whole card shakes (12px, decaying over 10 frames); a "+" between box and jar; Word stamp "URINE." size 130 maroon lands 4 frames later at 1500,480, tilted.
- 5.35 all of it slides out to the left in 9 frames, and at the same time door_jars h 620 slides in from the right to 1240,600 with Word "THE LAUNDRY" moving to above the door (1240,170, smaller). Stays mustard.
- 5.64 a DrawnRing draws around the jars (the jars are the lower LEFT part of door_jars: ring centre about 1010,760, rx 190, ry 170).
- 6.74 walker_worried h 520 walks in from the left edge to 520,660 (arrives 7.6) with small steps: y bounces 10px, rotation +-2 deg. The figure faces right, do not mirror it.
- 7.80 an Arrow draws from the walker to the jars. 8.46 Word stamp "DONATE." size 150 maroon at 560,250.

# Card C: frames 723-879, voice b17 (times from frame 723) (bg plum; accent = circle radius 430, centre 960,590). Wipe in from point 1010,760 (where the jars were).
- 0.00 jar h 560 at 960,600. 0.22 Word "DO NOT DRINK" size 170 paper at 960,150.
- 1.24 a DrawnX over the jar (about 420 wide), jar shakes 8px for 6 frames.
- 2.40 everything is said again: the camera PUNCHES IN (scale 1 to 1.28 in 5 frames around the jar), and Word changes to "DO. NOT. DRINK." each word landing separately at 2.40, 2.52 and 2.78, size 190; keep them fully inside the frame after the punch in (final on-screen text must stay inside 80px margins).
- 3.40 a second, bigger DrawnX stroke over the first, and the card shakes 14px decaying over 10 frames. Hold to the end.

# Rules
- Every sticker and word stays inside 60px screen margins when at rest; no label overlaps a sticker other than its own; the words never cover a sticker's main part except the X, the ring and the "?".
- No gradients, no glow, no blur, no grain, no camera drift. Flat colours only.
- Frame-driven only (useCurrentFrame, interpolate with clamp on both sides, spring). No CSS transitions, no Math.random.
- TypeScript strict passes.

# Done when
`python tools/tsc_in_worktree.py` passes and the composition is registered. Report the frame at which each piece lands.
