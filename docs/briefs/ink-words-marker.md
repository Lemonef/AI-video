---json
{"id": "ink-words-marker", "type": "normal", "risk": "low", "builders": ["codex", "claude"], "repo": "D:/AI-video", "seed_files": ["videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json"], "gates": ["python -I tests/ink/words_marker_check.py", "python tools/tsc_in_worktree.py", "python -I tests/ink/cardtest_check.py"], "protected": ["videos/**", "tools/**", "tests/**", "docs/**", "engine/ink/parts/shots_ep02full/**", "engine/ink/parts/shots_ep03full/**", "engine/ink/parts/shots_ep02min1/**", "engine/shared/fonts/**", "package.json", "package-lock.json", "tsconfig.json"], "context_files": ["engine/ink/parts/schema.ts", "engine/ink/parts/elements.tsx", "engine/ink/compositions/InkParts.tsx", "engine/ink/parts/layouts/tokens.ts", "engine/compositions/ReferenceStudy/index.tsx"]}
---
# Goal
Big explain-card words (slam words, huge numbers) need a fat marker face like Ink-Explainer's; the current hand face is too thin. Add an opt-in font to the ink words element, and an opt-in clean plate (no vignette/dust) for whole-card explain drawings.

# Files
- `engine/ink/parts/schema.ts`: WordsEl gets an optional font?: 'marker'.
- `engine/ink/parts/elements.tsx` (and the Words component it uses, wherever it lives under engine/ink): when el.font === 'marker', render with the Anton family (normal weight, no synthetic bold, upper case, same size/colour/animation as today); otherwise exactly as today.
- `engine/ink/parts/schema.ts` + `engine/ink/compositions/InkParts.tsx`: the plate Background gets an optional clean?: boolean. When true the shot renders the plate on its own: no Vignette and no Dust layer (whole-card explain drawings must stay pure flat white, Ink style). Without clean everything renders exactly as today.
- Nothing else.

# Font source (read only)
Load load the Anton TTF in engine/shared/fonts (Anton-Regular.ttf) OFFLINE (import the ttf file through the bundler, or a FontFace from its imported url, and delay render until loaded, like the existing ink font if there is one). Never remotion google-fonts inside engine/ink.

# Rules
- Elements without font must render byte-for-byte as before; no episode output changes.
- No magic numbers: any new size/spacing derives from the existing tokens.

# Acceptance
tests/ink/words_marker_check.py (read it first) + tsc + the cardtest gate. Report the files changed.
