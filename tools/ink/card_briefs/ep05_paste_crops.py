"""Paste edited helmet crops back into the ep05 scenes (boxes from ep05_helmet_crops.CROPS).

The crop was enlarged to the scene size for the edit, so it is scaled back to its box and blended in with a
feathered edge (FEATHER_PX) so any one-pixel drift at the crop border cannot show as a seam.
"""
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from ep05_helmet_crops import CROPS, gen  # noqa: E402

FEATHER_PX = 24  # blend width at the crop border; small next to the 320-460 px boxes


def main():
    ink = gen.REPO / gen.INK
    for key, (x, y, w, h) in CROPS.items():
        crop, scene = ink / f"crops/{key.split('-')[0]}-helmet.png", ink / f"scenes/{key}.png"
        tmp = scene.with_suffix(".paste.png")
        mask = (f"geq=lum='255*min(1,min(min(X,W-1-X),min(Y,H-1-Y))/{FEATHER_PX})'")
        graph = (f"[1]scale={w}:{h}:flags=lanczos,format=rgba[c];color=black:s={w}x{h},format=gray,{mask}[m];"
                 f"[c][m]alphamerge[cm];[0][cm]overlay={x}:{y}:format=auto")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(scene), "-i", str(crop), "-filter_complex", graph,
                        "-frames:v", "1", str(tmp)], check=True)
        tmp.replace(scene)  # ffmpeg must not read and write the same file
        print("pasted", key)


if __name__ == "__main__":
    main()
