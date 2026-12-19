# Brief: ep05 (Alexander) sample briefs: character sheets + 3 scenes

Write `D:/AI-video/tools/ink/card_briefs/ep05_make_scene_briefs.py` and run it. It writes pipeline briefs (one per picture) for the stage-06 SAMPLES ONLY. Do not generate any images and do not commit.

## Read first
- The model to copy: `D:/AI-video/tools/ink/card_briefs/ep04_make_scene_briefs_v2.py`. Keep its LOOK/PEOPLE_CUE/BODY_CUE/SHOT approach, front-matter format, PROTECTED list pattern, manifest + plan_check file writing. But the plan_check file must say `VERDICT: PENDING` (not PASS). A separate review stamps it.
- Character sheet precedent: `D:/AI-video/videos/pastly-life/04-pompeii-ink/assets/ink/sheets/master_baker.png` (look at it) and any sheet brief under `04-pompeii-ink/script/briefs/`.
- Scene list and compositions: `D:/AI-video/docs/briefs/ink-ep05-shots.plan.md` (section "Scene list").
- Stage rules: `D:/second-brain/skills/pastly-explainer/stages/06-cards-scenes.md` and `.../reference/style.md`.
- Story: `D:/AI-video/videos/pastly-life/05-alexander-ink/script/ep05-script.md`.

## Pictures (5 briefs)
1. `sheet-alexander`: master character sheet, same format as master_baker.png. Stickman (plain white round head, no nose or hair, black limbs as in the baker sheet), red cloak, simple white diadem band, bronze Greek cuirass hint, sandals. Never on a horse.
2. `sheet-soldier`: "you", an ordinary Macedonian infantryman stickman. Round bronze-rimmed shield, short tunic, a flat leather waterskin on a strap, dusty sandals. Must read clearly different from Alexander at small size.
3. `s01-shield` (medium), 4. `s03-relay` (wide), 5. `s02-spill` (close): the 3 sample scenes with clearly different camera distances. Use the compositions from the plan's scene list, with SHOT entries giving the exact camera distance and figure sizes.

## Episode look
- Place: the Gedrosian desert (Makran coast, today's south Pakistan/Iran), 325 BC. Pale ochre sand, bare brown ridges, harsh white sun, heat haze. Night scenes are blue-violet with moonlight.
- STYLE MATCH images (outdoor, Zen-approved ep04 scenes): `D:/AI-video/videos/pastly-life/04-pompeii-ink/assets/ink/scenes_v2/s03-door-eruption.png` and `.../scenes_v2/s66-pliny-shore.png`. Copy the ink, shading and set richness, never the framing or the place.
- Scenes pass the matching sheet(s) as CHARACTER IDENTITY. The sheets do not exist yet: reference their future paths `videos/pastly-life/05-alexander-ink/assets/ink/sheets/master_alexander.png` / `master_soldier.png`. Scene briefs list the sheets in context_files, so they run after the sheets.
- The helmet: a bronze Greek helmet with cheek guards. The same object every time.
- Output folders: sheets go to `assets/ink/sheets/`, scenes to `assets/ink/scenes/`, all under `videos/pastly-life/05-alexander-ink/`. Briefs go to `05-alexander-ink/script/briefs/`, manifests to `05-alexander-ink/assets/ink/art_manifests/`. The PROTECTED list must protect ep01-ep04 folders, tools, engine, docs, tests and the ep05 script folder except `script/briefs/**`.

## Done =
- `python tools/ink/card_briefs/ep05_make_scene_briefs.py` from D:/AI-video exits 0 and prints `OK <id>` for 5 briefs. Each loads with `tools.pipeline.brief.load_brief`, which the ep04 script already imports.
- Report the 5 brief paths plus one full brief body pasted, so the reviewer can read it.
