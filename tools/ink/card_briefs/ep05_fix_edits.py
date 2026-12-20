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
    # Prompt + redo wording from the Opus r1 plan check (12-21), Sol r1 notes merged: name the ring and knot so they go,
    # no single round hanging loop (the noose shape whatever the material), no lead rope, keep the pack ties.
    "s20-halter": (
        "Keep the rope ties on the pack, the loose bronze buckle on the ground and the bowl as they are. Replace "
        "ONLY the rope and coiled knot hanging from the bronze ring on the saddle horn with an empty leather mule "
        "halter hanging from that same ring. The wide brown crown strap passes through the ring and is fastened "
        "with one small bronze buckle; no knot anywhere. Below it the halter hangs flattened and slightly twisted, "
        "the way an empty halter really hangs: two broad flat straps with stitched edges, a cheek ring on each "
        "side, and a wide noseband strap folded into a lopsided flattened oval about the same size as the old "
        "loop, as wide as the saddle's stirrup strap. No lead rope, no rope, no cord, no knots. Same position, "
        "same ink outline; leather colours like the saddle.",
        "Redo if the item on the saddle horn shows any rope, cord, coiled wrap or knot, if it is a single round "
        "hanging loop, if it is not flat stitched leather straps with a buckle, or if Alexander, the saddle, the "
        "pack ties, the ground buckle, the bowl, the fire or the background changed."),
    # The base already shows ONE snapped rope (frayed end loose): keep it visible, never reattach it (Opus + Sol r1).
    # Water edge by landmarks, not "a quarter": the left man's rear sandal sits inside the lower-left quarter.
    "s23-flood": (
        "Add a violent flash flood in the bottom-left corner only: churning dark muddy floodwater surging in from "
        "behind the collapsed tent at the left edge, with silver moonlit foam crests, white spray and broken "
        "sticks tumbling in it, swirling around the base of the tent, around the overturned basket (its rim still "
        "visible) and around the broken peg. The snapped tent rope stays fully visible with its frayed broken end; "
        "the snapped rope now sags slack from the tent down to the water, so its frayed end trails in the floodwater "
        "beside the broken peg and is whipped sideways by the current; it is not tied to anything. The flood's "
        "rightmost edge reaches the peg's right side, surrounding its base without extending farther right, and stays below and left of the dust puffs and the rear sandal of the left running man; both "
        "men and all their feet stay on dry rocky ground running uphill to the right. Keep the moonlit night "
        "palette and the sky.",
        "Redo if there is no clearly visible rushing floodwater in the bottom left, if the water touches either "
        "man or their feet, if it looks like a calm river, lake or the sea, if the snapped rope or the basket is "
        "hidden, if the rope is reattached to the peg, if the frayed rope end does not touch the water, or if the men, their poses, faces, shield, spear or the "
        "night palette changed."),
}

GOAL = {"s20-halter": "Edit s20-halter: the hanging rope becomes an empty leather mule halter.",
        "s23-flood": "Edit s23-flood: add the flash flood in the bottom left, with the snapped tent rope's frayed end trailing in it."}


def main(argv):
    keys = argv[argv.index("--scenes") + 1].split(",") if "--scenes" in argv else list(FIX)
    for key in keys:
        png = f"{gen.INK}/scenes/{key}.png"
        change, redo = FIX[key]
        refs = f"- IMAGE TO EDIT (keep everything else identical): {png}"
        prompt = ("EDIT the provided image. Keep the people, poses, faces, costumes, framing, camera, light, "
                  "line weight and all objects except the named change exactly as they are, and the colours outside "
                  "the edited area. " + change)
        gen.write(f"{key}-fix", png, [png], GOAL[key], refs,
                  prompt, redo + " A file identical to the input is a failure, not a candidate.")


if __name__ == "__main__":
    main(sys.argv)
