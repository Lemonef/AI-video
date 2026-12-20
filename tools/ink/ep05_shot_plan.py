"""Generate the Alexander picture list. Run python tools/ink/ep05_shot_plan.py."""
from collections import Counter
from itertools import groupby
from pathlib import Path
import re
import wave

ROOT = Path(__file__).resolve().parents[2]
VO = ROOT / "videos/pastly-life/05-alexander-ink/assets/vo"
OUT = ROOT / "docs/briefs/ink-ep05-shots.plan.md"
WORDS_PER_SHOT = 9
GAP = 0.3
KINDS = dict(S="scene", P="photo", E="explain", I="interrupt", W="words")

COMPOSITIONS = {
    "s28-stain": "Water splashes around the black pebble beneath the pouring helmet.",
    "s01-shield": "You sag over your round shield, swallowing.",
    "s02-spill": "Alexander tips the helmet. A thread of water hits the pebble in front of his sandals.",
    "s03-relay": "Two runners hurry from a wet rock seam with the helmet between them.",
    "s04-thanks": "Alexander bows as he takes the helmet from both runners.",
    "s05-faces": "Three neighbours look up with new resolve above their shield rims.",
    "s06-file": "A line of raised shields trails Alexander on foot beneath a sunlit ridge.",
    "s07-bowl": "Four hands cradle the full helmet, cheek guards up, sun reflected inside.",
    "s08-supper": "You eye a bowl of meat beside a live mule and an empty halter.",
    "s09-night": "Moonlit file recedes past a sleeping straggler between ridges.",
    "s10-skin": "You squeeze a flat skin above your mouth.",
    "s11-stride": "Alexander walks beside you, sandals equally buried, both lips cracked.",
    "s12-bank": "Grounded shields block the ford behind you. Fields across the bend.",
    "s13-king": "Alexander studies the front rank, arm still pointing across the river.",
    "s14-camp": "You mend a strap beside a pot and grounded packs by the river.",
    "s15-council": "Through the tent flap Alexander extends a palm to five silent officers.",
    "s16-coenus": "Grey-haired Coenus stands beside an officer gripping a cup.",
    "s17-tent": "Beyond your fire an officer waits outside the tied royal tent.",
    "s18-cheers": "Two men embrace beside you, wet cheeks and palms raised toward the tent.",
    "s19-cart": "The file detours around a sunken cart with split spokes and a sick passenger.",
    "s20-halter": "Alexander looks sideways past the abandoned mule halter.",
    "s21-alone": "A man sits beside fading prints on an empty dune.",
    "s22-stream": "You fill a skin by the tent while a companion sets a peg below a ridge.",
    "s23-flood": "You flee uphill with another man as black water tears through tent ropes.",
    "s24-debris": "Torn rope, full skin and two sizes of sandal in flattened reeds.",
    "s25-beach": "Alexander crouches on beach gravel. Fresh water wells up where he scrapes as five scouts watch.",
    "s26-choice": "Over your shoulder, the full helmet rests in your hands above your shield.",
    "s27-divide": "Inland desert. Alexander holds the helmet at chest height below his lips opposite seven dry faces.",
}

