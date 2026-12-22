---json
{"id": "ink-ep06-look-b", "type": "creative", "risk": "high", "repo": "D:/AI-video", "builders": ["codex"], "gates": ["python tools/tsc_in_worktree.py"], "protected": ["tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json", "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg", "videos/pastly-life/0[1-5]*/**", "videos/pastly-life/06-look-test/manifests/**"], "context_files": ["videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_alexander.png", "videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png"], "plan_check": "docs/briefs/ink-ep06-look-b.plan_check.md"}
---
# Goal
One test frame for a new, cleaner look of the history channel. The owner judged the old textured storybook scenes as 'AI slop'. The new frame must look designed by a person: flat, bold, few shapes, funny at first glance.

# Files
- NEW `videos/pastly-life/06-look-test/flat_b.py`
- NEW `videos/pastly-life/06-look-test/flat_b.svg`

# Steps
Draw the frame as real vector art, no image generation and no embedded bitmaps. `flat_b.py` (standard library only) writes `flat_b.svg`, viewBox 0 0 1920 1080. `python flat_b.py --check` rebuilds the drawing in memory, exits 1 unless it equals the saved SVG, parses as XML, has no <image>, <text>, <filter> or gradient, and holds at least 80 soldiers.
Look at the two people sheets first (videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_alexander.png, videos/pastly-life/05-alexander-ink/assets/ink/sheets/card_soldier.png) and copy that build closely: head size against body, tunic shape, curls, cloak, line weight, how elbows and knees bend.
Write one function per figure part (head, face with brow/eye/mouth settings, tunic, arm with elbow, leg, cloak, hair) and one `stickman(x, y, height, pose, face, costume, facing)` that puts them in named groups (`id="alexander-arm-front"` and so on), so each part can be animated later. Use smooth Bezier curves, round line caps and joins; heads are plain circles as on the sheets, but tunics, cloak, hair and limbs are curved paths, never rectangles. The crowd uses the same function with small seeded changes of head tilt, height (within 6%) and mouth.
Render the SVG to a PNG in a temp folder with any browser or converter available, look at it, and correct at least twice: overlaps, floating feet, hands that miss what they hold, stiff poses. Do not save the PNG in the repo. If nothing can render here, say so.

The joke of the shot: Alexander has just pitched MORE marching, and the whole army is done with him.
- Camera: straight-on, eye level, wide 16:9. Flat ground line at about 78% of the height.
- LEFT THIRD: Alexander, about 52% of frame height, on a low wooden crate, turned right, brows angry, mouth open, one arm pointing at a flip-chart on a wooden easel beside him.
- The flip-chart (modern office prop, the gag) shows a very simple map: one coast line and one fat red arrow that runs to the right, off the paper's edge.
- RIGHT HALF: one front soldier, about 46% of frame height, facing Alexander, arms crossed, flat unimpressed mouth, a modern bright-yellow wheeled suitcase standing packed next to him. He is the second thing the eye finds.
- BEHIND HIM: the army as one crowd, at least 80 identical-build soldiers in neat overlapping rows that get smaller toward the horizon, all with tired eyes, only heads and shoulders visible in the back rows.
- Behind everything: two or three plain cream tents and one low hill. Nothing else.
- EMPTY: unoccupied sky has no clouds or decorative marks; the ground between Alexander and the front soldier has no extra objects.

PEOPLE: exactly the simple stickmen of the two sheets: big plain round white heads, dot eyes, small line mouths (never teeth), thin black line arms and legs with no gloves and no sandals, plain tunic. Alexander has the blond curls, white band, red cloak and ivory tunic of his sheet; soldiers have the green tunic with one brown strap, bare round heads.

LOOK (this is what the test is about):
- Clean flat cartoon like a hand-made vector animation. Every shape is one solid fill plus at most ONE slightly darker flat shadow shape.
- One even dark outline (#1d1d1f) on people and main props, the same thickness everywhere. Background shapes have thinner outlines or none.
- Small palette, these colours and one darker tone of each: sky #bfe3f2, ground #e9c98b, hill #d3ab6b, tents #f6ecd6, Alexander red #b5352f and ivory, soldiers green #6f8038, suitcase yellow #f5c21b, hair blond #f2cf7d, wood and straps brown #8f6238, faces white.
- Strong contrast between people and background; the picture must read at phone size.
- One flat, slightly darker oval shadow (no blur) under each front figure and prop.
- FORBIDDEN: texture, paper grain, hatching, small rocks, grass tufts, foliage, wood grain, stitching, wrinkles, gradients on people, golden-hour glow, muted vintage or storybook grading, framing trees at the edges, mountains in rows.
No text, letters, numbers or logos anywhere, including the chart and suitcase.

# Done when
`python videos/pastly-life/06-look-test/flat_b.py --check` exits 0 (paste its output), the gate passes, and only the two listed files are new. Report which renderer was used and what was corrected. Work only inside the repo. Do not commit.
