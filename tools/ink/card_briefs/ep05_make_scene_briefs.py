"""Write only the two masters and three stage-06 scene samples for ep05."""
import json
import sys
from pathlib import Path

sys.path.insert(0, "D:/second-brain")
from tools.pipeline.brief import BriefError, load_brief, plan_check_hash  # noqa: E402

REPO = Path("D:/AI-video")
EP = "videos/pastly-life/05-alexander-ink"
INK = f"{EP}/assets/ink"
OLD = "videos/pastly-life/04-pompeii-ink/assets/ink"
BAKER = f"{OLD}/sheets/master_baker.png"
STYLE = [f"{OLD}/scenes_v2/{name}.png" for name in ("s03-door-eruption", "s66-pliny-shore")]
PROTECTED = [
    "tools/**", "engine/**", "tests/**", "docs/**", "package.json", "package-lock.json",
    "tsconfig.json", "conftest.py", "**/conftest.py", "pytest.ini", "pyproject.toml", "setup.cfg",
    "videos/pastly-life/01-eiffel-ink/**", "videos/pastly-life/02-blackbeard-ink/**",
    "videos/pastly-life/03-brinksmat-ink/**", "videos/pastly-life/04-pompeii-ink/**",
    f"{INK}/art_manifests/**", f"{INK}/cards/**", f"{EP}/final/**", f"{EP}/assets/thumbs_art/**",
]
# fnmatch has no exclude rules. Protect every prefix and divergence from briefs/.
for i, char in enumerate("briefs/"):
    prefix = f"{EP}/script/" + "briefs/"[:i]
    PROTECTED.append(f"{prefix}[!{char}]*")
    if i:
        PROTECTED.append(prefix)

SOLDIER_BODY = ("Stickmen with oversized plain round white heads, no nose, ears or hair, dot eyes, simple brows "
            "and mouth, thin solid BLACK stick arms and legs, white cartoon gloves and brown leather sandals. "
            "Keep limbs distinct and silhouettes clear.")
BODY_CUE = SOLDIER_BODY.replace("thin solid BLACK stick arms and legs",
                                "thin white ink-outlined arms, thin solid black stick legs")
HELMET_REF = f"{EP}/assets/thumbs_art/v1_T1_art.png"
HELMET_LABEL = ("HELMET PROP ONLY: copy the shape of the bronze helmet being poured "
                "(not the people, colours, orange sky or Alexander's crested helmet)")
PEOPLE_CUE = BODY_CUE + " Show weight and effort in the pose. Nobody looks at the viewer."
HELMET = ("One dull bronze Greek helmet with a deep rounded dome, thick rolled rim, a small round cheek disc on each side, no crest.")
COSTUME = {
    "alexander": ("Alexander on foot, never on a horse. A muted red cloak pinned at one shoulder, simple white "
                  "diadem band outlined in ink, small plain bronze Greek cuirass over an ivory tunic. No shield."),
    "soldier": ("The viewer-soldier, an ordinary Macedonian infantryman in a short faded olive tunic, dusty sandals, a flat "
                "brown leather waterskin on a cross-body strap at the right hip and a round dark wooden shield "
                "with a broad bronze rim on the left arm. Bare head, no diadem, cloak or cuirass."),
}
POSES = {
    "alexander": [
        "stand listening, nod thanks, reach with both hands, receive the helmet in both gloves, inspect the water inside the helmet, held open side up, lift the full helmet slightly with wrists turning outward, tip the helmet to pour water onto sand, hand back the empty helmet",
        "march left, stride right, walk away, swallow dryly, shield eyes from sun, turn to look back, point to horizon, glance away from fire",
        "address council, wait in silence, drop tent flap, step out, raise palm to halt, point left, crouch scraping beach pebbles, beckon men forward",
    ],
    "soldier": [
        "stand watch, sag over shield, swallow with chin up, stare down at splash, lift gaze, straighten shoulders, raise shield, step forward",
        "march left, march away, squeeze empty waterskin, shade eyes, sink shin deep, push wagon wheel, sit exhausted, nod off walking",
        "plant shield, hold the line, wipe eyes, hurry uphill, watch runners approach, lean on shield, scrape beach pebbles, look up the line",
    ],
}
LOOK = ("Hand-inked storybook scene, wide 16:9. Thick crisp charcoal outlines, muted vintage colour grading, "
        "smooth fills, soft cel shading with one simple shadow shape per form and grounded contact shadows. "
        "One connected set fills every edge with depth from near to far. Gedrosian desert, Makran coast, "
        "325 BC. Harsh white morning sun from upper left, pale ochre sand, bare brown ridges softened by heat haze.")
