"""Write ep05 crop-edit briefs that reshape only the carried helmet in s03/s04 (Zen 12-20 "Fix only helm").

A whole-frame edit swapped backgrounds cleanly but left the prop shape alone (the vessel stayed a lugged pot),
so the helmet area is cut out (crops/<scene>-helmet.png), edited at crop size, and pasted back by
ep05_paste_crops.py. CROPS is the single source for the boxes: change a box here and both scripts follow.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ep05_make_scene_briefs as gen  # noqa: E402

gen_scene_w = 1672  # scene PNG width, the same 1672x941 every ep05 brief and check_art use

# scene -> (x, y, w, h) of the crop in the 1672x941 scene PNG; must contain the whole vessel plus the hands.
CROPS = {"s04-thanks": (511, 380, 818, 460), "s03-relay": (606, 460, 568, 320)}
# scene -> (x0, y0, x1, y1) where the new helmet may land: old vessel bounds (Opus r2 measured) widened a little and
# raised for the short cheek pieces. The paste only takes changed pixels inside this zone.
ZONE = {"s04-thanks": (700, 430, 1125, 785), "s03-relay": (885, 495, 1070, 680)}
# scene -> boxes always kept from the original: s03 carrier's chin sits just above the rim's left end (Opus r3).
KEEP = {"s04-thanks": [], "s03-relay": []}  # emptied r5: alignment keeps unchanged faces out; a hard keep split the face (Opus r4)
# Boxes are 16:9 so the crop, upscaled to the scene size 1672x941, passes the same check_art gate; paste scales back.
# Open-face Greek helmet turned upside down (Opus 12-20): it can hold water, unlike a Corinthian face slot.
# Upside down, the face opening is a U-notch dipping from the rim with the brow ridge as its curved bottom (Sol +
# Opus r3). Cheek pieces sit beside the notch, not at the rim ends, and there is no neck guard: in s03 the carrier's
# chin and neck are just above the rim's left end.
HELMET = ("Redraw ONLY the carried bronze vessel as an open-face ancient Greek bronze helmet turned upside down, "
          "carrying water in its upturned crown. Keep its current overall width and the places where the hands "
          "touch it. The smooth rounded crown is at the BOTTOM; the open rim is at the top. At the front of the "
          "rim, facing the viewer, a wide U-shaped notch dips down from the rim; its curved bottom edge is "
          "thickened into a raised brow ridge. The water level sits below the bottom of the notch. On each side of "
          "the notch, one short hinged cheek piece stands straight up a little above the front rim (measured from "
          "the front rim, no higher than {cap} of the helmet's height), right beside the notch, not at the rim's "
          "outer ends.{clear} No neck guard, no crest, no handles, no "
          "lugs, no knobs, no flat base or foot ring. Same bronze colour and ink outline.")
# s03: the carrier's chin is ~5-10 scene px above where a quarter-height cheek piece would end (Opus r4).
CHEEK = {"s04-thanks": ("a quarter", ""),
         "s03-relay": ("one eighth", " The left cheek piece must stay clearly below the left carrier's chin.")}


def main():
    for key, (_, _, w, _) in CROPS.items():
        png = f"{gen.INK}/crops/{key.split('-')[0]}-helmet.png"
        refs = f"- IMAGE TO EDIT (same size; keep everything except the vessel identical): {png}"
        prompt = ("EDIT the provided image (an enlarged crop, keep its 16:9 size). Keep the faces, hands, gloves, arms, "
                  "clothes, background, colours and line weight exactly as they are. "
                  + HELMET.format(cap=CHEEK[key][0], clear=CHEEK[key][1]))
        gen.write(f"{key}-helmet", png, [png], f"Crop edit of {key}: make the carried vessel read as a helmet.",
                  refs, prompt, "Redo if the vessel still reads as a pot or cauldron instead of an upside-down helmet, if the "
                  "U-shaped notch with its brow ridge and the short cheek pieces are missing, if a cheek piece touches a face, if it is wider or narrower than before, if it has "
                  "handles, lugs or knobs, or if any face, hand or background changed. Also inspect it scaled to "
                  f"scene size (scale {w / gen_scene_w:.2f}): it must still read as a helmet. A file identical to the "
                  "input is a failure, not a candidate.")


if __name__ == "__main__":
    main()
