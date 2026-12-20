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
HELMET = ("Redraw ONLY the carried bronze vessel as an unmistakable ancient Greek bronze helmet turned upside "
          "down and carried open side up like a bowl, holding the same water: show its face opening toward the "
          "viewer with two almond eye openings and a narrow nose guard between them, two long cheek guards curving "
          "down along its sides, a smooth rounded crown underneath, no crest, no handles, no lugs, no knobs, no "
          "flat base. Same size, same position, same bronze colour and ink outline, same water surface at the top.")


def main():
    for key in CROPS:
        png = f"{gen.INK}/crops/{key.split('-')[0]}-helmet.png"
        refs = f"- IMAGE TO EDIT (same size; keep everything except the vessel identical): {png}"
        prompt = ("EDIT the provided image (an enlarged crop, keep its 16:9 size). Keep the hands, gloves, arms, clothes, "
                  "background, colours, line weight and every edge pixel exactly as they are. " + HELMET)
        gen.write(f"{key}-helmet", png, [png], f"Crop edit of {key}: make the carried vessel read as a helmet.",
                  refs, prompt, "Redo if the vessel still reads as a pot, bowl or cauldron, if it has handles, lugs "
                  "or knobs, if the hands or background changed, or if the image size changed.")


if __name__ == "__main__":
    main()
