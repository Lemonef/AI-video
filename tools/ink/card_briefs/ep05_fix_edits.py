"""Write ep05 edit briefs for the two bulk scenes Claude held back on review (12-21).

s20-halter: the empty mule halter came out as a knotted rope loop that reads as a hangman's noose.
s23-flood: the brief's action (black water tearing through the tent ropes) is missing; no water at all.
Same method as ep05_nosea_edits.py: edit the existing PNG, keep everything else (Zen 12-20 "make most of the pic
the same just change a bit"). Reuses the generator's write() for one brief format.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ep05_make_scene_briefs as gen  # noqa: E402

FIX = {
    "s20-halter": (
        "Replace ONLY the knotted rope loop hanging from the saddle horn on the left with an empty leather mule "
        "halter hanging from the same horn: a flat brown leather headstall strap, a leather noseband loop, a "
        "throat strap and one small bronze buckle, all clearly flat leather straps, not rope. It must not look "
        "like a noose or a knotted rope loop. Same size and place as the old loop, same ink outline and colours.",
        "Redo if anything still reads as a rope noose, a hangman's knot or a knotted loop, if the halter is not "
        "made of flat leather straps with a noseband and buckle, or if Alexander, the saddle, packs, fire, bowl "
        "or background changed."),
    "s23-flood": (
        "Add the flash flood in the lower left: a surge of dark night floodwater rushing in from the left edge "
        "across the lower-left ground, with silver moonlit foam crests and spray, pouring over and around the "
        "collapsed tent, the slack tent rope, the broken peg and the overturned basket, pulling the rope taut. "
        "The water fills roughly the lower-left quarter of the frame and stops behind the two running men, who "
        "stay on dry rocky ground running uphill to the right. Keep the moonlit night palette.",
        "Redo if there is no clearly visible rushing floodwater in the lower left, if the water covers the two "
        "running men or their feet, if it looks like a calm river or the sea, or if the men, their poses, faces, "
        "shield, spear or the night palette changed."),
}


def main(argv):
    keys = argv[argv.index("--scenes") + 1].split(",") if "--scenes" in argv else list(FIX)
    for key in keys:
        png = f"{gen.INK}/scenes/{key}.png"
        change, redo = FIX[key]
        refs = f"- IMAGE TO EDIT (keep everything else identical): {png}"
        prompt = ("EDIT the provided image. Keep the people, poses, faces, costumes, framing, camera, light, "
                  "line weight and every other prop exactly as they are, and the colours outside the edited area. "
                  + change)
        gen.write(f"{key}-fix", png, [png], f"Edit {key}: {change.split(':')[0].split('.')[0].lower()}.", refs,
                  prompt, redo + " A file identical to the input is a failure, not a candidate.")


if __name__ == "__main__":
    main(sys.argv)
