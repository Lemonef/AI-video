---json
{"id": "ink-card-lib-2", "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py", "npm run ink:test"], "protected": ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json", "engine/ink/parts/shots/**", "engine/ink/ink/**", "engine/ink/rig/**", "engine/ink/parts/doodle.tsx", "engine/ink/compositions/InkProof.tsx", "engine/ink/compositions/InkParts.tsx", "engine/ink/compositions/CardLibrary.tsx"], "context_files": ["engine/ink/parts/cards.tsx", "engine/ink/parts/icons.tsx", "engine/ink/parts/schema.ts", "engine/ink/parts/elements.tsx", "engine/ink/parts/doodle.tsx", "engine/ink/compositions/InkParts.tsx", "engine/ink/compositions/InkProof.tsx", "engine/ink/compositions/CardLibrary.tsx", "engine/ink/Root.tsx", "tests/ink/cardlib.test.mjs", "tests/ink/cardlib2.test.mjs"], "plan_check": "docs/briefs/ink-card-lib-2.plan_check.md"}
---
# Goal
Batch 2 of the shared Ink card library (batch 1 = commit e79dce3: icons.tsx, cards.tsx, CardLibrary demo). Two parts:
1. Fix the batch-1 defects listed under "Carry-in fixes" (found by the post-merge audit and the planner's stills review).
2. Add 5 icons and 6 new card elements (DOC, MAP, TRANSFORM, SCALE, RING, GRID), plus a second demo composition `CardLibrary2` that shows every new piece, so the look can be judged from stills.

Same look target as batch 1: white paper, ONE idea per card, 1-4 words of hand lettering, the drawing IS the idea, flat colour fills inside a thick ink outline, one red/orange accent, slightly wobbly (never ruler-perfect), lots of empty paper. Videos A and B both place these from shot JSON, so every piece is a reusable element driven only by its JSON fields.

# Files
- EDIT `engine/ink/parts/icons.tsx` - add 5 icons to `IconName` and `DoodleIcon`; carry-in icon fixes.
- EDIT `engine/ink/parts/cards.tsx` - carry-in fixes; one component per new element.
- EDIT `engine/ink/parts/schema.ts` - ADDITIVE: 6 new element types in the El union.
- EDIT `engine/ink/parts/elements.tsx` - ADDITIVE: one case per new type in Element. Existing components unchanged (additive exports allowed).
- NEW `engine/ink/parts/cardlib/demo2.json` - the batch-2 demo (one Part).
- NEW `engine/ink/compositions/CardLibrary2.tsx` - plays demo2.json with the existing InkParts player, exports `CardLibrary2` + `CARD_LIBRARY2_FRAMES` (same pattern as CardLibrary.tsx, which is protected and stays as is).
- EDIT `engine/ink/Root.tsx` - register Composition id `CardLibrary2`, 1920x1080, 30 fps, durationInFrames={CARD_LIBRARY2_FRAMES}, one-line JSX style.
- `engine/ink/parts/cardlib/demo.json` - change ONLY if a carry-in fix needs it; its 30-shot structure stays (tests/ink/cardlib.test.mjs).
- tests/ink/cardlib.test.mjs and tests/ink/cardlib2.test.mjs exist and are PROTECTED: they are the contract. Make them pass; never edit them.
- Work only inside the repo. Do not touch anything else.

# Shared rules (unchanged from batch 1, all still apply)
- Frame fields: `at`, `crossAt` are ABSOLUTE timeline frames; `step`, `dur` are DURATIONS never reduced by shotF0. Element i of a staggered set starts locally at `(at - shotF0) + i * step`. Optional `at` defaults to shotF0. Reuse cards.tsx's `delay`/`progress`/`pop`/`smooth`/`Text`/`Draw` helpers.
- Every new element is SVG-type (inside the per-element `<svg>` + boil filter). Text = SVG `<text>`, `fontFamily={FONT}`, weight 700, uppercase, INK unless stated. InkParts.tsx is NOT edited (protected).
- Colours: existing `Color` names via `color()`; icon fills via `DOODLE` (no new hex anywhere). RED is the single accent per card unless a field says otherwise.
- Sizes: `LABEL = 70` stays the single size token, `SMALL = LABEL * 0.7`. Every layout/timing number this brief states is a named constant typed ONCE near the top of cards.tsx with a comment naming its meaning; card centre = `CX`/`CY`. One constant per MEANING: never reuse a constant because its value matches, never disguise a number as a fraction of an unrelated token. No bare numbers in JSX except 0/1/2 and the 200-unit icon box. Per-shot values in demo JSON are data.
- Hand feel: round caps/joins on every outline; no perfect rectangles or straight ruler lines (small corner wobble, slight bow); draw-on via `pathLength={1}` + dash offset.
- Validation: unknown icon name -> throw naming it; every invalid input listed per element -> descriptive Error.
- Timing budget: in the demo every animation finishes by shot-local frame 65; frames 66-89 are settled for stills.
- **SAME EFFORT ON EVERY PIECE (owner's top rule).** The 5 new icons match the 20 existing ones in stroke weight, wobble, highlight treatment and detail level; the 6 new elements match batch 1's finish. No placeholder, no "simple version for now", no generic shape reused with another label.

# Carry-in fixes (batch-1 defects; each one is required)
1. Easing constants: `EASE_POWER` is shared by the icon pop and the bignum count. Replace it with `POP_EASE` (pop rise exponent) and `COUNT_EASE` (bignum ease-out exponent), each its own constant. `EASE_POWER` must no longer exist.
2. Checklist marks: the tick path uses only `TICK_*` constants (+ `MARK_LEFT`); the X mark uses only its own `CROSS_MARK_*` constants (inset x, inset y, span x, span y - the current `BOX / 2` span becomes a named constant). No tick constant in the X path, no X constant in the tick path.
3. Split divider: rename `DIVIDER_CONTROL_Y` to `DIVIDER_CTRL_Y` with a comment saying it is the Bezier control point y of the upper divider stroke; the lower stroke's control point gets its own named constant (do not reuse DIVIDER_BOTTOM as a control point).
4. Quote marks: each rendered quote mark's bounding box is really `QUOTE_HEIGHT` (= LABEL * 2) tall at settle (check the path + any scale applied); keep the hook-shape x/y controls as separate constants.
5. `CROSS_NATIVE_END`: its comment must say it mirrors the native draw length of CrossElement in elements.tsx and that the two change together (the line must contain the words `change together`).
6. Colour override: on `tower` every main-body fill (legs, platform bands) goes through `base()`, so a `color` override recolours the whole tower; on `crown` the points and ball tips go through `base()` (jewels stay RED). In icons.tsx the tower case contains no `fill={DOODLE.brown}` and the crown case no `fill={DOODLE.yellow}`.
7. Wobble: `factory` and `hotel` windows are hand-drawn wobbly quads (paths with small corner drift), never `<rect>` or perfect squares.
8. Hero label: in demo shot 4 (tower hero, size 420, label FOR SALE) the label overlaps the tower base. Fix in HeroElement with a named gap constant so the label cap top sits at least `LABEL * 0.3` below the icon artwork's lowest point for every icon (apply to hero generally, not just this shot).
9. No unused constants: every UPPERCASE top-level `const` in cards.tsx is referenced at least once beyond its declaration.

# New icons (`icons.tsx`)
- `IconName` gains exactly these 5 (25 total, same single `'a' | 'b'` union): `chair, face, man, arrow, bentarrow`. Same 200x200 box, outline width rule, ONE PAPER highlight each, must read at 160 px:
  - `chair` - wooden chair, 3/4 view: seat, backrest with 2 slats, 4 legs (back legs shorter for depth) / wood grain stroke on the seat / brown.
  - `face` - plain honest face, front view, no mask: head oval, ears, neat hair cap, two dot eyes, small straight smile, nose hook / skin, INK hair.
  - `man` - small standing man in a suit, front view, arms at sides: head, body, legs, bowler hat / tie + 2 buttons / grey suit, skin head, INK hat.
  - `arrow` - thick straight hand-drawn arrow pointing right (shaft + triangular head) / one inner shading stroke along the shaft / grey.
  - `bentarrow` - thick hand-drawn arrow that starts straight then bends sharply up-right (one clear kink) / same shading stroke / orange (existing ORANGE constant).

# New elements (schema.ts + cards.tsx)
All positions are stage px. `Side = {icon: IconName, label?: string, color?: Color}` (batch 1 Side has a required label; declare a new `SlotIcon` type for these optional-label slots).

- `doc {t:'doc', x, y, w, h, kind: 'card' | 'memo' | 'certificate', title: string, lines: string[], at, step, rot?: number, mark?: {line: number, style: 'circle' | 'underline'}, redact?: number[], stamp?: string}` - a drawn paper document.
  - Paper: wobbly-cornered sheet centred on x,y, w x h, PAPER fill (a faint cream `DOODLE.cream` tint is allowed for certificate only), INK outline, rotated `rot` degrees (default 0), small drop shadow stroke on the right/bottom edge. Paper draws on (outline over 10 frames) at `at`.
  - Kind details: `card` - one thin hand rule under the title; `memo` - a solid INK letterhead band across the top with the word `MEMO` in PAPER inside it; `certificate` - a double hand-drawn border inset from the edge + a small RED seal circle with a ribbon at the bottom-right.
  - Title (LABEL) starts top-left inside the paper and TYPES ON letter by letter, `TYPE_STEP` frames per character (TYPE_STEP = 1), starting when the outline finishes. The title is NOT wrapped and NOT clipped: a title longer than the paper runs past the right edge (this is the joke of beat b25 - the title keeps writing and overflows).
  - Lines (SMALL) appear one by one under the title, line i fading in at title end + i*step. Throw if a line's estimated width (chars * SMALL * CHAR_WIDTH) exceeds the paper's inner width, if `lines` is empty, or if w/h are not positive finite.
  - `redact`: indices into `lines`; those lines draw as INK bars (bar length = the line's estimated width) that draw on left->right instead of text. Throw on an out-of-range or duplicate index.
  - `mark`: after its line appears, a RED hand mark draws on over 10 frames: `circle` = the existing scribbleEllipse around the line; `underline` = a bowed RED stroke under it. Throw on an out-of-range line or a redacted line.
  - `stamp`: after everything else, a RED rotated (-12 degrees) stamp - hand-drawn double box + the text in LABEL - pops (icon pop curve) over the paper's lower half.
- `map {t:'map', region: 'europe' | 'atlantic', from: {x, y, label}, to: {x, y, label}, at, dur, label?: string}` - doodle map with a route.
  - Coast: built-in hand-drawn closed coastline paths, `DOODLE.cream` land fill with INK outline, on white sea, filling roughly the card minus a top label band. `europe` = recognisable western/central Europe (Iberian peninsula, the Brittany bump, the Italian boot, Great Britain as a separate island, a Scandinavia hint top-right). `atlantic` = North America's east coast on the left edge and Europe's west coast (Iberia, France, Britain) on the right edge, open sea between, with 3 small wave strokes in the sea. Coast outline draws on over 12 frames from `at`.
  - Pins: the `pin` icon, size 120, positioned so the pin's TIP is exactly on the point (offset by the icon's tip position, named constant). `from` pin pops when the coast finishes; `to` pin pops when the route arrives. Each pin label SMALL beside its pin, fading in with it.
  - Route: a RED dashed arc from `from` to `to` (quadratic, bowing upward by `ROUTE_BOW` times the distance), revealed progressively from `from` to `to` over `dur` frames starting 4 frames after the from-pin (reveal via a mask or a second solid-dash trick; the dashes themselves never slide). Throw if dur is not a positive integer or from == to.
  - `label` (LABEL) centred in the top band, fades in after the to-pin.
- `transform {t:'transform', a: SlotIcon, b: SlotIcon, label?: string, at, step}` - A becomes B.
  - A (size 320) pops at x 480, y 460 at `at`; at `at + step` a RED cross over A (the exact CrossElement strokes, as `crossout` does) draws on over 10 frames while A dims to CROSS_DIM; at `at + 2*step` a thick hand-drawn INK arrow draws on over 10 frames from right of A to left of B; B (size 320) pops at x 1440, y 460 when the arrow ends. A/B labels (LABEL) under each icon fade in after its pop. `label` (LABEL, RED) centred below both, after B.
- `scale {t:'scale', left: SlotIcon, right: SlotIcon, heavy: 'left' | 'right', label?: string, at, dur}` - balance scale, heavier side drops.
  - Drawing: a wobbly base + upright post centred at CX, pivot near the top; a beam of fixed length centred on the pivot; at each beam end two short chain strokes in a V down to a shallow pan bowl; each pan hangs a fixed distance below its beam end and stays upright (translates with the beam end, never rotates). All INK outline, `DOODLE.brown` post/beam fill, `DOODLE.grey` pans.
  - Entrance: the whole scale draws on over 10 frames at `at`; left icon (size 220, resting on its pan) pops at `at + 10`, right at `at + 18`; from `at + 30` the beam tilts to `SCALE_TILT = 12` degrees toward the heavy side over `dur` frames (smooth), the pans following. Labels (SMALL) under the pans fade in with their icons; `label` (LABEL, RED) at the bottom after the tilt. Throw if dur is not a positive integer.
- `ring {t:'ring', x, y, r, icon: IconName, n, at, step, odd: {icon?: IconName, angle: number, label?: string}, label?: string}` - circle of N, one outside.
  - A hand-drawn INK ring circle (scribbleEllipse r x r) draws on over 10 frames at `at`; n icons sit evenly on the ring starting at the top (12 o'clock), size = min(2*PI*r/n * RING_FILL 0.7, 160); icon i pops at `at + 10 + i*step`. Then the odd icon (default = `icon`) pops outside the ring at distance `r * 1.6` from the centre at `angle` degrees (0 = right, clockwise), same size, and a RED scribbleEllipse circles it over 10 frames; `odd.label` SMALL under it. `label` (LABEL) below the ring after the red circle. Throw if n is not an integer in 3..12 or r is not positive finite.
- `grid {t:'grid', x, y, w, icon: IconName, cols, rows, odd: {index: number, icon: IconName}, at, step, label?: string}` - grid of copies, one different.
  - cols x rows icons centred on x,y; pitch = w/cols both ways; size = min(w/cols * GRID_FILL 0.8, 200). Icon i (row-major) pops at `at + i*step`; cell `odd.index` shows `odd.icon` instead. After the last pop, a RED scribbleEllipse circles the odd cell over 10 frames. `label` (LABEL) below the block after the circle. Throw if cols is not an integer in 2..6, rows not in 1..4, or odd.index outside 0..cols*rows-1.

# Demo (`cardlib/demo2.json` + CardLibrary2.tsx)
- One Part `{part: 'cardlib2', f0: 0, f1: 1350, shots: [...]}`: 15 contiguous half-open shots `[90*i, 90*(i+1))`, i = 0..14, each `bg: {card: true}`. Entries at shot.f0 + 6 unless stated. Every animation done by local frame 65.
  1. `doc` card: title "DEPUTY DIRECTOR GENERAL OF POSTS AND TELEGRAPHS" (overflows the paper), lines "MINISTRY OF POSTS", "PARIS 1925", w 900, h 420, rot -3.
  2. `doc` memo: 4 lines, lines 1 and 2 redacted, stamp "CONFIDENTIAL".
  3. `doc` certificate: title "DEATH CERTIFICATE", 3 lines incl. "APPRENTICE SALESMAN", mark circle on that line.
  4. `map` europe: from Paris to Vienna (pins placed on land at the cities' positions on the drawn outline), label "VIENNA".
  5. `map` atlantic: from the European coast to the American coast, label "AMERICA".
  6. `transform` tower -> chair, label "A SEAT".
  7. `transform` arrow -> bentarrow, label "SHIFT".
  8. `scale` left hotel (label "ROOM") heavy, right man (label "MAN"), label "ROOM FIRST".
  9. `ring` 8 hats, odd hat at angle 30, odd label "OUTSIDER".
  10. `grid` 4 x 3 masks, odd face at index 6, label "ONE HONEST MAN".
  11-15. One card per new icon in the order chair, face, man, arrow, bentarrow: that icon twice via `icon` elements, size 160 (left) and 360 (right), plus its name as a `words` label.
- `CARD_LIBRARY2_FRAMES` = the Part's f1 read from the JSON, same `as unknown as Part` boundary cast as CardLibrary.tsx. No audio. Preview entry `engine/ink/index.ts` with `--public-dir videos/pastly-life/01-eiffel-ink/assets`.

# Steps
1. Read cards.tsx, icons.tsx, schema.ts, elements.tsx (CrossElement, color), doodle.tsx (scribbleEllipse), InkParts.tsx, CardLibrary.tsx, Root.tsx, both tests.
2. Apply the 9 carry-in fixes.
3. Add the 5 icons, the 6 elements, the schema types, the Element cases, demo2.json, CardLibrary2.tsx, the Root line.
4. Run both gates and fix every failure in your files.

# Done when
- Both gates exit 0: `python tools/tsc_in_worktree.py` and `npm run ink:test` (includes protected tests/ink/cardlib.test.mjs and tests/ink/cardlib2.test.mjs).
- All 9 carry-in fixes done; 5 icons drawn to spec; 6 elements implemented to spec with their throws, no stub; demo2.json uses every one.
- Diffs to schema.ts, elements.tsx, Root.tsx additive only; protected files untouched; no `any`; ASCII-only source (escape non-ASCII like the em dash as \u2014).
- Work only inside the repo.
- Known traps (batch-1 audits failed on each): one constant per MEANING (no fade frames reused as a delay, no draw frames reused across elements unless the brief names one shared meaning); no fake fractions; SMALL stays `LABEL * 0.7`; every icon uses the shared PAPER highlight (no `highlight=''`); equal finish on the new icons (face has ears + hair + nose, man has hat + tie + buttons, chair has 4 legs with depth).
- (Planner checks after merge, not the builder: stills of every demo2 card at local frame 80 plus start/mid/end of each animation, and batch-1 shots 4, 7, 8 and the factory/hotel/tower/crown icon cards re-read for the fixes.)
