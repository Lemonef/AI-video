"""Mix Ep05Full v2 picture and narration. Run ep05_build and ep05_music_fetch first."""
import io
import json
import shutil
import subprocess
import wave
import sys
from scipy.signal import resample_poly
from pathlib import Path

import numpy as np
from scipy.ndimage import maximum_filter1d, uniform_filter1d

from ep05_music_fetch import ROOT, EP, ASSETS

FF = shutil.which("ffmpeg") or ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
WORK = ROOT / ".build/ep05"
PREVIEW = EP / "draft/previews"
def _arg(flag, default):
    return sys.argv[sys.argv.index(flag)+1] if flag in sys.argv else default
# --raw / --out pick the picture cut and the mixed file (defaults: the v2 -> v3 pass).
RAW, OUT = (PREVIEW / _arg(flag, f"ep05_full_v{v}.mp4") for flag, v in (("--raw", 2), ("--out", 3)))
MASTER = WORK / "master.wav"
VOICE = json.loads((ROOT / "engine/ink/ep05/voice.json").read_text())
RATE, FPS, CHANNELS = 48000, 30, 2
TARGET, CEILING, AAC_MARGIN = -14, -1.5, 1.0
GLIDE = .4   # seconds a voice level change takes
VOICE_LEVEL, EVEN, MAX_GAIN = -16, .6, 7   # .95 was for separate takes; one acted take keeps its loud and soft
# Zen 12-21 "background music too loud": was -33 under speech and 5 dB louder in every pause.
BED, DUCK, GATE_EDGE = -39, 2, .25
CROSS, FINAL_FADE = 1.4, 4
LOOKAHEAD, RELEASE = .004, .060
PCM_SCALE = 32768
PROBES = (20, 260, 450)
WINDOW = 5
# First sentence, file, source offset, lift over bed LUFS
MUSIC = [
    (1, "mystery.mp3", 4, 2), (12, "tension.ogg", 0, 0),
    (31, "susp-strings.mp3", 5, 1), (41, "sad-war.mp3", 82, 1),
    (56, "dark1.mp3", 60, 1), (63, "cine-h.mp3", 29, 0),
    (70, "hope.mp3", 25, 1),
]
# Picture-clock spans where the music bed drops away: (start, end, dB): NO, the crickets, the two black screens.
DIPS = [(108.0, 110.2, -8), (141.0, 143.0, -14), (353.7, 355.3, -14), (365.9, 367.6, -14)]
DIP_EDGE = .15
NEW_CLOCK = ASSETS / "vo/one-take/carry.json"   # DIPS and HITS below are on the clock of cut v3; ep05_voice_take.py carries them over
POUR, SURF = "water-pour-0.ogg", "sea-waves-1.mp3"
# Picture clock, file, source offset, length, attack, release, LUFS
HITS = [
    (3.95, POUR, 2.65, 3.3, .06, .6, -27),
    (8.4, "slam_thud.wav", 0, .45, 0, .07, -25),
    # Treasure: lid flies open, then the "+1 WATER" pick-up
    (12.95, "whoosh.wav", 0, 0.45, .01, .08, -30),
    (13.72, "pop.wav", 0, .16, 0, .02, -29),
    (16.6, POUR, 3, 2.4, .08, .45, -31),
    # EmptyFull: helmet lands, battery fills
    (35.1, "slam_thud.wav", 0, .45, 0, .07, -29),
    (36.54, "whoosh.wav", 0, 0.45, .01, .08, -29),
    # HeatChart: first and last mule land; SideEye: second lamp, the mule wakes up
    (45.0, "slam_thud.wav", 0, .45, 0, .07, -31),
    (46.3, "slam_thud.wav", 0, .45, 0, .07, -31),
    (50.6, "slam_thud.wav", 0, .45, 0, .07, -31),
    (51.75, "donkey-0.mp3", 1.15, 1.35, .06, .28, -29),
    # FarWater: ripped apart, then the sun jumps up
    (57.5, "swish.wav", 0, .3, .01, .03, -30),
    (60.05, "pop.wav", 0, .16, 0, .02, -29),
    # SameSame, Seesaw (the see-saw tips), the word cards
    (71.23, "pop.wav", 0, .16, 0, .02, -29),
    (101.9, "slam_thud.wav", 0, .45, 0, .07, -34),
    (102.42, "slam_thud.wav", 0, .45, 0, .07, -34),
    (102.84, "slam_thud.wav", 0, .45, 0, .07, -33),
    (104.05, "slam_thud.wav", 0, .45, 0, .07, -26),
    (108.09, "slam_thud.wav", 0, .45, 0, .07, -25),
    (115.66, "slam_thud.wav", 0, .45, 0, .07, -31),
    # Elephants pile in
    (122.14, "slam_thud.wav", 0, .45, 0, .07, -29),
    (122.5, "slam_thud.wav", 0, .45, 0, .07, -29),
    (123.1, "slam_thud.wav", 0, .45, 0, .07, -28),
    (130.95, "slam_thud.wav", 0, .45, 0, .07, -26),
    # Crickets, ManyFew, slow applause
    (141.0, "night-insects-0.ogg", 3, 2.0, .1, .3, -27),
    (152.19, "slam_thud.wav", 0, .45, 0, .07, -28),
    (159.7, "crowd-cheer-1.ogg", 1.2, 2.1, .05, .4, -31),
    # Fork: shields drop; GuiltTrip: spears
    (169.05, "slam_thud.wav", 0, .45, 0, .07, -32),
    (172.45, "whoosh.wav", 0, .45, .01, .08, -29),
    (172.62, "slam_thud.wav", 0, .45, 0, .07, -28),
    (173.95, "ash-wind-1.mp3", 3, 5.2, .3, .8, -36),
    # PersiaTent folds, Staring, ThreeDays
    (181.2, "swish.wav", 0, .3, .01, .03, -32),
    (182.1, "swish.wav", 0, .3, .01, .03, -32),
    (182.9, "swish.wav", 0, .3, .01, .03, -32),
    (189.63, "slam_thud.wav", 0, .45, 0, .07, -29),
    (191.61, "tick.wav", 0, .1, 0, .02, -31),
    (194.42, "tick.wav", 0, .1, 0, .02, -30),
    (195.02, "tick.wav", 0, .1, 0, .02, -30),
    (195.5, "tick.wav", 0, .1, 0, .02, -30),
    (199.8, "crowd-cheer-0.ogg", 0, 2.2, .15, .45, -32),
    (203.4, "crowd-cheer-0.ogg", 2.5, 1.9, .16, .4, -33),
    # DontMove, Scoreboard, Gps
    (210.83, "pop.wav", 0, .16, 0, .02, -31),
    (211.11, "pop.wav", 0, .16, 0, .02, -31),
    (211.5, "pop.wav", 0, .16, 0, .02, -31),
    (218.9, "pop.wav", 0, .16, 0, .02, -30),
    (219.4, "pop.wav", 0, .16, 0, .02, -30),
    (219.9, "pop.wav", 0, .16, 0, .02, -30),
    (220.88, "slam_thud.wav", 0, .45, 0, .07, -27),
    (225.2, "whoosh.wav", 0, .45, .01, .08, -29),
    (225.78, "slam_thud.wav", 0, .45, 0, .07, -28),
    (227.95, "sea-waves-1.mp3", 2, 4.4, .4, .9, -36),
    (236.68, "pop.wav", 0, .16, 0, .02, -32),
    (239.45, "pop.wav", 0, .16, 0, .02, -32),
    (240.84, "pop.wav", 0, .16, 0, .02, -32),
    (243.38, "slam_thud.wav", 0, .45, 0, .07, -30),
    # TwoBrains
    (262.15, "slam_thud.wav", 0, .45, 0, .07, -29),
    (264.51, "slam_thud.wav", 0, .45, 0, .07, -28),
    (281.75, "sand-steps-1.mp3", 12, 2.9, .25, .5, -34),
    (289.0, "sand-steps-1.mp3", 30, 1.45, .1, .3, -34),
    # wagons smashed, the mules
    (296.02, "slam_thud.wav", 0, .45, 0, .07, -27),
    (300.43, "slam_thud.wav", 0, .45, 0, .07, -27),
    (301.05, "donkey-0.mp3", 4.95, 1.3, .05, .3, -33),
    (316.75, "night-insects-0.ogg", 8, 6.6, .4, .8, -37),
    (335.25, "ash-wind-1.mp3", 2, 3.9, .4, .9, -36),
    (351.9, "slam_thud.wav", 0, .45, 0, .07, -27),
    (355.45, "night-insects-0.ogg", 16, 3.5, .4, .6, -37),
    (359.1, "rumble-0.mp3", 20, 4.2, .6, .8, -35),
    (366, "rumble-0.mp3", 29.9, 6.5, .35, 2, -28),
    (366, "sea-waves-1.mp3", 13.4, 7, .32, 1.9, -26),
    (386.9, "ash-wind-1.mp3", 2, 2.7, .3, .6, -36),
    (389.9, "tick.wav", 0, .1, 0, .02, -34),
    (390.11, "tick.wav", 0, .1, 0, .02, -34),
    (390.35, "tick.wav", 0, .1, 0, .02, -34),
    (390.61, "tick.wav", 0, .1, 0, .02, -34),
    (390.89, "tick.wav", 0, .1, 0, .02, -34),
    (391.2, "tick.wav", 0, .1, 0, .02, -34),
    (391.53, "tick.wav", 0, .1, 0, .02, -34),
    (391.89, "tick.wav", 0, .1, 0, .02, -34),
    (392.27, "tick.wav", 0, .1, 0, .02, -34),
    (392.35, "pop.wav", 0, .16, 0, .02, -29),
    (396.55, "horses-0.ogg", 9, 2.4, .2, .7, -33),
    (398.2, "sea-waves-1.mp3", 4.6, 3.7, .4, .8, -32),
    (403.95, "sea-waves-1.mp3", 11, 5.8, .5, 1.2, -32),
    # the helmet comes, and is poured out
    (430.32, "whoosh.wav", 0, .45, .01, .08, -29),
    (430.75, "whoosh.wav", 0, .45, .01, .08, -30),
    (431.15, "whoosh.wav", 0, .45, .01, .08, -31),
    (438.75, "sand-steps-1.mp3", 44, 2.4, .15, .4, -34),
    (444.6, "water-pour-0.ogg", 2.7, 1.65, .06, .32, -26),
    (455.65, "water-pour-0.ogg", 3.1, 1.75, .1, .5, -30),
    (461.4, "sand-steps-1.mp3", 12, 3.2, .3, .7, -35),
    (479.45, "slam_thud.wav", 0, .45, 0, .07, -32),
    (480.8, "slam_thud.wav", 0, .45, 0, .07, -32),
    (482.7, "slam_thud.wav", 0, .45, 0, .07, -31),
    (499.4, "water-pour-0.ogg", 2.8, 4.2, .2, .9, -31),
]


