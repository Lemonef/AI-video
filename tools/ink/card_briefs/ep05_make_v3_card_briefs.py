"""Write one pipeline brief per ep05 v3 card (one card per job; the bar = the 3 samples Zen passed 2026-12-21).

Word times come from the voice files, never typed by hand: CARDS names the first word of the cut and of the next one.
Run: python tools/ink/card_briefs/ep05_make_v3_card_briefs.py Card [Card ...]"""
import json
import pathlib
import sys

import ep05_cards_m2_m3
import ep05_cards_m4_m5
import ep05_cards_m6_m9

ROOT = pathlib.Path(__file__).resolve().parents[3]
EP = "videos/pastly-life/05-alexander-ink"
WORDS = json.loads((ROOT / EP / "assets/vo/words.json").read_text(encoding="utf-8"))
VOICE = json.loads((ROOT / "engine/ink/ep05/voice.json").read_text(encoding="utf-8"))
HEARD = {"aryan": "Arrian"}   # names the speech tool misheard
LEAD = 0.08   # the picture cuts just before its first word

# name: (beat, first word or None = beat start, word that starts the NEXT cut or None = next beat, kind, stickers, design)
CARDS = {
    "Treasure": ("b3", "ran", None, "interrupt, loud", ["helmet_full"], """
Game loot-chest moment: the "treasure" is one helmet of water.
- Background: flat deep purple (#4b2e83) with slow turning flat sunburst wedges in a lighter purple, edge to edge.
- Start: a wooden treasure chest, drawn in SVG with flat fills and 9 px dark outline (planks, brass bands, lock), about 900 px wide, closed, centre low, base at y 1000. It shakes harder and harder. From the left and the right edge one `you_thirsty` each (about 700 px high, the right one flipped) leans in, partly cut off by the edge, staring at the chest.
- "in a helmet": the lid flies open (it turns back, the dark inside shows), flat yellow light wedges shoot up out of it, a short white flash. `helmet_full` rises out of the chest to the middle, about 520 px high, with a bounce, always drawn behind the front wall of the chest while it is still inside.
- "treasure": "+1 WATER" slams in at the top, Marker about 170 px, yellow with thick dark outline; both men hop once and become `you_stand`. Hold with the helmet bobbing and the rays turning.
Text: only "+1 WATER"."""),
    "ArrianWrites": ("b6", "aryan", None, "explain, white", [], """
The sentence Arrian writes becomes the men it describes.
- White background. Left: `arrian_write` about 700 px high, fully in frame, x centre about 330, foot at y 960. "ARRIAN" in Marker about 120 px above him lands on his name, with "~450 years later" in Hand about 56 px right under it.
- Six soldiers stand there from frame 0: `you_thirsty`, 370 px high, slumped and swaying, x 710, 926, 1142, 1358, 1574, 1790, feet at y 960. On "says" a thick ink line runs out from his pen along the ground at y 960 to the right edge, under their feet; each hops a little as it passes.
- "picked up": a wave goes from left to right, one man every 4 frames: each does a quick squash and stretch and becomes `you_stand`, 480 px high. Small "up" ticks (three short ink lines) flash over each head.
- "every man had just had a drink": over each head a big flat blue water drop with dark outline pops in, left to right. On "drink" all six drops turn into thin dotted outlines at the same moment: the drink was never there. The men stay upright. Hold, all six give a tiny hop.
Text: only "ARRIAN" and "~450 years later"."""),
    "EmptyFull": ("b8", None, "how", "interrupt, loud", ["helmet_empty"], """
The soldier's battery is charged by an empty helmet.
- Background: flat dark red-grey (#5b3a3a). `you_thirsty`, about 860 px high, left of centre (x about 520), feet cut off by the bottom edge. To the right of his head a huge phone battery sign (SVG: white fill, 14 px dark outline, small cap), about 620 x 300 px, centre about x 1250 y 300, almost empty: one thin red sliver that blinks. "3%" in Marker about 150 px, red, under the battery. This is all there from frame 0; the soldier sways.
- "an empty helmet": `helmet_empty`, about 460 px high, slams in low right (x about 1480, y centre about 790) and rocks. It is bone dry: the drawing has a blue drop at its opening, clip that away (clipPath) so no water is seen at all.
- "feels like": a thick black cable draws itself from the helmet to the battery and plugs in with a small jolt.
- "a drink": the battery races from the red sliver to full green in 10 frames, "3%" counts up to "100%" in green, the background snaps to bright green (#7ed957), the soldier squashes, stretches and becomes `you_stand` (about 900 px high) with one hop. Hold: battery pulses, helmet still visibly empty.
Text: only the percent number."""),
    "HeatChart": ("b9", "and", None, "explain, white", ["mule_dead"], """
Every dead mule becomes a dinner, and every one gets the same official cause.
- White background, one ground line at y 930. Middle: `you_stand`, about 560 px high, x 960. The first mule (left) and the first bowl (right) are already falling into the picture at frame 0.
- Left side fills with a pile of `mule_dead`, each 400 px wide (240 px high): three on the ground at x 210, 390, 570, then two on them at x 300, 480, then one on top at x 390; the pile stays between x 10 and 770. Right side fills with a pile of dinner bowls between x 1180 and 1860: flat red-brown clay bowls drawn in SVG with a 8 px dark outline, a heap of brown meat and two steam lines, each about 250 px wide, stacked 3, 2, 1 like the mules.
- "every time one does": the first mule lands with a thud on "does"; the same moment the first bowl lands on the right. The pairs then follow faster and faster until "dinner": six mules, six bowls, always the same number on both sides. The soldier's head-turn: he hops a little with every thud.
- Every mule gets a paper tag with "HEAT" as it lands: white tag, dark outline, slightly turned, red Marker about 56 px, hung on a leg, readable, not covering another tag.
- "nobody": both piles freeze. "asks": the soldier becomes `you_side_eye` and one extra bowl slides from the right to his feet. Hold; only the steam moves.
Text: only "HEAT" on the tags."""),
    "SideEye": ("b10", None, None, "interrupt, loud", ["mule"], """
An interrogation in two spotlights: the hungry soldier and the last living mule.
- Background nearly black (#17151a). From frame 0 one hard-edged flat pale yellow spotlight cone and its floor ellipse stand on `you_stand`, about 800 px high, x about 480, feet at y 1000. The mule is already there in the dark on the right, as a dim shape (the cutout at about 25% brightness).
- "the heat": he becomes `you_side_eye` and slides his weight a little toward the right.
- "only kills the ones": a second spotlight clunks on at the right, on the mule in full colour: one `mule`, about 700 px high, x about 1400, feet at y 1000, flipped so it faces him. Its eye in the drawing is closed. Measure the place of the closed eye in the PNG; keep it closed now.
- "you can eat": a big flat knife and fork (SVG, light grey fill, 9 px dark outline, each about 330 px long) pop up left and right of the soldier like crossed badges at chest height without covering his face; a white napkin (SVG) lands under his chin. The same moment the mule's eye pops wide open: a white circle with dark outline and a small dot looking at him, drawn in SVG over the closed eye (allowed here), with three short alarm lines over the ears.
- After "eat": the mule slides sideways out of its light in small stiff hops toward the right edge until a third of it is cut off; its spotlight follows a moment later. The soldier does not move. Hold.
No text."""),
    "FarWater": ("b11", "but", "because", "explain, night then day", ["sun"], """
Two drops of water, too far apart for one night.
- Background flat navy (#1f2d50) with about 30 small flat stars and a big flat pale moon (SVG, about 190 px) high at the left. Ground: one flat dark sand band with a dark outline, slightly curved, top edge at about y 820. Everybody stands on that edge.
- "the water": two huge flat blue drops (SVG, dark outline, small white highlight shape, about 430 px high) stand side by side in the middle, touching.
- "far apart": they are ripped apart: one shoots to the left edge, one to the right edge (each about 300 px high at the end, fully in frame), and a thick white dotted line stretches between them along the ground, with a small shake when they stop. `you_walk`, about 430 px high, starts walking from the left drop, with a step bounce.
- "some mornings": he is at about a third of the line, the moon slides down behind the ground at the left.
- "the sun comes up": the sky snaps from navy to hot orange (#f59a3c), stars gone, the ground turns bright sand, and `sun` (about 420 px) jumps up over the ground at the right of the middle with a hard bounce, behind the line.
- "you're still walking": he is only halfway. He gets slower, becomes `you_thirsty` for the last step, about 430 px high, and the right drop slides a little further away from him. Hold with sweat and a slow step.
No text."""),
}

