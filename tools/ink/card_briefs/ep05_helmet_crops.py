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
# scene -> (x0, y0, x1, y1) of the area the new helmet may occupy (old vessel bounds, measured by the Opus review
# 12-20, plus headroom above for the cheek pieces that now rise past the rim). Only this ellipse is pasted back.
VESSEL = {"s04-thanks": (700, 410, 1125, 785), "s03-relay": (885, 490, 1070, 677)}
# Boxes are 16:9 so the crop, upscaled to the scene size 1672x941, passes the same check_art gate; paste scales back.
# Open-face Greek helmet turned upside down (Opus 12-20): it can hold water, unlike a Corinthian face slot.
HELMET = ("Redraw ONLY the carried bronze vessel as an ancient Greek bronze helmet turned upside down, carrying water "
          "in its upturned crown: the rounded crown is at the BOTTOM, the open rim is at the top holding the water, "
          "two big hinged bronze cheek pieces stick straight UP above the rim on the left and right like tall flaps, "
          "and a short curved neck guard sticks up at the back between them. Bold, simple silhouette that reads as a "
          "helmet at a glance. No crest, no handles, no lugs, no knobs, no flat base or foot ring. Same place, "
          "same bronze colour and ink outline, water level a little below the rim.")


def main():
    for key in CROPS:
        png = f"{gen.INK}/crops/{key.split('-')[0]}-helmet.png"
        refs = f"- IMAGE TO EDIT (same size; keep everything except the vessel identical): {png}"
        prompt = ("EDIT the provided image (an enlarged crop, keep its 16:9 size). Keep the hands, gloves, arms, clothes, "
                  "background, colours and line weight as they are (only the vessel area is used). " + HELMET)
        gen.write(f"{key}-helmet", png, [png], f"Crop edit of {key}: make the carried vessel read as a helmet.",
                  refs, prompt, "Redo if the vessel still reads as a pot or cauldron instead of an upside-down helmet, if the "
                  "cheek pieces do not stand up above the rim, if it has handles, lugs or knobs, or if the hands "
                  "holding it changed. Also inspect it shrunk to scene size (crop width / 1672): it must still "
                  "read as a helmet there.")


if __name__ == "__main__":
    main()
