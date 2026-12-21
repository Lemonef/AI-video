"""Write engine/ink/ep05/minute2.tsx .. minute9.tsx for cut v3 from one table; every cut time comes from the voice files.

Row = beat | first word of the cut ('' = beat start, word#2 = its second use) | picture | start view | end view.
A view is "x y zoom"; empty = whole picture. Cards take their own start from ep05_make_v3_card_briefs.cut().
Checks: scenes at most 2.0x and at most 3 uses, files exist, cuts in order. Run: python tools/ink/ep05_shots_v3.py"""
import pathlib
import sys
from collections import Counter

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / "card_briefs"))
import ep05_make_v3_card_briefs as cards  # noqa: E402

ROOT, LEAD = cards.ROOT, cards.LEAD
ART = ROOT / cards.EP / "assets/ink"
MAX_ZOOM, MAX_USES = 2.0, 3
WORDS_ON_BLACK = {"WHY?", "NO", "WE ARE NOT GOING", "Silence", "EndScreen"}
SAMPLES = {"ManyFew": "look", "TwoBrains": "", "WhoCarries": ""}
STARTS = {2: "b12", 3: "b20", 4: "b30", 5: "b39", 6: "b47", 7: "b57", 8: "b69", 9: "b81"}   # first beat of each minute file

TABLE = """
b12||s30-kingwalk|.5 .5 1|.5 .45 1.2
b12||SameSame
b13||s07-bowl|.5 .5 1.12|.5 .5 1
b13|so|s06-file|.25 .62 1.6|.78 .38 1.6
b14||alexander-portrait||.5 .5 1.1
b14|you're#2|alexander-victory||.5 .5 1.1
b15||beas-bank||.5 .5 1.1
b15|his|s13-king|.5 .5 1|.42 .42 1.12
b16||desert-meets-sea||.5 .5 1.1
b17||Seesaw
b18||s13-king|.3 .32 1.7|.32 .3 1.85
b18|no|NO
b19||beas-bend||.5 .5 1.1
b19||EightYears
b20||s31-farbank|.4 .5 1|.5 .46 1.3
b20||Elephants
b20|alexander|s12-bank|.5 .5 1|.45 .45 1.12
b21||s14-camp|.5 .5 1|.6 .48 1.2
b21|we're|WE ARE NOT GOING
b22||s15-council|.5 .5 1|.5 .55 1.12
b23||s15-council|.64 .62 1.75|.66 .6 1.95
b24||Crickets
b25||s16-coenus|.55 .5 1.05|.75 .36 1.4
b26||s16-coenus|.8 .3 1.7|.8 .27 1.9
b26||ManyFew
b26|the|s32-home|.5 .5 1|.36 .5 1.35
b27||ClapCry
b28||alexander-herm||.5 .5 1.1
b28||Fork
b28||GuiltTrip
b29||s17-tent|.78 .5 1.7|.8 .5 1.9
b30||PersiaTent
b31||s17-tent|.4 .6 1.35|.5 .5 1
b32||Staring
b33||ThreeDays
b33||Omen
b33|so|s18-cheers|.5 .5 1|.5 .48 1.1
b34||s18-cheers|.28 .45 1.6|.45 .45 1.6
b35||DontMove
b36||alexander-profile||.5 .5 1.1
b36||Scoreboard
b37||Gps
b38||s33-shipyard|.35 .55 1.35|.55 .48 1.1
b38|months|indus-downstream||.5 .5 1.1
b39||ThreeWays
b40||s34-locals|.5 .5 1|.38 .42 1.3
b40|the|s34-locals|.72 .5 1.5|.68 .5 1.3
b40||QueenCyrus
b41||TwoBrains
b42||BeatThem
b42||FeedShips
b43||OneWitness
b44||makran-escarpment||.5 .5 1.1
b44|what|s11-stride|.5 .5 1|.54 .46 1.12
b45||dune-slope||.5 .5 1.1
b45||MudSnow
b45|the#2|s35-deepsand|.5 .5 1|.4 .55 1.2
b45||Detour
b46||s19-cart|.4 .5 1.1|.28 .42 1.35
b47||WhoCarries
b48||s20-halter|.5 .5 1|.4 .4 1.25
b48||Ignore
b49||s21-alone|.36 .45 1.4|.5 .5 1
b50||s09-night|.5 .5 1|.5 .55 1.12
b50|so|s36-sleepers|.4 .55 1.1|.3 .68 1.5
b51||Dots
b52||s21-alone|.5 .5 1|.42 .48 1.1
b52|a|s37-lost|.5 .5 1|.62 .55 1.3
b52|arian|dune-sea||.5 .5 1.1
b53||s38-gulp|.5 .5 1|.5 .46 1.1
b53||CampShort
b54||DropWarning
b55||Silence
b56||s22-stream|.5 .5 1|.35 .55 1.3
b56|far|s39-storm-far|.5 .5 1|.35 .28 1.75
b57||Moon
b58||Silence
b59||StreamRiver
b60||s23-flood|.2 .56 1.6|.22 .56 1.5
b61||s23-flood|.6 .45 1.3|.66 .42 1.4
b62||s24-debris|.5 .5 1|.5 .5 1.08
b62|so|makran-wadi||.5 .5 1.1
b62|and|s24-debris|.4 .66 1.35|.36 .74 1.85
b63||s24-debris|.7 .48 1.5|.7 .48 1.65
b64||nushki-wind||.5 .5 1.1
b64|and|s40-guides|.5 .5 1|.55 .5 1.2
b65||LeftWheel
b65||SixLeft
b65|he#2|s41-six|.5 .5 1|.62 .58 1.25
b66||makran-coast||.5 .5 1.1
b66|he#2|s25-beach|.5 .5 1|.42 .52 1.1
b66||FreshWater
b67||s25-beach|.4 .35 1.4|.42 .4 1.2
b67|seven|s42-shore|.35 .5 1.2|.6 .55 1.05
b68||s44-out|.5 .5 1|.5 .4 1.15
b68||NoTotal
b69||ArrianPicks
b70||WhichDesert
b70||Rewind
b71||s11-stride|.6 .45 1.15|.5 .5 1
b71|you|makran-ridge||.5 .5 1.1
b72||s29-runners|.56 .55 1.35|.58 .56 1.6
b73||s03-relay|.62 .65 1.7|.63 .64 1.8
b74||s07-bowl|.5 .5 1.35|.5 .5 1.5
b75||s04-thanks|.68 .5 1.5|.66 .48 1.4
b76||s04-thanks|.5 .5 1.02|.52 .47 1.12
b77||s45-pour-front|.5 .5 1|.52 .5 1.08
b78||s05-faces|.42 .42 1.15|.4 .4 1.25
b79||s27-divide|.5 .5 1|.42 .45 1.12
b79||Gap
b80||s45-pour-front|.6 .6 1.5|.5 .5 1
b80|and|s43-they-see|.5 .45 1.12|.5 .5 1
b80|he's|s30-kingwalk|.5 .5 1.15|.5 .45 1.4
b81||s12-bank|.35 .45 1.25|.5 .5 1
b81||MyRead
b81|after|s06-file|.5 .5 1.15|.5 .5 1
b82||Verdict
b83||s08-supper|.5 .5 1.08|.45 .52 1.3
b83|he|s20-halter|.48 .36 1.5|.48 .33 1.7
b84||Shadow
b85||s01-shield|.5 .5 1|.42 .42 1.2
b85|throat|s10-skin|.5 .4 1.25|.52 .34 1.6
b85|and|s45-pour-front|.45 .32 1.4|.5 .38 1.3
b85|tipping|s02-spill|.5 .5 1.05|.44 .62 1.35
b86||s27-divide|.45 .45 1.2|.5 .5 1
b87||s26-choice|.5 .5 1|.42 .48 1.12
b87|if|s46-your-hands|.5 .5 1|.5 .5 1.05
b88||s46-your-hands|.5 .55 1.08|.5 .62 1.3
end||EndScreen
"""