CARDS.update(ep05_cards_m2_m3.CARDS)
CARDS.update(ep05_cards_m4_m5.CARDS)
CARDS.update(ep05_cards_m6_m9.CARDS)

RULES = """# Rules

- Whole frame used, 1920x1080, 30 fps. The main thing is at least a third of the frame high. Things may be cut by the edge only where the design says so. No element covers a face or a word.
- Never draw a person or an animal in code: use the PNG cutouts. Props that are not in the list are drawn in SVG as flat fills with a thick dark `INK` outline, no gradients, no glow, no grey boxes.
- The first frame is already full: no empty opening, no blank half of the frame. Something acts at least every 1.5 s, by a clear action, never only a slow zoom; the last pose may hold up to 2 s with small life in it.
- Feet stand on the drawn ground. Heads, hands and words stay inside the frame.
- Each step lands on its spoken word: use the word times below through named constants and `t()`.
- `useCurrentFrame()` is 0 at the start of the card. Do not add audio. Do not add a composition.
- Animation is a pure function of the frame: no state, no timers, no Math.random.
- No text except the words given."""

PROTECTED = ["tools/**", "docs/**", "videos/**", "public/**", "tests/**", "package.json", "package-lock.json", "tsconfig.json",
             "engine/ink/Root.tsx", "engine/ink/ep04/**", "engine/ink/compositions/**", "engine/ink/ep05/voice.json",
             *[f"engine/ink/ep05/{n}.tsx" for n in ("cards", "crossing", "desert", "episode", "interrupts", "journey", "kit", *(f"minute{i}" for i in range(1, 10)))],
             "engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx"]