SHOT = {
    "s01-shield": "MEDIUM at soldier eye level, exactly one soldier left of centre, head to knees filling 72% of frame height, eyes up and right toward Alexander off frame. Lower legs and sandals outside frame.",
    "s03-relay": "WIDE at soldier eye level, small figures in a big landscape; the land fills most of the frame. Exactly two runners side by side in full stride moving right, just right of centre, shoulders almost touching; nearer man 28% of frame height watching the path, partner half a step behind at 25% looking down at the helmet between them.",
    "s02-spill": "CLOSE, camera at standing soldier eye height, tilted down. Exactly one figure, Alexander just right of centre, framed from the lower cuirass at his waist to his sandals at 65% of frame height, sandals just above the lower fifth. Head, mouth and shoulders outside frame above the top edge.",
}
SCENES = {
    "s01-shield": ("soldier", "You're one of Alexander's soldiers. You're dying of thirst.",
        "Moments after the pour, at the same spot. The viewer-soldier sags over the shield, shoulders slumped, cracked lips, "
        "swallowing hard, eyes up and right toward Alexander off frame. "
        "Sandal prints curve into a dry wash between shelves of fractured rock."),
    "s03-relay": ("soldier", "A few men found a little water in the rocks and ran it to him in a helmet, like treasure.",
        "Before the handoff. Two other light-armed infantrymen, nearer in a sand tunic, partner in a faded "
        "blue-grey tunic, no waterskin, no shield, bare heads. Each steadies one side of the same level, "
        "upturned helmet between them. A bright rim of water catches the light inside. No spill. Their tracks lead "
        "back to a tiny wet seam under a sunlit split rock at left. Wind ripples cross the foreground. "
        "Leave open sky above the pass at right. " + HELMET),
    "s02-spill": ("alexander", "And Alexander just poured a helmet of water into the sand.",
        "At the pour. Both gloves hold the helmet at waist height fully inside the frame, rim and lip included, with clear space between the helmet and the top edge, "
        "tipped outward away from his body. One unbroken thread falls from the lip to a flat black pebble "
        "on the sand in front of his sandals, in the lower fifth of the frame. Show the whole drop and the first small dark splash. A heel print and layered shale "
        "at the edge of the wash give depth. No puddle. " + HELMET),
}


def write(key, out, context, goal, refs, prompt, review, *, scene=False):
    jid = f"ep05-{key}"
    manifest = f"{INK}/art_manifests/{jid}.json"
    gate = f"python -I tools/ink/check_art.py {manifest}"
    brief = REPO / EP / "script/briefs" / f"{jid}.md"
    plan = brief.with_suffix(".plan_check.md")
    front = dict(id=jid, type="creative", risk="high", repo=REPO.as_posix(), builders=["codex"],
                 gates=[gate], protected=PROTECTED, context_files=context,
                 plan_check=plan.relative_to(REPO).as_posix())
    prerequisite = ("Run only if the referenced master sheet PNG exists and is committed on main "
                    "(`git ls-tree --name-only main -- <path>` lists it). If any reference file is missing, stop and "
                    "report. Do not generate.\n" if scene else "")
    batch = ("\nAfter all three samples exist, Claude displays them together beside the approved ep04 style "
             "images and checks camera distance, pose, prop placement within the frame and colour before bulk "
             "approval. Do not save a contact sheet." if scene else "")
    if key in ("sheet-alexander", "s02-spill", "s03-relay"):
        context.append(HELMET_REF)
        refs += f"\n- {HELMET_LABEL}: {HELMET_REF}"
        review += " A helmet shaped like the thumbnail's poured helmet passes; small cheek guards are fine."
    if scene:
        review += (" Figure heights are targets. Within 10 percentage points of each target passes. "
                   "Redo only for larger scale deviations. Framing rules (e.g. the helmet fully in frame) win over the height band; in s03 the nearer man must be taller than his partner. Reject rougher texture only if it shows hatching, "
                   "stipple or grain. Otherwise note any extra roughness in the report.")
    body = f"""# Goal
{goal}

# Files
- {'MODIFY' if (REPO / out).exists() else 'NEW'} `{out}`

# Steps
{prerequisite}Use built-in image generation at 16:9, at least 1672x941. Pass these references.
{refs}
Send the prompt verbatim. Save only the named PNG. Inspect it full size beside the references. {review} If both tries miss, save the closest candidate at the target path and report its flaws plainly. Claude judges it. Never finish two tries without a file.

PROMPT:
{prompt}
No text, letters, numbers, logos, photorealism or 3D.

# Done when
The PNG exists and `{gate}` prints OK. Report the visual comparison and any weak areas.{batch}
"""
    brief.parent.mkdir(parents=True, exist_ok=True)
    (REPO / manifest).parent.mkdir(parents=True, exist_ok=True)
    brief.write_text("---json\n" + json.dumps(front) + "\n---\n" + body, encoding="utf-8", newline="\n")
    (REPO / manifest).write_text(json.dumps(dict(kind="plates", files=[out])) + "\n", encoding="utf-8")
    plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nVERDICT: PENDING\n",
                    encoding="utf-8", newline="\n")
    try:
        load_brief(brief)
    except BriefError as exc:
        if str(exc) != "creative/high-risk brief needs a valid plan_check file: last line must be VERDICT: PASS":
            raise
        print(f"{jid}: load_brief blocked pending review", file=sys.stderr)
    print("OK", jid)