def when(beat, word, name):
    if beat == "end":
        return cards.VOICE["end"]["start"]
    if name in cards.CARDS:
        return cards.cut(name)[0]
    word = word or SAMPLES.get(name, "")
    base = cards.VOICE[beat]["start"]
    if not word:
        return base
    word, _, nth = word.partition("#")
    raw = cards.WORDS[beat]
    said = [(w.get("word") or w.get("w") or w.get("text"), w.get("start", w.get("s", 0))) if isinstance(w, dict) else tuple(w[:2])
            for w in (raw["words"] if isinstance(raw, dict) else raw)]
    return base + [s for w, s in said if w == word][int(nth or 1) - 1] - LEAD


def view(text):
    return "[" + ", ".join(f"{float(v):g}" for v in (text or ".5 .5 1").split()) + "]"


def main():
    rows, uses, bad = [], Counter(), []
    for line in TABLE.strip().splitlines():
        beat, word, name, start, end = (line.split("|") + ["", ""])[:5]
        scene, photo = ART / f"scenes/{name}.png", ART / f"photos/{name}.jpg"
        if name[0] == "s" and name[1].isdigit():
            uses[name] += 1
            if not scene.exists():
                bad.append(f"no file {name}")
            if any(float(v.split()[2]) > MAX_ZOOM for v in (start, end) if v):
                bad.append(f"zoom {line}")
        elif name not in cards.CARDS and name not in SAMPLES and name not in WORDS_ON_BLACK and not photo.exists():
            bad.append(f"no file {name}")
        rows.append((when(beat, word, name), beat, name, start, end))
    bad += [f"order: {a[2]} {a[0]:.2f} -> {b[2]} {b[0]:.2f}" for a, b in zip(rows, rows[1:]) if b[0] - a[0] < .6]
    bad += [f"{n} used {k} times" for n, k in uses.items() if k > MAX_USES]
    minutes = sorted(STARTS)
    first = {m: next(i for i, r in enumerate(rows) if r[1] == STARTS[m]) for m in minutes}
    for m in minutes:
        part = rows[first[m]:first.get(m + 1, len(rows))]
        body = "\n".join(f"  [{sec:.2f}, '{name}', {view(a)}" + (f", {view(b)}" if b else "") + f"],   // {beat}" for sec, beat, name, a, b in part)
        (ROOT / f"engine/ink/ep05/minute{m}.tsx").write_text(
            "import type {Shot} from './kit';\n\n// Cut v3, written by tools/ink/ep05_shots_v3.py; edit its table, not this file.\n"
            f"export const MINUTE{m}: Shot[] = [\n{body}\n];\n", encoding="utf-8", newline="\n")
    long = [(round(b[0] - a[0], 1), a[2]) for a, b in zip(rows, rows[1:]) if b[0] - a[0] > 6 and a[2] not in cards.CARDS]
    print(len(rows), "shots; long stills:", long)
    sys.exit("FAIL\n" + "\n".join(bad) if bad else 0)


if __name__ == "__main__":
    main()
