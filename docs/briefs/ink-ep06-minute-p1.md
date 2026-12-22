---json
{"id": "ink-ep06-minute-p1", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "setup": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "tests/**", "docs/**", "engine/ink/Root.tsx", "engine/ink/index.ts", "engine/ink/ep04/**", "engine/ink/ep05/**", "engine/ink/parts/**", "engine/ink/rig/**", "engine/ink/compositions/**", "package.json", "package-lock.json", "tsconfig.json", "remotion.config.ts", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/**"], "context_files": ["videos/pastly-life/06-look-test/voice/v1_puck.json", "videos/pastly-life/06-look-test/refs/vector_try2.py", "videos/pastly-life/06-look-test/refs/vector_try2.png", "videos/pastly-life/06-look-test/flat_a.png", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_alexander.png", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png"], "plan_check": "docs/briefs/ink-ep06-minute-p1.plan_check.md"}
---
# Goal
Part 1 of a 1-minute animated comedy-history test in Remotion, drawn entirely as SVG in React. This 30-minute build is a look-and-acting test covering n1-s1 only, ending at a2.start. Build Alexander, the front soldier, one camp setup, the chart, suitcase and a reusable background crowd. Remaining shots are a later task, built by others on your puppets, so give the puppets a small clear API. The owner is choosing a new look for the channel. It must feel like a hand-made 2D cartoon in which stickmen ACT and argue, not like slides. Funny, clear on a phone, never stiff.

# Files (all new)
- `engine/ink/puppet/` : reusable puppets, no episode content (person parts, poses, faces, props).
- `engine/ink/ep06test/` : `index.ts` (own registerRoot), `root.tsx` (composition `Ep06Test`, 1920x1080, 30 fps), scenes.

`node_modules` is already linked in the checkout by the setup step; install nothing and add no .gitignore.

# Timing and sound
- Props `{take: string}`, default `v1_puck`. `calculateMetadata` fetches `staticFile(take + '.json')` and derives the length from it; the audio is `staticFile(take + '.mp3')`. Public dir = `videos/pastly-life/06-look-test/voice`.
- JSON: `lines[]` with `id`, `who` (N narrator, A Alexander, S front soldier, C Coenus), `text`, `start`, `end`, `words[] {w,t,e}` in seconds. No hard-coded absolute times. Resolve cues by line id and normalized word token plus occurrence index. Start each line's picture at line.start and hold until the next line.start; cover frame zero with the first picture. Clip mouth activity to that picture interval and treat overlapping word intervals as continuous speech. Other takes retain the same line ids and cue words. For this part the composition length ends at a2.start.
- Use a closed line plus four simple toothless open silhouettes: narrow, small oval, wide oval and round. During each word, cycle these using deterministic word-local timing, closing in genuine gaps. Hold each mouth shape 3 frames; start each word on an open shape and close on its last 2 frames; the shape order is seeded per word. This is stylized speech animation; phoneme alignment is not required. The narrator is never seen.

# Look
Start from the drawing method of `vector_try2.py` (each body part its own group) . Use `flat_a.png` for proportions, composition, silhouette clarity and expression only. Render clean vector fills, crisp flat shadow shapes and solid oval ground shadows. The written restrictions override the reference's texture, gradients and softness. Fix what was wrong in try 2: crowd floating up the sky, straight stiff limbs, empty place, plain costumes.
- Stickmen as on the two sheets: big plain round white head, dot eyes, simple mouth, never teeth, black line arms and legs with real elbows and knees (two-segment limbs), no gloves, no sandals.
- One even dark outline #1d1d1f on people and main props; background shapes thinner or none.
- Costumes carry the detail: Alexander = blond curls, white band, red cloak with gold clasp, ivory tunic with a gold trim line and belt, simple bronze breastplate. Soldiers = green tunic, brown strap and belt; vary them with 4-5 swappable extras (bronze helmet with crest, bandaged head, beard, headscarf, sleepy eyes).
- Shading: one darker flat tone on one side of each body and prop, plus a solid oval ground shadow. SVG linear gradients are allowed only on large background areas (sky, ground, tent wall).
- A real place: muddy brown river with a far green bank and a few tiny elephants on it, army camp with striped and plain tents, a cooking pot, spears stacked, a banner pole. Three depth layers; clean, not cluttered; the people always read first.
- Colours: sky #bfe3f2, ground #e9c98b, hill #d3ab6b, tents #f6ecd6, red #b5352f, green #6f8038, yellow #f5c21b, hair #f2cf7d, wood #8f6238, bronze #c08a3e, river #b08d5a, far bank #8fae5d and one darker tone of each. One token file.
- Forbidden: texture, grain, hatching, bitmaps, blur filters, storybook grading.
- On-screen text only: the name tag listed below. Use the font already used by the ink episodes.

# Movement
- Use restrained breathing, seeded blinks and occasional weight shifts outside deliberate holds. Nobody jitters.
- Define shoulder, elbow, wrist, hip, knee and ankle anchors. Attach held props to wrist transforms; detach only at an explicit release cue. During steps, keep the stance foot fixed in scene coordinates and move the body over it. Place rows back-to-front; each row further back is smaller and raised by less than half a head; feet may be hidden by the row in front; the top row's heads stay below the hill line, never against the sky. Only the front row gets full limbs; back rows are head plus tunic. Crowd members blink only, no breathing.
- Gestures have anticipation, overshoot and settle (Remotion `spring`/`interpolate` with easing). Arms move from the shoulder with bending elbows; walking uses real steps with planted feet. Alexander is big and fast, the soldier barely moves: that contrast is the comedy.
- Cut at the specified line and word cues. Short reactions may last under one second. Reuse established framings when the acting benefits. Punch-ins are optional, at most one per joke.
- Deterministic: only seeded `random()` from remotion.

# Shots (line id -> picture)
- n1: Alexander alone, large in frame, low horizon, lots of sky, chin up, fist on hip, cloak moving. No skew or perspective distortion. Name tag "ALEXANDER THE GREAT" pops on his name. On "lose" hard cut wide: the whole tired army (80+) stands behind him, staring.
- a1: Alexander on a crate beside a flip-chart. The page flip starts at a1.start and lands by "news", showing a map with a coast line; arms swing wide on "everybody"; he snaps a point at the chart on "going"; the red arrow draws on "further" and overshoots the paper edge. He holds the point until s1.
- s1: close on the front soldier, one eyebrow goes up. Yellow wheeled suitcase already packed beside him.

# Done when
- The gate passes. No file outside the two new folders is changed.
- Reserve the final ten minutes. Render at most 10 stills (`npx remotion still engine/ink/ep06test/index.ts Ep06Test <out> --frame=N --public-dir videos/pastly-life/06-look-test/voice`, output to a temp folder): one per framing (4), four across one gesture, two inside a spoken word. Fix observed defects, rerender only affected frames. Report checked frames and actual corrections.
- Report the puppet API in a few lines (component names, props, poses). Do not render the full video. Do not save pictures in the repo. Do not commit.
