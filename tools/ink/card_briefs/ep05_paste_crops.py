"""Paste edited helmet crops back into the ep05 scenes (boxes from ep05_helmet_crops.CROPS).

The crop was enlarged to the scene size for the edit, so it is scaled back to its box. Only an ellipse around the
vessel (VESSEL) is blended in, feathered by FEATHER_PX scene pixels: an edit model redraws the whole crop, and
pasting the full rectangle would replace faces and hands and ghost their outlines at the border (Opus 12-20).
The original scene is kept as <scene>.pre-helmet.png on the first run so a rerun never pastes over a paste.
"""
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from ep05_helmet_crops import CROPS, VESSEL, gen  # noqa: E402

FEATHER_PX = 24  # blend width in scene pixels outside the vessel ellipse (~50-70 px in the enlarged crops)


def main():
    ink = gen.REPO / gen.INK
    for key, (x, y, w, h) in CROPS.items():
        crop, scene = ink / f"crops/{key.split('-')[0]}-helmet.png", ink / f"scenes/{key}.png"
        tmp, orig = scene.with_suffix(".paste.png"), scene.with_suffix(".pre-helmet.png")
        if not orig.exists():
            orig.write_bytes(scene.read_bytes())
        x0, y0, x1, y1 = VESSEL[key]
        cx, cy, rx, ry = (x0 + x1) / 2 - x, (y0 + y1) / 2 - y, (x1 - x0) / 2, (y1 - y0) / 2
        # d = elliptical distance (1 at the ellipse edge); alpha 255 inside, fading to 0 FEATHER_PX outside it.
        d = f"sqrt(pow((X-{cx})/{rx},2)+pow((Y-{cy})/{ry},2))"
        mask = f"geq=lum='255*clip(1-({d}-1)*{min(rx, ry)}/{FEATHER_PX},0,1)'"
        graph = (f"[1]scale={w}:{h}:flags=lanczos,format=rgba[c];color=black:s={w}x{h},format=gray,{mask}[m];"
                 f"[c][m]alphamerge[cm];[0][cm]overlay={x}:{y}:format=auto")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(orig), "-i", str(crop), "-filter_complex", graph,
                        "-frames:v", "1", str(tmp)], check=True)
        tmp.replace(scene)  # ffmpeg must not read and write the same file
        print("pasted", key)


if __name__ == "__main__":
    main()
