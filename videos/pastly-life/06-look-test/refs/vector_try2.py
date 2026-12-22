"""Render the marching pitch as editable SVG."""
import random
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

OUTPUT = Path(__file__).with_suffix(".svg")
WIDTH, HEIGHT = 1920, 1080
GROUND = round(HEIGHT * .78)
INK, LINE = "#1d1d1f", 5
SKY, SAND, SHADOW = "#bfe3f2", "#e9c98b", "#d3ab6b"
CREAM, WHITE = "#f6ecd6", "#ffffff"
WOOD, GREEN, RED = "#8f6238", "#6f8038", "#b5352f"
GOLD, YELLOW = "#f2cf7d", "#f5c21b"
CRATE_HEIGHT = 85
BUILD = {"king": 384, "soldier": 350}


def path(d, fill="none", stroke=INK):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" vector-effect="non-scaling-stroke"/>'


def oval(x, y, rx, ry, fill, stroke="none"):
    return (f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" '
            f'stroke="{stroke}" vector-effect="non-scaling-stroke"/>')


def group(name, art, transform=""):
    return f'<g id="{name}" transform="{transform}">{art}</g>\n'


def head():
    return f'<circle r="60" fill="{WHITE}" vector-effect="non-scaling-stroke"/>'


def expression(brow, eye, mouth):
    art = ""
    for x, side in ((6, 1), (41, -1)):
        if brow == "angry":
            art += path(f"M{x-9} {-15-4*side} l18 {8*side}")
        if eye == "tired":
            art += oval(x, 3, 5, 5, INK) + path(f"M{x-9} -1 l17 1")
        else:
            art += oval(x, -4, 4, 7, INK)
    return art + {
        "shout": path("M10 30 C10 10 36 9 36 28 Q36 31 28 29 Q20 28 15 32 Q10 34 10 30Z", INK),
        "flat": path("M10 25 H36"),
        "frown": path("M12 29 Q24 19 35 27"),
        "sigh": oval(24, 25, 9, 5, INK),
    }[mouth]


def hair():
    return (path("M-53 29 Q-75 31 -73 12 Q-91 1 -77 -19 Q-86 -43 -60 -51 "
                 "Q-56 -73 -34 -71 Q-14 -96 6 -78 Q31 -82 35 -60 "
                 "Q58 -53 47 -29 Q-28 -53 -53 29Z", GOLD)
            + path("M-65 -9 C-68 -51 11 -91 38 -47 C3 -66 -40 -39 -58 -8 Q-63 -1 -65 -9Z", WHITE))


def cloak():
    return path("M-14 -239 C-55 -230 -60 -129 -91 -83 Q-97 -74 -68 -73 "
                "Q-72 -55 -36 -60 Q45 -57 44 -66 Q69 -66 62 -75 "
                "Q49 -207 26 -228Z", RED)


def tunic(king):
    body = path("M-19 -238 Q6 -246 29 -233 Q35 -163 42 -77 Q4 -68 -40 -77 Q-32 -182 -19 -238Z",
                CREAM if king else GREEN)
    if king:
        return (body + path("M-39 -208 Q-27 -249 46 -232 Q16 -191 -14 -213Z", RED)
                + oval(-15, -218, 12, 12, GOLD, INK))
    return body + path("M-19 -225 Q-7 -176 37 -146 L36 -157 Q0 -192 -10 -231Z", WOOD)


def arm(pose, front):
    if pose == "pitch":
        if front:
            return (path("M40 -216 Q87 -216 119 -211 Q156 -205 196 -193 M161 -202 Q178 -182 176 -199")
                    + path("M24 -228 Q37 -233 56 -232 L60 -205 Q41 -196 30 -197Z", CREAM))
        return (path("M-40 -172 Q-50 -149 -53 -132 Q-55 -115 -56 -101")
                + path("M-18 -212 Q-42 -203 -50 -173 L-27 -166Z", CREAM))
    if pose == "fold":
        return path("M-29 -187 Q-49 -170 -44 -162 Q-36 -158 37 -177" if front else
                    "M36 -189 Q56 -168 52 -161 Q47 -157 -27 -177")
    return path("M31 -188 Q45 -152 49 -106" if front else "M-30 -188 Q-45 -151 -49 -106")


def leg(side, wide):
    ankle = side * (34 if wide else 21)
    return path(f"M{side*19} -82 Q{side*20} -53 {ankle} -3 Q{ankle} 0 {ankle+side*19} 0")


def stickman(x, y, height, pose, face, costume, facing):
    name, kind = costume
    king = kind == "king"
    scale = height / BUILD[kind]
    tilt, settings = face
    parts = []

    def add(label, art, transform=""):
        parts.append(group(f"{name}-{label}", art, transform))

    if king:
        add("cloak", cloak())
    add("leg-back", leg(-1, king))
    add("leg-front", leg(1, king))
    add("arm-back", arm(pose, False))
    add("tunic", tunic(king))
    if not king:
        add("sleeves", path("M-18 -234 Q-35 -217 -46 -183 L-30 -178 Q-25 -206 -25 -210 "
                            "M28 -232 Q40 -210 49 -184 L34 -178 L32 -207", GREEN))
    if pose == "fold":
        add("forearm-back", path("M52 -161 Q47 -157 -27 -177"))
    add("arm-front", arm(pose, True))
    skull = f"translate(10 {-296 if king else -290}) rotate({tilt})"
    if king:
        add("hair", hair(), skull)
    add("head", head(), skull)
    add("face", expression(*settings), skull)
    return group(name, "".join(parts), f"translate({x} {y:.2f}) scale({scale*facing:.6f} {scale:.6f})")