# Beat | kind | background or file | picture | state
# For scenes, the first two words give distance and visible human count.
PLAN = """
b1|S|s01-shield|medium 1 Push from shield to throat.|new
b1|S|s02-spill|close 1 Tilt down with the falling thread.|new
b2|W|black|WHY?|new
b3|S|s03-relay|wide 2 Crop the wet seam.|new
b3|S|s03-relay|wide 2 Pan along their running legs to the bronze.|same
b4|S|s04-thanks|medium 3 Push toward the bow.|new
b4|S|s02-spill|close 1 Pull back from wrists to sandals.|same
b5|S|s01-shield|medium 1 Slow push from the shield to your swallow.|same
b6|S|s05-faces|close 3 Crop the nearest bright eyes.|new
b6|E|cream|Plain stickman Arrian with a scroll; tags: wrote it ~450 years later, from men who were there.|new
b6|S|s06-file|wide 8 Sweep along raised shields.|new
b7|S|s28-stain|close 0 Macro crop of darkening sand.|new
b8|S|s06-file|wide 8 Push through the raised shields to the leader.|same
b8|P|makran-basin|Gedrosia today. Makran desert basin framed by bare ridges.|source
b9|S|s08-supper|medium 3 Pan from mule to spare halter.|new
b9|P|greek-bowl|Classical Greek black-glaze bowl, museum object. Push into the empty interior.|source
b10|S|s08-supper|medium 3 Snap crop to your sideways glance at the live mule.|same
b11|S|s09-night|wide 7 Pan along moonlit shields, upper two thirds only (sleeper stays out of crop).|new
b11|S|s10-skin|close 1 Push toward the flattened seams.|new
b11|P|makran-dawn|Makran foothills at sunrise, light catching the upper folds.|source
b11|S|s06-file|wide 8 Track the front rank under the climbing sun.|same
b12|S|s11-stride|medium 2 Pull back from cloak to both walkers.|new
b12|S|s11-stride|medium 2 Crop matching sandal furrows.|same
b13|S|s07-bowl|close 2 Push toward the unreachable water.|new
b13|S|s06-file|wide 8 Zoom through the file toward red.|same
b14|P|alexander-portrait|Lysimachus tetradrachm, Alexander portrait side. Rake across the diadem.|source
b14|P|alexander-victory|Alexander elephant medallion, Nike crowning the king. Crop to the wreath.|source
b15|P|beas-bank|Hyphasis today, the Beas River in Punjab seen from the near bank.|source
b15|S|s12-bank|wide 7 Pan down the shield barrier.|new
b15|S|s13-king|close 1 Tilt from pointing arm to set jaw.|new
b16|P|makran-track|Gedrosia caravan track winding west through the Makran hills.|source
b17|S|s12-bank|wide 7 Crop your planted feet.|same
b17|S|s13-king|close 1 Push into his searching eyes.|same
b18|W|black|NO|new
b19|P|beas-bend|Wide Beas meander, Punjab. Follow the near bank upstream.|source
b19|S|s14-camp|medium 3 Crop your frayed strap.|new
b20|S|s12-bank|wide 7 Pan across distant fields.|same
b20|S|s14-camp|medium 3 Slide from pot to talking neighbours.|same
b20|S|s13-king|close 1 Follow his arm toward the far bank.|same
b21|S|s14-camp|medium 3 Pull back to all three packs.|same
b21|W|black|WE ARE NOT GOING|new
b22|S|s15-council|wide 6 Push through the flap.|new
b22|S|s15-council|wide 6 Crop the open palm.|same
b23|S|s16-coenus|medium 2 Crop the seated officer looking down.|new
b24|S|s15-council|wide 6 Pan across silent officers.|same
b25|S|s16-coenus|medium 2 Tilt up to Coenus.|same
b26|E|white|A long row of shields stretches beyond the edge on set out.|new
b26|E|white|Most shields fade to outlines on few. Keep the spacing, no tally.|new
b26|E|cream|Through a doorway an older couple, a wife and child turn toward us.|new
b26|S|s16-coenus|medium 2 Push into his steady gaze.|same
b27|E|white|Two clapping hands separate to reveal a tear on one cheek.|new
b28|P|alexander-herm|Azara herm of Alexander, tight crop on brow and eyes.|source
b28|E|white|Advance a lone red arrow toward the ford on the next sunrise.|new
b28|E|cream|Fork the arrow. Grey shields can turn home freely.|new
b28|E|sand|Ring the lone red tip with enemy spears inside a family doorway.|new
b29|S|s17-tent|wide 4 Push past your fire toward the tent.|new
b29|S|s17-tent|wide 4 Tight crop of the knot beside the officer.|same
b30|I|ochre|A vast Persian conquest map folds down into one tiny shut tent. Hold.|new
b31|S|s14-camp|medium 3 Crop the unbroken rhythm of your stitching.|same
b32|S|s17-tent|wide 4 Pull back down the empty lane.|same
b33|E|white|Three sun arcs accumulate over the same tied flap on three days.|new
b33|E|cream|A sacrificial bowl blocks the crossing arrow as the signs turn bad.|new
b33|E|white|Reverse the column away from the river on turning back.|new
b34|S|s18-cheers|medium 3 Tilt from embrace to tears.|new
b35|S|s12-bank|wide 7 Pull wide from the first shield to the whole line.|same
b35|E|white|A crown slides back from a fixed row of shields.|new
b36|S|s18-cheers|medium 3 Pan across raised palms toward the flap.|same
b36|P|alexander-profile|Alexander the Great, marble head from the Pergamon tradition, profile view.|source
b37|E|sand|Trace the return route from the Beas to the dry coastal strip.|new
b38|E|white|Planks assemble into a hull. Month marks tick down the river.|new
b38|P|indus-downstream|Indus River downstream view, long winding channels toward the delta.|source
b39|E|white|Draw the river spine. Split a troop column at the fork.|new
b39|E|white|An elephant takes the inland fork.|new
b39|E|white|Extend the same river to the sea. A ship peels offshore.|new
b39|E|sand|Track a red cloak west along the coastal strip. Gedrosia fills the frame.|new
b39|E|sand|Drop your round shield on the third route and fade the other two.|new
b40|P|makran-escarpment|Makran coastal escarpment seen from below, track dwarfed by cliffs.|source
b40|E|white|Nearchus beside a ship. A dotted speech line leads to a crown.|new
b40|E|white|Inside his account a queen emerges beside twenty marks in two ranks.|new
b40|E|white|Add Cyrus below her with seven equal marks, same baseline scale.|new
b41|I|red|Seven marks loom over your tiny shield. You recoil.|new
b41|I|yellow|Flip the same seven into stepping stones. Red cloak starts across.|new
b42|E|white|From the admiral's ship a dotted thought points past both crowns.|new
b42|E|sea blue|Tilt down to a cutaway of grain sacks beside a coastal path.|new
b42|E|sea blue|Slide one sack along a dotted supply arrow to a waiting ship.|new
b43|E|white|Shrink the whole account into one speech bubble above Nearchus.|new
b43|E|white|Pull back to the vacant space opposite him. No second witness.|new
b44|E|sand|Sixty days spans a long trail. One pair of prints falls behind.|new
b44|S|s21-alone|medium 1 Pull back from the seated figure.|new
b45|P|makran-sand|Makran dune slip face, tight detail of loose sand cascading.|source
b45|E|cream|Compare a sandal sinking into sand, mud and fresh snow at equal depth.|new
b45|S|s19-cart|wide 5 Crop the buried hub.|new
b45|E|sand|Trace the winding detour around the stalled wheel.|new
b46|S|s19-cart|wide 5 Snap tight on splintered spokes.|same
b47|E|white|Remove the cart beneath a litter. Leave its passenger suspended.|new
b47|S|s08-supper|medium 3 Crop the unused halter beside the bowl.|same
b48|S|s20-halter|close 1 Pan from leather to the king.|new
b48|S|s20-halter|close 1 Tight crop on averted eyes.|same
b49|S|s21-alone|medium 1 Crop the space beside his empty hands.|same
b50|S|s09-night|wide 7 Track the moonlit column backward.|same
b50|S|s09-night|wide 7 Tilt down to the sleeper.|same
b51|E|navy|A thin white file keeps moving toward a distant blue dot.|new
b52|S|s21-alone|medium 1 Pan from the man to the last tracks.|same
b52|E|sand|Branch a few footprints back into the file. Let the others fade.|new
b52|P|makran-dunes|Makran dune crests rolling like waves to the horizon.|source
b53|P|makran-pool|Rock pool in a Makran wadi, water filling the lower edge.|source
b53|E|white|Water rises too quickly inside a cup. Cut to stillness at the brim.|new
b53|E|cream|Stop the tent symbol well short of the blue pool. Hold the gap.|new
b54|E|white|Isolate one blue drop over the now empty cup.|new
b55|W|black|Black only. Hold through the breath.|new
b56|S|s22-stream|wide 2 Pan along the narrow bank.|new
b56|S|s22-stream|wide 2 Crop your filling skin.|same
b56|P|makran-ridge|Makran watershed from the valley floor, upper slopes hidden.|source
b57|E|navy|A moon hangs above a tiny unlit tent. Hold.|new
b58|W|black|Black only. The roar fills the cut.|new
b59|E|navy|The thin blue stream expands across both banks in plan view.|new
b60|S|s23-flood|medium 2 Crop the snapped rope whipping in the floodwater.|new
b61|S|s23-flood|medium 2 Pan uphill toward your shield and spear.|same
b62|P|makran-wadi|Dry Makran flood channel with fresh scour lines.|source
b62|E|cream|Fade the remaining pack animals from the baggage line. Leave only the tether.|new
b62|S|s24-debris|close 0 Crop the two sandals together.|new
b63|S|s24-debris|close 0 Push toward the trapped skin.|same
b64|P|makran-drift|Wind streaks crossing sand in the Makran desert, filling a trail.|source
b64|E|sand|Erase the last dotted trail beneath two stationary guide marks.|new
b65|E|white|Turn a red arrow left from the lost column.|new
b65|E|sand|Drop successive tack marks along the scouting trail.|new
b65|S|s11-stride|medium 2 Track the two pairs of sandals pressing ahead.|same
b66|P|makran-coast|Makran coast, Arabian Sea opening beyond a gravel beach.|source
b66|S|s25-beach|wide 6 Tilt down to fresh water welling up between his scraping fingers.|new
b67|E|white|Double the scout track back to the waiting shields.|new
b67|S|s25-beach|wide 6 Crop the water in the gravel hollow, keeping faces out.|same
b68|P|makran-exit|Western Makran coastal plain opening beyond the last ridge.|source
b68|E|cream|Let the file dissolve before a total can form.|new
b69|P|arrian-profile|Second view of the identified Arrian bust, side light on the profile.|source
b69|S|s07-bowl|close 2 Full frame on the bronze contour.|same
b70|S|s03-relay|wide 2 Far ridges in the haze above the pass at right.|same
b70|S|s04-thanks|medium 3 Crop out all landmarks around the exchange.|same
b70|S|s01-shield|medium 1 Your knuckles at the shield edge.|same
b71|S|s10-skin|close 1 Dry mouth beneath the limp spout.|same
b72|S|s03-relay|wide 2 Slow push toward the two runners.|same
b73|S|s07-bowl|close 2 Tight on the paired cheek guards.|same
b74|S|s07-bowl|close 2 Extreme detail of white glint on the water.|same
b75|S|s04-thanks|medium 3 Hands side by side on the rim at the handoff.|same
b76|S|s04-thanks|medium 3 His lowered forehead beneath the diadem.|same
b77|S|s02-spill|close 1 Full vertical from rim to splash.|same
b78|S|s05-faces|close 3 Centre the neighbour lifting his chin.|same
b79|S|s27-divide|medium 8 Imagined (grade cue). Tight crop to suggest the rim just shy of his lips.|new
b79|S|s27-divide|medium 8 Imagined (grade cue). Reveal the gap to the seven thirsty men.|same
b80|S|s02-spill|close 1 Wrists turning the helmet outward.|same
b80|S|s05-faces|close 3 Three gazes converging off frame.|same
b80|S|s11-stride|medium 2 Cracked lips beneath the diadem.|same
b81|S|s12-bank|wide 7 River line framed like the watchers.|same
b81|S|s13-king|close 1 His eyes above the blurred ford.|same
b81|S|s11-stride|medium 2 Your next step beside his.|same
b82|P|arrian-detail|Identified Arrian bust, frontal detail on the attribution.|source
b82|S|s06-file|wide 8 Red cloak above the weary column.|same
b82|S|s04-thanks|medium 3 His hands around the level rim.|same
b82|S|s15-council|wide 6 Pan from his open palm to the silent officers.|same
b83|S|s20-halter|close 1 From the leather loop to his averted eye.|same
b83|S|s05-faces|close 3 Isolate the farthest witness.|same
b84|S|s27-divide|medium 8 Imagined (grade cue). Glint between mouth and water.|same
b85|S|s03-relay|wide 2 The two runners, split rock at left.|same
b85|S|s01-shield|medium 1 Opening swallow framed tighter.|same
b85|S|s28-stain|close 0 Black pebble at the instant of impact.|same
b86|S|s27-divide|medium 8 Imagined (grade cue). Profile facing the silent rank.|same
b87|S|s26-choice|medium 1 Full shoulder view with bowl extended toward you.|new
b88|S|s26-choice|close 1 Fill the frame with your thumbs and the untouched water. Hold.|same
"""

