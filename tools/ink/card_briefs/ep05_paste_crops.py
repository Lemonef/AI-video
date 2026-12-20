"""Paste edited helmet crops back into the ep05 scenes (boxes from ep05_helmet_crops.CROPS).

The crop was enlarged to the scene size for the edit, so it is scaled back to its box. The paste mask measures
itself: only pixels the edit actually changed (difference above DIFF_MIN, grown by GROW_PX and softened) are blended
in, and only inside the helmet ZONE minus the KEEP boxes (an edit model re-renders the whole crop: a 1 px drift
test pasted 47-63% of each box, faces included, Opus r3); the zone fades to zero over FEATHER_PX. The difference is
the largest of R, G, B, so colour-only changes (bronze shading where the lugs were) are not missed. A fixed vessel ellipse (round 2) cut the
new cheek pieces and took in a carrier's face (Opus r2); any face or hand the model changed shows up in Claude's
before/after check instead of being hidden. The original scene is kept as <scene>.pre-helmet.png on the first run.
"""
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from ep05_helmet_crops import CROPS, KEEP, ZONE, gen  # noqa: E402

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
        zx0, zy0, zx1, zy1 = (v - o for v, o in zip(ZONE[key], (x, y, x, y)))
        assert 0 <= zx0 - FEATHER_PX and zx1 + FEATHER_PX <= w and 0 <= zy0 - FEATHER_PX and zy1 + FEATHER_PX <= h, key
        # zone alpha: 255 inside the zone rectangle, fading to 0 over FEATHER_PX outside it
        dist = f"max(max({zx0}-X,X-{zx1}),max({zy0}-Y,Y-{zy1}))"
        keep = "".join(f"*(1-between(X,{a - x},{c - x})*between(Y,{b - y},{d - y}))" for a, b, c, d in KEEP[key])
        zone = f"geq=lum='255*clip(1-{dist}/{FEATHER_PX},0,1){keep}'"
        graph = (f"[1]scale={w}:{h}:flags=lanczos,format=rgba,split[c][c2];"
                 f"[0]crop={w}:{h}:{x}:{y},format=rgba[o];"
                 f"[o][c2]blend=all_mode=difference,format=gbrp,extractplanes=r+g+b[dr][dg][db];"
                 f"[dr][dg]blend=all_mode=lighten[drg];[drg][db]blend=all_mode=lighten,"
                 f"lut=c0='if(gt(val,{DIFF_MIN}),255,0)',"
                 + "dilation," * GROW_PX + f"gblur=sigma=3[d];"
                 f"color=black:s={w}x{h},format=gray,{zone}[e];[d][e]blend=all_mode=multiply[m];"
                 f"[c][m]alphamerge[cm];[0][cm]overlay={x}:{y}:format=auto")
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(orig), "-i", str(crop), "-filter_complex", graph,
                        "-frames:v", "1", str(tmp)], check=True)
        tmp.replace(scene)  # ffmpeg must not read and write the same file
        print("pasted", key)


if __name__ == "__main__":
    main()