def army():
    rng = random.Random(606)
    rows = []
    index = 0
    for row in range(10):
        size = 105 + row * 15
        spacing = size * .37
        for col in range(int(510 / spacing) + 1):
            index += 1
            h = size * rng.uniform(.95, 1.05)
            x = round(1445 + spacing * (col + .45 * (row % 2)))
            y = 305 + row * 29 + h
            mood = rng.randint(-9, 9), ("none", "tired", rng.choice(("flat", "frown", "sigh")))
            rows.append(stickman(x, y, h, "rest", mood, (f"rank-{index}", "soldier"), -1))
    return "".join(rows)


def chart():
    return group("chart", oval(0, 0, 197, 16, SHADOW)
                 + path("M-10 -475 H10 V0 H-10Z M-68 -400 H-46 L-137 0 H-159Z "
                        "M46 -400 H68 L159 0 H137Z", WOOD)
                 + path("M-196 -485 H196 V-139 H-196Z", WHITE)
                 + path("M-196 -450 H-60 C-126 -385 6 -372 -87 -319 S-34 -205 -71 -139 H-196Z", SKY, "none")
                 + path("M-60 -450 C-126 -385 6 -372 -87 -319 S-34 -205 -71 -139")
                 + path("M-201 -497 H201 V-451 H-201Z", WOOD)
                 + path("M-117 -324 H123 V-378 L250 -297 L123 -217 V-271 H-117Z", RED, "none"),
                 f"translate(720 {GROUND})")


def suitcase():
    return group("case", oval(0, 0, 104, 14, SHADOW)
                 + path("M-34 -200 V-314 Q-34 -322 -26 -322 H26 Q34 -322 34 -314 V-200 H22 V-302 H-22 V-200Z", WOOD)
                 + oval(-52, -12, 12, 12, INK) + oval(52, -12, 12, 12, INK)
                 + path("M-80 -48 V-198 Q-80 -222 -56 -222 H56 Q80 -222 80 -198 V-48 "
                        "Q80 -24 56 -24 H-56 Q-80 -24 -80 -48Z", YELLOW)
                 + path("M-37 -180 V-65 M0 -180 V-65 M37 -180 V-65"),
                 f"translate(1330 {GROUND})")


def build():
    art = path(f"M0 0H{WIDTH}V{HEIGHT}H0Z", SKY, "none")
    art += path("M0 562 Q680 250 1920 620 V900 H0Z", SHADOW, "none")
    for x in (-100, 735):
        art += group(f"tent-{x}", path("M-235 0 L-50 -310 H160 L361 0Z", CREAM, "none")
                     + path("M-50 -310 L140 0 H361 L160 -310Z", "#e1d2b4", "none"),
                     f"translate({x} {GROUND})")
    art += path(f"M0 {GROUND}H{WIDTH}V{HEIGHT}H0Z", SAND, "none")
    art += army() + chart()
    art += group("crate", oval(0, 0, 169, 15, SHADOW)
                 + path(f"M-139 0V-{CRATE_HEIGHT}H139V0Z", WOOD)
                 + path("M-139 -65 H139"), f"translate(295 {GROUND})")
    art += stickman(295, GROUND-CRATE_HEIGHT, 562, "pitch",
                    (-6, ("angry", "dot", "shout")), ("alexander", "king"), 1)
    art += oval(1180, GROUND, 110, 15, SHADOW)
    art += stickman(1180, GROUND, 497, "fold", (0, ("none", "dot", "flat")),
                    ("lead", "soldier"), -1)
    art += suitcase()
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" '
            f'stroke="{INK}" stroke-width="{LINE}" stroke-linecap="round" stroke-linejoin="round">\n'
            + art + "</svg>\n").encode()


def check(data):
    try:
        saved = OUTPUT.read_bytes()
        root = ET.fromstring(saved)
    except (OSError, ET.ParseError) as error:
        sys.exit(str(error))
    tags = {node.tag.split("}")[-1].lower() for node in root.iter()}
    ids = {node.get("id") for node in root.iter()}
    count = sum(bool(name and name.startswith("rank-") and name[5:].isdigit()) for name in ids)
    if (saved != data or count < 80 or tags & {"image", "text", "filter"}
            or any("gradient" in tag for tag in tags)):
        sys.exit("SVG validation failed")
    print(f"OK flat_b.svg | exact rebuild | valid XML | vector only | {count} crowd soldiers + lead")


if __name__ == "__main__":
    if "--check" in sys.argv:
        check(build())
    else:
        OUTPUT.write_bytes(build())
