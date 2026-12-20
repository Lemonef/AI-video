"""Paste edited helmet crops back into the ep05 scenes (boxes from ep05_helmet_crops.CROPS).

The crop was enlarged to the scene size for the edit, so it is scaled back to its box. The paste mask measures
itself: only pixels the edit actually changed (difference above DIFF_MIN, grown by GROW_PX and softened) are blended
in, faded to zero FEATHER_PX inside the box border so no seam can show. A fixed vessel ellipse (round 2) cut the
new cheek pieces and took in a carrier's face (Opus r2); any face or hand the model changed shows up in Claude's
before/after check instead of being hidden. The original scene is kept as <scene>.pre-helmet.png on the first run.
"""
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from ep05_helmet_crops import CROPS, gen  # noqa: E402

FEATHER_PX = 24  # zero-alpha fade at the box border, scene pixels
DIFF_MIN = 24    # 0-255 per-pixel difference that counts as "changed" (Lanczos round trip stays under ~20)
GROW_PX = 6      # grow the changed area so outline edges are pasted whole


def main():
    ink = gen.REPO / gen.INK
    for key, (x, y, w, h) in CROPS.items():
        crop, scene = ink / f"crops/{key.split('-')[0]}-helmet.png", ink / f"scenes/{key}.png"
        tmp, orig = scene.with_suffix(".paste.png"), scene.with_suffix(".pre-helmet.png")
        if not orig.exists():
            orig.write_bytes(scene.read_bytes())
        edge = f"geq=lum='255*clip(min(min(X,W-1-X),min(Y,H-1-Y))/{FEATHER_PX},0,1)'"
        graph = (f"[1]scale={w}:{h}:flags=lanczos,format=rgba,split[c][c2];"
                 f"[0]crop={w}:{h}:{x}:{y},format=rgba[o];"
                 f"[o][c2]blend=all_mode=difference,format=gray,lut=c0='if(gt(val,{DIFF_MIN}),255,0)',"
                 + "dilation," * GROW_PX + f"gblur=sigma=3[d];"
                 f"color=black:s={w}x{h},format=gray,{edge}[e];[d][e]blend=all_mode=multiply[m];"
                 f"[c][m]alphamerge[cm];[0][cm]overlay={x}:{y}:format=auto")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(orig), "-i", str(crop), "-filter_complex", graph,
                        "-frames:v", "1", str(tmp)], check=True)
        tmp.replace(scene)  # ffmpeg must not read and write the same file
        print("pasted", key)


if __name__ == "__main__":
    main()