def cut(name):
    """(absolute start, seconds, [(word, seconds from the card start)])"""
    beat, first, end = CARDS[name][:3]
    words = [(w.get("word") or w.get("w") or w.get("text"), w.get("start", w.get("s", 0))) if isinstance(w, dict) else tuple(w[:2]) for w in (WORDS[beat]["words"] if isinstance(WORDS[beat], dict) else WORDS[beat])]
    base = VOICE[beat]["start"]
    index = [w for w, _ in words].index
    first = index(first) if first else 0
    start = base + (words[first][1] - LEAD if first else 0)
    if end:
        last = index(end, first + 1)   # the first one after the card starts
        stop = base + words[last][1] - LEAD
    else:
        stop, last = VOICE[f"b{int(beat[1:]) + 1}"]["start"], len(words)
    return start, stop - start, [(w, base + s - start) for w, s in words[first:last]]


def write(name):
    _, _, _, kind, stickers, design = CARDS[name]
    _, sec, words = cut(name)
    slug = f"ink-ep05-v3-card-{name.lower()}"
    head = {"id": slug, "type": "creative", "risk": "high", "repo": "D:/AI-video", "gates": ["python tools/tsc_in_worktree.py"],
            "protected": PROTECTED + [f"engine/ink/ep05/v3/{n}.tsx" for n in CARDS if n != name],
            "context_files": ["engine/ink/ep05/v3/samples.tsx", "engine/ink/ep05/v3/people.tsx", "engine/ink/compositions/BuildCardProof.tsx",
                              f"{EP}/assets/ink/sheets/card_soldier.png", *[f"{EP}/assets/ink/stickers/{s}.png" for s in stickers if s != "sun"], *[f"videos/pastly-life/04-pompeii-ink/assets/ink/stickers/{s}.png" for s in stickers if s == "sun"]],
            "shared_context": [], "plan_check": f"docs/briefs/{slug}.plan_check.md"}
    text = f"""---json
{json.dumps(head)}
---
# Goal

One card for the Pastly ep05 video: {name} ({kind}), {sec:.2f} s = {round(sec * 30)} frames. It must look as good as the three finished cards in samples.tsx, which the owner passed.

# Files

- `engine/ink/ep05/v3/{name}.tsx` (new): exports the component {name}. Nothing else changes.

# Voice, seconds from the card start

{' '.join(f'{HEARD.get(w, w)} ({s:.2f})' for w, s in words)}

# Design
{design.strip()}

# Art

Person, Sticker and Ghost in people.tsx place the cutouts by their feet (x = middle, foot = y of the feet, h = height). People are in ink/cast_card (you_stand, you_thirsty, you_walk faces right, you_side_eye, you_shrug, you_run faces right, you_asleep, alex_stand, alex_walk faces right, alex_point points right, alex_proud, alex_sulk standing with hanging head, alex_ignore looking up and away, you_refuse sitting with folded arms, queen, cyrus, nearchus, officer_clap, officer_cry, arrian_write, arrian_point points right), props in ink/stickers ({', '.join(stickers) or 'none needed'}). At run time people are served from ink/cast_card (Person) and only the props from ink/stickers (Sticker); mixing them up breaks the render. The sun sticker comes from the ep04 folder and is served from ink/stickers too. Helpers At, Marker, Hand, Svg, Draw, pop, soft, slam, ramp, shake, t come from BuildCardProof.

{RULES}

# Done when

- `python tools/tsc_in_worktree.py` passes and only the one new file is added.
- The report lists, for each step of the design: frame number, and x, y, height of every main element, and says that nothing overlaps a face or leaves the frame by accident. If a render is not possible in the sandbox, say so; do not claim one.
- Work only inside the repo. Do not commit.
"""
    (ROOT / f"docs/briefs/{slug}.md").write_text(text, encoding="utf-8", newline="\n")
    print(slug, f"{sec:.2f}s", f"cut at {cut(name)[0]:.2f}", words[0], words[-1])


def stamp(name, note):
    """Write the plan check once the review was applied: --stamp "<who checked, what changed>"."""
    sys.path.insert(0, "D:/second-brain/tools")
    from pipeline.brief import plan_check_hash
    brief = ROOT / f"docs/briefs/ink-ep05-v3-card-{name.lower()}.md"
    try:
        digest = plan_check_hash(brief)
    except Exception:   # older signature takes the text
        digest = plan_check_hash(brief.read_text(encoding="utf-8"))
    brief.with_name(brief.stem + ".plan_check.md").write_text(
        f"# Plan check: {brief.stem}\nbrief-sha256: {digest}\n\n{note}\n\nVERDICT: PASS\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    args = sys.argv[1:]   # name the cards: rewriting a built card voids its stamp
    note = args.pop(args.index("--stamp") + 1) if "--stamp" in args else ""
    for card in [a for a in args if a != "--stamp"]:
        write(card)
        if note:
            stamp(card, note)
