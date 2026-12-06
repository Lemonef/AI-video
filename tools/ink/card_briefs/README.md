# Explain-card build scripts (proven on ep03 v3, 2026-12-06)

The scripts that built ep03 v3's 124 explain cards, kept as-is. For ep04, copy each `ep03_*` file to `ep04_*` and edit the constants at the top (episode dir, plan path, section ranges, plate ideas). Merging them into one script that takes the episode as an argument is an open TODO.

| File | What it does | Edit for a new episode |
|---|---|---|
| `ep03_make_plate_briefs.py` | Writes one Codex image brief per whole-card drawing: the Ink-flat style prompt (`BASE`), 3 Ink style reference frames, the `check_art` gate, and a plan-check file | `EP`, `REF`, `PLATES` (key -> (why, idea)) |
| `ep03_make_sticker_briefs.py` | Writes Codex sticker-sheet briefs (magenta sheets cut into single stickers) | sheet list + episode paths |
| `ep03_run_plates.sh` | Runs the plate briefs through `pipeline.py` one at a time, resetting the cooldown file before each | the key list + paths |
| `ep03_make_section_briefs.py` | Splits the card plan (`docs/briefs/ink-<ep>-cards.plan.md`) into 4 section build briefs, each gated on `--rows LO-HI` | `PLAN`, `SECTIONS`, gate script name |
| `card_contact_sheet.py` | Saves one frame per card shot (one with a `fmt` tag) from the render and tiles them 6 per row, with `index fmt` labels | the full.json and render paths (hard-coded to ep03) |

Order: plan table -> plates (parallel with the engine work) -> section jobs A-D -> whole-episode polish job -> render -> contact sheet -> fix -> re-render.