def main():
    masters = {who: f"{INK}/sheets/master_{who}.png" for who in COSTUME}
    for who, costume in COSTUME.items():
        rows = "\n".join(POSES[who])
        props = ("Only in the five helmet-carrying cells (action row one, cells 4 through 8): one dull bronze Greek helmet, held in both gloves, "
                 "opening upward like a bowl in cells 4-6 and 8; in cell 7 tilt the helmet opening downward to pour; never worn on his head; one dull bronze Greek helmet with a deep rounded dome, thick rolled rim, a small round cheek disc on each side, no crest."
                 " He pours by tipping the helmet itself. No helmet in other cells. No jug, jar, cup or any other "
                 "vessel anywhere on the sheet."
                 if who == "alexander" else
                 "Sling the shield on the back when both hands are busy. No helmet in any cell.")
        prompt = f"""One 16:9 character master sheet on pure white, Macedonian army, 325 BC. Repeat ONE character throughout.
{SOLDIER_BODY if who == "soldier" else "Same stickman body as the reference sheet: thin white ink-outlined arms, thin solid black stick legs, white cartoon gloves, brown sandals, same plain round head."} {costume} Thick clean black ink, flat cel colour, light shading. {"Match the baker sheet proportions and spacing. No baker costume" if who == "soldier" else "Match the reference sheet proportions, spacing and limb drawing. No soldier costume, shield or pouch"}, borders or overlapping cells.
Top row of six full figures in order: front, three-quarter front, left profile, right profile, three-quarter back, back.
Three rows of eight full-body actions each. {props}
{rows}
Bottom row of twelve head and neck studies: calm, thirsty, exhausted, startled, worried, doubtful, thoughtful, grateful, sad, relieved, hopeful, determined."""
        # Alexander attempt 1 (12-20) copied the baker sheet's white outlined limbs and wore the helmet: the soldier sheet,
        # already on main, is his only body reference so both men share one body drawing.
        ref = masters["soldier"] if who == "alexander" else BAKER
        label = ("FORMAT, STYLE AND BODY (not the costume, shield or pouch)" if who == "alexander" else "FORMAT AND STYLE ONLY")
        write(f"sheet-{who}", masters[who], [ref], f"One ep05 master character sheet for {who}.",
              f"- {label}: {ref}", prompt,
              "Redo for missing cells, costume drift, illegible silhouettes, overlap or lettering"
              + (", limbs drawn differently from the soldier reference, a worn helmet, a jug, jar, cup or any vessel other than the helmet (a helmet shaped like the thumbnail's poured helmet is not a vessel), or a helmet held dome-up instead of open side up (except cell 7, where the opening tilts downward to pour)." if who == "alexander" else "."))
    for key, (who, vo, action) in SCENES.items():
        identity = masters[who]
        role = ("BODY STYLE ONLY (stickman build and line weight; these are NOT the same man)"
                if key == "s03-relay" else "CHARACTER IDENTITY")
        refs = (f"- {role}: {identity}\n"
                f"- STYLE MATCH (copy ink, shading, grading and set richness only, never framing, place or people): "
                f"{STYLE[0]} and {STYLE[1]}")
        people = PEOPLE_CUE
        checks = "count, gaze, costume or action"
        if key == "s02-spill":
            people = ("Thin white ink-outlined arms, thin solid black stick legs, white cartoon gloves, brown leather sandals. "
                      "Lower edge of a plain bronze Greek cuirass over an ivory tunic. Show only the lower "
                      "hem of the muted red cloak behind his planted legs.")
            checks = "count, crop, costume or action"
        elif key == "s01-shield":
            people = PEOPLE_CUE.replace(' and brown leather sandals', '') + " " + (COSTUME[who].replace("dusty sandals, ", "")
                .replace("rim on the left arm.", "rim, left arm hanging, shield strap still on the forearm."))
        prompt = f"""COMPOSITION: {SHOT[key]}
{LOOK}
{people}
{action}
Avoid blank backgrounds, flat clipart, hatching, stipple, grain, orange cast, glossy surfaces, glow and bloom."""
        write(key, f"{INK}/scenes/{key}.png", [identity, *STYLE], f'{SHOT[key]} Ep05 VO: "{vo}"',
              refs, prompt, f"Redo for incorrect {checks}, tangled limbs, missing shadows, flatter art, or lettering.", scene=True)


if __name__ == "__main__":
    main()

