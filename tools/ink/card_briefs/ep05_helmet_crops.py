"""Write ep05 crop-edit briefs that reshape only the carried helmet in s03/s04 (Zen 12-20 "Fix only helm").

A whole-frame edit swapped backgrounds cleanly but left the prop shape alone (the vessel stayed a lugged pot),
so the helmet area is cut out (crops/<scene>-helmet.png), edited at crop size, and pasted back by
ep05_paste_crops.py. CROPS is the single source for the boxes: change a box here and both scripts follow.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import ep05_make_scene_briefs as gen  # noqa: E402

# scene -> (x, y, w, h) of the crop in the 1672x941 scene PNG; must contain the whole vessel plus the hands.
CROPS = {"s04-thanks": (511, 380, 818, 460), "s03-relay": (606, 480, 568, 320)}
# Boxes are 16:9 so the crop, upscaled to the scene size 1672x941, passes the same check_art gate; paste scales back.
# Open-face Greek helmet turned upside down (Opus 12-20): it can hold water, unlike a Corinthian face slot.
# Its cheek pieces stay short because in s03 the carrier's chin sits just above the rim (Opus r2).
HELMET = ("Redraw ONLY the carried bronze vessel as an open-face ancient Greek bronze helmet turned upside down, "
          "carrying water in its upturned crown. Keep its current overall width and the places where the hands "
          "touch it. The rounded crown is at the BOTTOM; the rim is at the top. In the front of the rim, facing the "
          "viewer, a wide arched face opening is cut down into the bronze, with a raised brow ridge along its top "
          "edge; the water sits below that opening. Two short hinged cheek pieces rise just above the rim on the "
          "left and right (no higher than a quarter of the helmet's height), and a short curved neck guard rises "
          "at the back. No crest, no handles, no lugs, no knobs, no flat base or foot ring. Same bronze colour "
          "and ink outline.")


def main():
    for key in CROPS:
        png = f"{gen.INK}/crops/{key.split('-')[0]}-helmet.png"
        refs = f"- IMAGE TO EDIT (same size; keep everything except the vessel identical): {png}"
        prompt = ("EDIT the provided image (an enlarged crop, keep its 16:9 size). Keep the faces, hands, gloves, arms, "
                  "clothes, background, colours and line weight exactly as they are. " + HELMET)
        gen.write(f"{key}-helmet", png, [png], f"Crop edit of {key}: make the carried vessel read as a helmet.",
                  refs, prompt, "Redo if the vessel still reads as a pot or cauldron instead of an upside-down helmet, if the "
                  "face opening and short cheek pieces are missing, if it is wider or narrower than before, if it has "
                  "handles, lugs or knobs, or if any face, hand or background changed. Also inspect it scaled to "
                  "scene size (crop width / 1672, s03 about 0.34, s04 about 0.49): it must still read as a helmet.")


if __name__ == "__main__":
    main()