# First word of each new picture (1-based) where the delivery sets the cut.
CUTS = {1: [10], 6: [5, 11], 8: [9], 15: [10, 19], 26: [11, 19, 27],
        39: [12, 18, 23, 30], 40: [5, 17, 29], 41: [8], 56: [7, 13],
        65: [8, 21], 70: [9, 19], 81: [12, 19], 82: [7, 8, 9],
        85: [8, 18]}


def duration(path, count):
    if path.exists():
        try:
            with wave.open(str(path), "rb") as wav:
                if wav.getnframes():
                    return wav.getnframes() / wav.getframerate(), False
        except (EOFError, wave.Error):
            pass  # recording header may still be incomplete
    return count * 60 / 150, True


def clock(t):
    minutes, tenths = divmod(round(t * 10), 600)
    return f"{minutes}:{tenths / 10:04.1f}"


def main(vo=VO, out=OUT):
    beats = re.findall(r"^b(\d+) +(.+)$", (vo / "script_vo.md").read_text(encoding="utf-8-sig"), re.M)
    rows = [line.split("|") for line in PLAN.strip().splitlines()]
    groups = [(key, list(g)) for key, g in groupby(rows, lambda r: r[0])]
    assert [key for key, _ in groups] == ["b" + n for n, _ in beats] == [f"b{i}" for i in range(1, 89)]
    scenes, photos, table, missing, early = [], [], [], [], []
    counts, uses = Counter(), Counter()
    playback = []
    now = 0
    for (num, text), (beat, shots) in zip(beats, groups):
        n, words = int(num), text.split()
        length, estimated = duration(vo / f"{beat}.wav", len(words))
        if estimated:
            missing.append(beat)
        k = len(shots)
        assert k >= max(1, round(len(words) / WORDS_PER_SHOT) - 1)
        if 72 <= n <= 78:
            assert k == 1
        cuts = [0] + ([i - 1 for i in CUTS[n]] if n in CUTS else
                      [round(len(words) * i / k) for i in range(1, k)]) + [len(words)]
        assert len(cuts) == k + 1 and cuts == sorted(set(cuts)), beat
        for (_, kind, file, view, state), a, b in zip(shots, cuts, cuts[1:]):
            t = now + length * a / len(words)
            sec = length * (b - a) / len(words)
            if kind in "EI" and t < 120 and (beat, kind, file) != ("b6", "E", "cream"):
                kind, file, view, state = "W", "black", " ".join(words[a:b]).upper(), "new"
            if kind in "EI" and t < 120:
                early.append(beat)
            if kind == "I":
                assert n in (30, 41)
            if kind == "S":
                distance, people, view = view.split(" ", 2)
                assert distance in ("wide", "medium", "close") and people.isdigit()
                assert state == ("same" if uses[file] else "new"), beat
                if not uses[file]:
                    scenes.append((file, distance, people, beat, COMPOSITIONS[file]))
                uses[file] += 1
                playback.append(distance)
            if kind == "P":
                photos.append((t, file, beat, view))
            counts[kind] += 1
            move = " Slow push-in." if n >= 69 else ""
            voice = " ".join(words[a:b])
            table.append(f"| {clock(t)} | {beat} | {sec:.1f} | {voice} | {kind} {KINDS[kind]} | {file} | {view}{move} | {state} |")
        now += length + GAP
    now -= GAP
    assert set(uses) == set(COMPOSITIONS)
    runs = Counter((d, len(list(g))) for d, g in groupby(s[1] for s in scenes))
    sequence = [(d, len(list(g))) for d, g in groupby(playback)]
    marks = [0, *(p[0] for p in photos), now]
    gaps = [(b-a, a, b) for a, b in zip(marks, marks[1:])]
    longest, start, end = max(gaps)
    flags = [f"{clock(a)}-{clock(b)} ({s:.1f} s)" for s, a, b in gaps if s > 75]
    checks = [f"Distinct scenes = {len(uses)} (cap 28)",
              "Reuses after first shot = " + ", ".join(f"{key} {v-1}" for key, v in uses.items()),
              f"Longest playback distance run = {max(k for _, k in sequence)}",
              f"E/I before 120 s = {len(early)} (Arrian only)",
              f"Longest gap without a P = {longest:.1f} s ({clock(start)}-{clock(end)})",
              "Gaps over 75 s = " + (", ".join(flags) or "none"),
              "Scene distance runs = " + ", ".join(f"{d} x{size} ({count} runs)" for (d, size), count in sorted(runs.items()))]
    print(*checks, sep="\n")
    assert len(uses) <= 28 and all(2 <= v <= 5 for v in uses.values()), uses
    assert max(k for _, k in sequence) <= 2, sequence
    assert early == ["b6"] and max(size for _, size in runs) <= 2
    timing = f"TIMES ESTIMATED ({len(missing)} beats at 150 wpm)" if missing else "WAV beat durations"
    lines = ["# ep05 shot plan (generated)", "", f"**{timing}** | {clock(now)} | {GAP} s between beats. Within beats, cuts follow word proportions.",
             "Edit tools/ink/ep05_shot_plan.py and rerun after recording.", "",
             f"- {len(table)} pictures (" + ", ".join(f"{v} {counts[k]}" for k, v in KINDS.items()) + ")",
             *["- " + c for c in checks], "",
             "Draw each scene as one clean, muted ink composition at soldier eye level. All people are stickmen. Alexander walks in a red cloak and plain diadem. You carry a round shield. Keep the same bronze Greek helmet, mule tack and ridge tent. Use simple flat figures on cards. Land each piece on its spoken cue. Slow push throughout b69-b88.", "",
             "| at | beat | sec | voice | kind | background / file | what is seen | state |",
             "|---|---|---|---|---|---|---|---|", *table, "",
             "## Photo list", "", "Sourcing targets only. Verify identity and public domain or CC rights, retain credits. Use white print borders, dark edges and hard shadows.", "",
             "| at | file | beat | subject |", "|---|---|---|---|",
             *[f"| {clock(t)} | {file} | {beat} | {view} |" for t, file, beat, view in photos],
             "", "## Scene list", "", "| id | distance | people | beat | composition |", "|---|---|---|---|---|",
             *["| " + " | ".join(s) + " |" for s in scenes]]
    out.write_text("\n".join(lines) + "\n", encoding="utf8", newline="\n")
    print(timing, len(table), "pictures,", counts["P"], "photos,", counts["E"], "explain")


if __name__ == "__main__":
    main()
