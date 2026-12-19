# Round 3 (12-20): all 3 drawing jobs stopped with no PNG. Revise ep05_make_scene_briefs.py, then rerun it. Do not commit.

What the builders reported:
- Alexander sheet: both tries matched body, costume and all 42 cells, but the helmet "read as a bowl without recognizable cheek guards".
- s01: the soldier was drawn too large (scale), the texture was rougher than the refs, and the arms were white.
- s03: the runners came out at 45-48% instead of 28/25%, the helmet read as a bowl, and the texture was rougher.

Changes:
1. **Helmet prop reference.** Add `videos/pastly-life/05-alexander-ink/assets/thumbs_art/v1_T1_art.png` (Zen's approved thumbnail) to the references of the Alexander sheet, s02 and s03, labelled "HELMET PROP ONLY: copy the shape of the bronze helmet being poured (not the people, colours or Alexander's crested helmet)". The redo rule becomes "a helmet shaped like the thumbnail's poured helmet passes; small cheek guards are fine". Drop "recognizable folded cheek guards" as a reject reason.
2. **Body match in scenes.** In the scene people cue (BODY_CUE used by scenes), arms must match the soldier sheet: "thin white ink-outlined arms, thin solid black stick legs". The soldier sheet brief keeps its own wording (it is already drawn and committed).
3. **Scale tolerance.** Figure-height numbers are targets. Within ±10 percentage points passes. Over that is a redo. For s03, also say "small figures in a big landscape; the land fills most of the frame".
4. **Texture tolerance.** "Rougher than the refs" is a reject only if the image shows hatching, stipple or grain. Otherwise note it in the report.
5. **Keep the closest candidate.** If two tries both miss, save the closest one at the target path anyway, then report its flaws plainly. Claude judges it. Never stop with no file.
6. Keep everything else. Plan checks stay PENDING.
