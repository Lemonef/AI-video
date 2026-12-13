---json
{"id":"ep04-voice-distance","type":"normal","risk":"low","repo":"D:/AI-video","gates":["python -m pytest -q -p no:cacheprovider tests/test_ep04_voice_match.py"],"protected":["tests/**","conftest.py","**/conftest.py","pytest.ini","pyproject.toml","engine/**","videos/**","tools/ink/ep04_voice_joints.py","tools/ink/ep04_voice_seam.py","tools/ink/ep04_build.py"],"context_files":["tools/ink/ep04_voice_match.py","tools/ink/ep04_voice_joints.py","tools/ink/ep04_mix.py","tests/test_ep04_voice_match.py"],"shared_context":[]}
---
# Goal
From 5:40 on the narrator of episode 4 sounds "like the same guy but far away" (owner). Measured cause: in the recording sessions after that point the bands that make a voice sound near (640 to 5000 Hz) are 3 to 4 dB weaker than in the session right before it, and single lines are softer. Give those sessions one fixed, smooth EQ curve that brings their average spectrum to the session before. No pitch shifting, no reverb, no compression.

# Files
- `tools/ink/ep04_voice_match.py` (edit, rewrite the body)
- `tools/ink/ep04_mix.py` (edit, one constant line)

# Steps
1. Read the two files, `ep04_voice_joints.py` (it offers `VO`, `read(path)`, `write(path, x, sr)`, `faded(x, sr)`) and the contract test. Never edit the test.
2. `ep04_voice_match.py`, numpy only, no ffmpeg:
   - Constants: `EDGES = [80, 160, 320, 640, 1250, 2500, 5000, 8000, 11500]` (8 bands), `MAX_EQ_DB = 4.5`, `TAPS = 1025`, `LEAVE = {'b17', 'b33'}` (a whisper and a sigh that are meant to sound different), `REFERENCE = 'act2'`, `TO_MATCH = ('seam', 'act3a', 'night', 'act3b')`, `SESSIONS` = act0 b1-b12, act1 b13-b28, act2 b29-b48, seam b49-b54, act3a b55-b59, night b60-b60e, act3b b61-b72, act4 b73-b84 (each a tuple of first and last beat id).
   - `spectrum(x, sr)`: share of each band in dB over the spoken parts: 40 ms Hann frames every 10 ms, keep frames louder than 20 % of the 95th percentile RMS, divide each frame's power spectrum (2048-point) by its own mean power, average, then 10*log10(band sum / sum of everything above 80 Hz). Returns a numpy array of 8 values.
   - `match_gains(target, have)`: `target - have`, limited to plus or minus MAX_EQ_DB.
   - `equalise(x, sr, gains)`: linear-phase FIR with TAPS taps. Gains are interpolated linearly in dB over log2 frequency between the geometric band centres (flat outside the first and last centre). Output is centred (no delay), has the same length and the same RMS as the input, and no sample above 32000.
   - `main()`: read every beat wav in the order of `VO / 'beats.json'` (key `beats`, each with `id`). The target is the median spectrum of the REFERENCE beats. Each session in TO_MATCH gets ONE curve from the median spectrum of its beats; beats in LEAVE are neither measured nor changed. The other sessions (act0, act1, act2, act4) keep today's gentle bass shelf: target bass 3.1 dB, at most 3 dB, 250 Hz, written as band gains `db / (1 + (centre / 250) ** 2)` through the same `equalise`. Bass = 10*log10(power 80-300 Hz / power 300-1000 Hz) as the existing `bass_of` does. Write the wavs with `faded` and `write`. Print one line per session: the 8 gains and what is left to the reference afterwards.
   - Module docstring: what it does, the owner's words "same guy but he far away or smt", the measured cause, and why there is no pitch shifting (it made the opening metallic on 2026-12-13). Say that it runs after `ep04_voice_joints.py --write`, which rewrites every wav from the clean takes.
3. `ep04_mix.py`: set `EVEN` to 0.95 and `EVEN_MAX` to 7 on the line that defines VOICE_LUFS, EVEN, EVEN_MAX, and update the comment: at 70 % the softer sessions still sounded further away.
4. Do not run the tools on the real recordings and do not commit any wav.

# Done when
The gate passes. Report the diff summary and the test output.