def carry_sounds():
    """Cues land on the same words in the new voice; long ambience follows its picture, short hits keep their length."""
    old, new = zip(*json.loads(NEW_CLOCK.read_text()))
    now = lambda sec: round(float(np.interp(sec, old, new)), 3)
    DIPS[:] = [(now(a), now(b), db) for a, b, db in DIPS]
    HITS[:] = [(now(h[0]), *h[1:3], h[3] if h[3] < 1 else min(h[3], max(1, now(h[0] + h[3]) - now(h[0]))), *h[4:]) for h in HITS]


def ff(*args, data=None):
    run = subprocess.run([str(FF), "-hide_banner", "-nostats", "-y", *map(str, args)],
                         input=data, capture_output=True)
    if run.returncode:
        raise RuntimeError(run.stderr.decode(errors="replace")[-900:])
    return run


def decode(path, skip=0, duration=None):
    limit = ["-t", duration] if duration else []
    raw = ff("-ss", skip, "-i", path, *limit, "-vn", "-ac", CHANNELS,
             "-ar", RATE, "-f", "wav", "-").stdout
    with wave.open(io.BytesIO(raw)) as stream:
        return np.frombuffer(stream.readframes(stream.getnframes()), "<i2").reshape(-1, CHANNELS).astype("f") / PCM_SCALE


