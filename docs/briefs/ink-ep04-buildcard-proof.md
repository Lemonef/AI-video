---json
{"id": "ink-ep04-buildcard-proof", "type": "normal", "risk": "low", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"], "protected": ["videos/**", "tools/**", "tests/**", "docs/**", "engine/ink/parts/**", "engine/ink/ink/**", "engine/ink/rig/**", "engine/shared/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["engine/ink/Root.tsx", "engine/ink/compositions/SlideProof.tsx", "engine/ink/parts/layouts/tokens.ts"]}
---
# Goal
One 38 second Remotion composition BuildCardProof (1920x1080, 30 fps, 1134 frames) that proves a new idea for ep04 explain cards: there is NO card template. The whole card, its background, its lettering, its objects, BECOMES the thing the sentence is about: a quiz show, a washing line, a warning sign, a scratched wall. Inside each card the picture builds up piece by piece, every piece landing exactly on its spoken word, and earlier pieces move to make room. The four cards must look like four different designers' ideas, held together only by the thick black ink outlines and flat colours.

# Files
- NEW `engine/ink/compositions/BuildCardProof.tsx`: the composition, one React component per card, plus small drawing helpers.
- `engine/ink/Root.tsx`: register it (id BuildCardProof, 1920x1080, 30 fps, durationInFrames from an exported const BUILD_CARD_PROOF_FRAMES). Change nothing else there.

# Assets (staticFile paths; the public dir is videos/pastly-life/04-pompeii-ink/assets; transparent backgrounds)
Stickers ink/stickers/NAME.png: stopwatch, tap, fountain, bath_tub, food_counter, toga, soda_box, jar (all portrait or square-ish), walker_worried (230x513), door_jars (687x611), town_row (1555x295, a very wide row of houses).
Voice with Audio inside Sequence: vo/b13.wav from frame 0, vo/b16.wav from frame 421, vo/b17.wav from frame 723, vo/b19.wav from frame 875.

# Helpers
- t(sec) = Math.round(sec*30).
- Sticker: an Img of height h whose CENTRE sits at an animated point; a list of keys (frame, x, y, scale, rotation) joined by spring easing over 12 frames so it glides to its next place. Entry: scale 0.2 to 1 with spring damping 11, stiffness 190, mass 0.7 (one visible overshoot). Before its entry frame render nothing. Idle: rotation +-1 deg, sine period about 70 frames, different phase per sticker. Optional die-cut edge (prop): CSS filter of 8 chained zero-blur white drop-shadows (6px) and one last drop-shadow(0 9px 0 rgba(0,0,0,.18)).
- Word: font Anton, uppercase, centred, nowrap; entry scale 1.5 to 1 in 5 frames. Load Anton with the FontFace + delayRender pattern and new URL('../../shared/fonts/Anton-Regular.ttf', import.meta.url).
- Hand font for small labels: 'Ink Free','Segoe Print',cursive, bold, size 56.
- DrawnX, DrawnRing, Arrow: SVG strokes with round caps that draw themselves in 8 frames (strokeDasharray).
- Ink colour #1d1a18, paper #f5eedb.

# Card A "QUIZ SHOW": frames 0-420
The screen is a TV quiz board. Background: 16 flat rays from the centre (960,540) alternating #2f5d8a and #3a6ea0, rotating very slowly (4 deg over the card). A row of 24 round bulbs (r 13, ink outline 5) runs along the top edge and the bottom edge, alternating lit #ffd84d and unlit #a8842a, swapping every 10 frames.
- 0.10 Word "QUICK GUESS" size 230, #ffd84d with a 14px ink outline (paint-order stroke), at 960,470. 0.35 stopwatch h 320 at 960,800. At 1.60 the word glides to 960,120 at scale .42 and the stopwatch to 1750,180 at scale .55; from then on it jumps +-5 deg every 15 frames.
- Four big clue tiles (paper colour, ink outline 10, radius 28, 390 wide, 470 high) FLIP in (scaleX 0 to 1 in 6 frames) with a die-cut sticker h about 280 inside and a hand label below the sticker inside the tile. First tile alone in the centre; every new tile pushes the earlier ones left so the group stays centred, y centre 560, final x centres 315, 745, 1175, 1605. Landing times: tap "running water" 2.00; fountain "fountains" 3.14; bath_tub "4+ baths" 5.06; food_counter "hot food" 6.90.
- 7.10 to 8.20: small food_counter copies (h 120) drop out of the fourth tile and stack up in a row along y 935, 12 of them, 3 frames apart, x evenly from 150 to 1770. 
- 9.88 tiles and copies drop off the bottom in 8 frames.
- 10.10 two huge quiz ANSWER BUTTONS slide in from left and right: rounded bars 800 wide, 560 high, ink outline 12, centres 490,600 and 1430,600. Left #e0653f, right #4f9d69. Each shows a paper circle with the letter A or B (Anton 90) on its top left corner.
- 11.12 in button A: Word "BIG CITY" size 120 paper at 490,420 and three rows of town_row stacked behind each other like a packed city, clipped to the button. 12.06 in button B: Word "SMALL TOWN" size 120 paper at 1430,420 and ONE town_row 520 wide.
- 12.60 to the end: the buttons light up in turn (a 14px #ffd84d outline swaps side every 8 frames), as if the viewer has to choose.

# Card B "WASHING LINE": frames 421-722 (times from frame 421)
Outdoor laundry: flat blush #d9aaa5 wall with a paler band #e7c6c2 below y 800. The WHOLE card hangs on washing lines: a sagging ink rope (width 10) crosses the screen at y about 170, and everything is pegged to it (small wooden pegs, #c99a5b, ink outline) and SWINGS when it lands: rotation around the peg, 14 deg decaying to 1.5 deg over 30 frames.
- 0.40 the word LAUNDRY arrives as 7 separate cloth squares (paper, ink outline 8, 130x150, one Anton letter each, size 110) pegged in a row from x 420 to 1500, 2 frames apart.
- 2.02 the letters slide up and shrink onto a higher line (y 70, scale .55); toga h 380 is pegged at 330.
- 2.72 a water drop (SVG, #6fa8c4, ink outline 10, 230 high) on a string at 740, label "water". 3.76 soda_box h 250 on a string at 1130, label "soda". 4.38 the jar h 330 on a string at 1550 falls in hard.
- At 4.38 the joke lands: in one frame the wall becomes yellow #dcb63e with band #ead07a, everything on the line jolts and swings, and 4 frames later a big cloth banner (paper, ink outline 8) drops in front below the jar, reading "URINE." in Anton 150 #7a1f1f, centre 1430,880.
- 5.35 the line is PULLED to the left like a real clothesline: everything on it travels out of the screen in 10 frames, while door_jars h 640 comes in from the right to 1260,640. Wall stays yellow.
- 5.64 a hand-drawn #c8372d ring draws around the jars (they are the lower left part of door_jars: centre about 1030,800, rx 190, ry 170).
- 6.74 walker_worried h 520 walks in from the left edge to 500,700, arriving 7.60, small steps (10px bounce, +-2 deg). It already faces right; do not mirror it.
- 7.80 an ink arrow draws from the walker to the jars. 8.46 a cloth sign on two strings drops from the top: "DONATE." Anton 140 ink on paper, centre 560,250, swinging.

# Card C "WARNING SIGN": frames 723-874 (times from frame 723)
The whole screen IS a hazard sign. Background #f2c230; a 70px border of diagonal black and yellow stripes all round, the stripes crawl 2px per frame. No stickers with white edges here.
- 0.02 a huge rounded warning triangle (paper fill, ink outline 34, about 820 wide and 700 high, centre 960,590) slams in from scale 2 in 5 frames; the jar h 400 sits inside it.
- 0.22 "DO NOT DRINK" Anton 150 ink on one line at 960,165.
- 1.24 a thick #c8372d X (stroke 46) draws over the jar.
- 2.40 the sentence is said again, louder: the colours INVERT in one frame (background ink, triangle fill #f2c230, text #f2c230, stripes ink and red) and the triangle grows to scale 1.12. The words are replaced one by one at 2.40 "DO", 2.52 "NOT", 2.78 "DRINK", Anton 170, side by side, each slamming in.
- 3.40 card shakes 14px decaying over 10 frames; border flashes red and yellow every 5 frames to the end.

# Card D "THE WALL": frames 875-1133 (times from frame 875)
The whole screen is a Roman plaster wall: upper part #c9a27e, dull red lower band #9c4a3c below y 820 with an ink line between, 6 fine ink cracks, a few missing plaster patches showing 3 or 4 bricks. No stickers.
- 0.30 to 2.30 old graffiti scratches itself on: 10 small doodles drawn stroke by stroke in #6b4a38, width 7, spread near the edges and leaving the middle free: a fish, a stick gladiator, tally marks, a heart, a boat, a bird, a spiral, a face with a big nose, a star, a cup.
- The quote is SCRATCHED word by word into the middle, hand font bold, colour #3d2419, each word appearing at its time with a left-to-right clip reveal in 5 frames and tiny plaster crumbs falling (4 small squares): line 1 "O WALL," (4.04, 4.16) size 150; line 2 "I WONDER YOU HAVEN'T" (4.52, 4.82, 5.16, 5.32) size 100; line 3 "COLLAPSED" (5.58) size 170; line 4 "UNDER SO MUCH" (5.96, 6.28, 6.56) size 100; line 5 "BORING GRAFFITI" (6.88, 7.30) size 150. Centred at x 960, between y 150 and y 800.
- Each word from 5.58 on makes a big ink crack grow further from the top right corner through the wall. At 5.58 the word COLLAPSED tilts 4 deg and drops 14px.
- 7.75 the wall gives up: the picture splits into 7 large irregular polygons (clip-path copies of the wall with its text) that fall and rotate out of the bottom with different delays in 14 frames, leaving flat ink #1d1a18.

# Between cards
Every change fits the next card, no fades: A to B: the rope drops in and drags the yellow-red buttons away to the left; B to C: the warning triangle slams in over the yellow wall; C to D: hard cut.

# Rules
- Words and stickers at rest stay inside 60px margins (Card C: inside the striped border). No label overlaps another object. Nothing covers a sticker's main part except the X and the ring.
- Flat colours only: no gradients, glow, blur, grain or camera drift.
- Frame-driven only (useCurrentFrame, interpolate clamped on both sides, spring). No CSS transitions, no Math.random.
- TypeScript strict passes.

# Done when
The command python tools/tsc_in_worktree.py passes and the composition is registered. Report the frame at which each piece lands.
