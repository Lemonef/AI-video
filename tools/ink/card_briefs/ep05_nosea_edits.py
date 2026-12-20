"""Write ep05 edit briefs: remove the sea from the drawn scenes (Zen 12-20).

Most of the Gedrosian march was inland; the sea is the payoff at "And he finds the sea" (b66),
so no scene before the beach beat may show it. Zen: "make most of the pic the same just change a bit"
-> edit the existing PNG in place, never a fresh draw. Reuses the generator's write() for one brief format.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ep05_make_scene_briefs as gen  # noqa: E402

SEA_FIX = ("Replace every patch of sea, shoreline, surf, bay and ship with more of the same inland desert: "
           "dry sand flats and bare brown ridges fading into heat haze, continuing the ground and ridge lines "
           "already there. No water anywhere in the distance.")
# Frozen pre-edit copy of the approved s02 helmet, so s03/s04 never copy a half-finished s02 edit.
HELMET_REF = f"{gen.INK}/refs/helmet-s02.png"
HELMET_FIX = (" Exception to the keep rule: redraw only the carried bronze vessel as the same Greek helmet as the "
              "HELMET SHAPE reference, held open side up like a bowl: deep rounded dome with a rounded bottom (no "
              "flat base or foot ring), thick rolled rim, a small round cheek disc on each side lying flat against "
              "the dome, no handles, no lugs, no crest; same size, same place, same water level, same hands.")
EXTRA = {
    "s02-spill": " Keep the thin stream pouring from the helmet and the splash on the black stone exactly as they are.",
    "s03-relay": " Keep the trickle from the split boulder, its little stream and the water in the helmet." + HELMET_FIX,
    "s04-thanks": HELMET_FIX,
    "s08-supper": " Remove the ship and boats entirely.",
    "s09-night": " Keep it moonlit night.",
}
HELMET_KEYS = ("s03-relay", "s04-thanks")
SCENES = ["s01-shield", "s02-spill", "s03-relay", "s04-thanks", "s05-faces", "s06-file",
          "s08-supper", "s09-night", "s10-skin"]


def main(argv):
    keys = argv[argv.index("--scenes") + 1].split(",") if "--scenes" in argv else SCENES
    for key in keys:
        png = f"{gen.INK}/scenes/{key}.png"
        helmet = key in HELMET_KEYS
        refs = f"- IMAGE TO EDIT (keep everything else identical): {png}"
        context = [png]
        if helmet:
            refs += f"\n- HELMET SHAPE ONLY (the vessel, nothing else): {HELMET_REF}"
            context.append(HELMET_REF)
        # s09 is moonlit: the day fill wording (brown ridges, heat haze) would break its palette.
        fill = SEA_FIX.replace("dry sand flats and bare brown ridges fading into heat haze",
                               "moonlit grey-blue sand flats and ridges, no haze") if key == "s09-night" else SEA_FIX
        prompt = ("EDIT the provided image. Keep the people, poses, faces, costumes, props, framing, camera, "
                  "light, line weight and foreground exactly as they are, and the colours outside the edited areas. "
                  + fill + EXTRA.get(key, ""))
        gen.write(f"{key}-nosea", png, context, f"Edit {key}: remove the sea, change nothing else.", refs, prompt,
                  "Redo if any sea, shore or ship remains, or if people, poses, framing, or colours outside the "
                  "edited areas changed" + (", or props other than the carried helmet changed. Redo if the vessel "
                  "still has handles, lugs or a flat base, or does not match the HELMET SHAPE reference."
                  if helmet else ", or props changed."))


if __name__ == "__main__":
    main(sys.argv)