def pcm(x):
    return np.clip(x * PCM_SCALE, -PCM_SCALE, PCM_SCALE-1).astype("<i2").tobytes()


def measure(src):
    # Remotion's FFmpeg includes loudnorm's EBU R128 meter but no ebur128 filter.
    data = None
    args = ["-i", src]
    if isinstance(src, np.ndarray):
        if len(src) < RATE:
            src = np.tile(src, (1 + RATE // len(src), 1))
        data = pcm(src)
        args = ["-f", "s16le", "-ar", RATE, "-ac", CHANNELS, "-i", "-"]
    log = ff(*args, "-vn", "-af", "loudnorm=print_format=json", "-f", "null", "-", data=data).stderr
    stats = json.loads(log[log.rindex(b'{'):log.rindex(b'}')+1])
    return tuple(float(stats[k]) for k in ("input_i", "input_tp"))


def gain(db):
    return 10 ** (db / 20)


def at(sec):
    return round(sec * RATE)


def start(beat):
    return round(VOICE[f"b{beat}"]["start"] * FPS) / FPS


def place(bus, path, when, skip, length, attack, release, level):
    dest = bus[at(when):at(when+length)]
    x = decode(path, skip, length)[:len(dest)]
    if len(dest)-len(x) > RATE/FPS:
        raise ValueError(f"Short clip {path}")
    loud, peak = measure(x)
    if not np.isfinite(loud):
        raise ValueError(f"Silent clip {path}")
    x *= gain(level-loud)
    for edge, duration in ((x, attack), (x[::-1], release)):
        n = min(len(x), at(duration))
        edge[:n] *= np.sin(np.linspace(0, np.pi/2, n))[:, None] ** 2
    dest[:len(x)] += x


def main():
    carry_sounds()
    end = round(VOICE["fin"]["start"] * FPS) / FPS
    if "--until" in sys.argv:   # mix only the opening: --until <seconds>, the length of --raw
        end = min(end, round(float(_arg("--until", end)) * FPS) / FPS)
        for key in [k for k, row in VOICE.items() if row["start"] >= end]:
            del VOICE[key]
        MUSIC[:] = [m for m in MUSIC if f"b{m[0]}" in VOICE]
        DIPS[:] = [d for d in DIPS if d[1] <= end]
        HITS[:] = [h for h in HITS if h[0] + h[3] <= end]
    voice = decode(RAW)[:at(end)]
    if len(voice) != at(end):
        raise ValueError(f"Check {RAW.name} duration")
    gate = np.zeros(len(voice), dtype="f")
    # One take: neighbouring lines can touch, so the level glides (GLIDE s) instead of
    # stepping at a line start, which would be heard as a jump mid-sentence.
    level_curve = np.ones(len(voice), dtype="f")
    moves = []
    for key, row in VOICE.items():
        if not row["sec"]:
            continue
        left = at(start(int(key[1:])))
        right = left + at(row["sec"])
        move = float(np.clip(EVEN*(VOICE_LEVEL-measure(voice[left:right])[0]), -MAX_GAIN, MAX_GAIN))
        moves.append(move)
        level_curve[left:] = gain(move)   # holds until the next line starts
        gate[left:right] = 1
    voice *= uniform_filter1d(level_curve, at(GLIDE))[:, None]
    print("line level moves", [round(m, 1) for m in moves])
    print("Voice levelled", flush=True)
    beds = np.zeros_like(voice)
    for i, (beat, name, offset, lift) in enumerate(MUSIC):
        final = i == len(MUSIC)-1
        left = start(beat)
        right = end if final else start(MUSIC[i+1][0])+CROSS
        place(beds, ASSETS/"music"/name, left, offset, right-left,
              CROSS if i else .3, FINAL_FADE if final else CROSS, BED+DUCK+lift)
    beds *= gain(-DUCK*uniform_filter1d(gate, at(2*GATE_EDGE)))[:, None]
    for left, right, db in DIPS:
        shape = np.zeros(len(beds), dtype="f")
        shape[at(left):at(right)] = 1
        beds *= gain(db*uniform_filter1d(shape, at(2*DIP_EDGE)))[:, None]
    for sec in [p for p in PROBES if p + WINDOW <= end]:
        section = slice(at(sec), at(sec+WINDOW))
        vo, bed = (measure(x[section])[0] for x in (voice, beds))
        print(sec, vo, bed, "gap", round(vo-bed, 2), flush=True)
    gaps = {}
    for key, row in VOICE.items():
        if row["sec"] >= 1:
            section = slice(at(row["start"]), at(row["start"]+row["sec"]))
            gaps[key] = measure(voice[section])[0]-measure(beds[section])[0]
    print("music under voice, closest lines", sorted((round(g, 1), k) for k, g in gaps.items())[:6], flush=True)
    for when, name, *params in HITS:
        folder = WORK/"public/sfx" if name.endswith(".wav") else ASSETS/"sfx"
        place(beds, folder/name, when, *params)
    voice += beds
    del beds, gate
    # Leave headroom for the measurement PCM conversion, then normalize.
    voice *= .95 / np.max(np.abs(voice))
    voice *= gain(TARGET-measure(voice)[0])
    peak = maximum_filter1d(np.max(abs(voice), axis=1), at(RELEASE+2*LOOKAHEAD))
    reduction = np.minimum(1, gain(CEILING-AAC_MARGIN)/np.maximum(peak, 1e-8))
    voice *= uniform_filter1d(reduction, at(RELEASE))[:, None]
    finish(voice)


def finish(voice):
    # Correct the broad limiter's loudness loss with a short true-peak guard.
    oversample, block, pad = 4, at(10), at(.1)
    guard, margin = at(.006), .9   # AAC overshoots up to .75 dB
    for _ in range(3):   # the guard costs loudness, so level again until it holds
        measured = measure(voice)[0]
        voice *= gain(TARGET-measured)
        envelope = np.empty(len(voice), dtype="f")
        for first in range(0, len(voice), block):
            left = max(first-pad, 0)
            right = min(first+block, len(voice))
            hi = resample_poly(voice[left:right+pad], oversample, 1, axis=0)
            peaks = abs(hi).reshape(-1, oversample*CHANNELS).max(axis=1)
            envelope[first:right] = peaks[first-left:right-left]
        peak = maximum_filter1d(envelope, 2*guard)
        reduction = np.minimum(1, gain(CEILING-margin)/np.maximum(peak, 1e-8))
        voice *= uniform_filter1d(reduction, guard)[:, None]
        if abs(measure(voice)[0]-TARGET) < .1:
            break
    ff("-f", "s16le", "-ar", RATE, "-ac", CHANNELS, "-i", "-", MASTER, data=pcm(voice))
    print("master", measure(MASTER), flush=True)
    ff("-i", RAW, "-i", MASTER, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
       "-c:a", "aac", "-b:a", "256k", "-movflags", "+faststart", OUT)
    loud, peak = measure(OUT)
    print("AAC", loud, peak)
    if abs(loud-TARGET) > .2 or peak > CEILING:
        raise ValueError("Mastering gate failed")


if __name__ == "__main__":
    if "--finish-first-pass" in sys.argv:
        finish(decode(MASTER))
    else:
        main()
