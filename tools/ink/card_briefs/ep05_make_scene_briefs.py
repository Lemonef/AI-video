"""Write selected ep05 briefs. Default to the two masters and three samples."""
import argparse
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
CLEAN_LOOK = ("Hand-inked storybook scene, wide 16:9. Thick crisp charcoal outlines, muted vintage colour grading, "
        "smooth fills, soft cel shading with one simple shadow shape per form and grounded contact shadows. "
        "One connected set fills every edge with depth from near to far. ")
LOOK = CLEAN_LOOK + "Gedrosian desert, Makran coast, 325 BC. "
INLAND = "Gedrosian inland desert, 325 BC. No sea, no water in the distance."
RIVER = "Hyphasis valley, inland India, 326 BC. No sea, no water in the distance. Only the local river where specified."
BEACH = "Gedrosian beach, 325 BC. Show the sea beyond the shingle at far right."
PLACE = {
    "s07-bowl": INLAND,
    "s11-stride": INLAND,
    "s12-bank": RIVER,
    "s13-king": RIVER,
    "s14-camp": RIVER,
    "s15-council": RIVER,
    "s16-coenus": RIVER,
    "s17-tent": RIVER,
    "s18-cheers": RIVER,
    "s19-cart": INLAND,
    "s20-halter": INLAND,
    "s21-alone": INLAND,
    "s22-stream": INLAND,
    "s23-flood": INLAND,
    "s24-debris": INLAND,
    "s25-beach": BEACH,
    "s26-choice": INLAND,
    "s27-divide": INLAND,
}
CARRIED = ("Upside-down open-face Greek helmet of dull bronze, held open side up with water, never worn. "
           "Rounded crown at the bottom, a U-shaped notch dipping from the front rim with a brow ridge as its "
           "curved bottom, two short hinged cheek pieces standing up beside the notch, no lugs, knobs or handles.")
SAMPLES = ("s01-shield", "s03-relay", "s02-spill")
SPILL = f"{INK}/scenes/s02-spill.png"
# Arrian 6.26. The samples and these cuts (first use of s06) span about 30 seconds.
# Preserve approved sample wording. Only a camera reversal can change the lit side.
POUR_LIGHT = "Harsh white HIGH morning sun from upper left"
LIGHT = {
    "s07-bowl": POUR_LIGHT,
    "s11-stride": "High sun from upper right",
    "s12-bank": "Low sun from left",
    "s13-king": "Low sun from right",
    "s14-camp": "Midmorning sun from right",
    "s15-council": "High left sunlight filtered through linen",
    "s16-coenus": "High left sunlight filtered through linen",
    "s17-tent": "Last light low from right",
    "s18-cheers": "Bright morning sun from left",
    "s19-cart": "Steep afternoon sun from right",
    "s20-halter": "Low evening sun from right",
    "s21-alone": "First light low from left",
    "s22-stream": "Night, cool moonlight from upper right",
    "s23-flood": "Middle of the night, dark blue shadows and silver moonlight from high left",
    "s24-debris": "Pale dawn light grazing from right",
    "s25-beach": "Late afternoon sun from left",
    "s26-choice": POUR_LIGHT,
    "s27-divide": POUR_LIGHT,
    "s01-shield": "Harsh white morning sun from upper left",
    "s02-spill": "Harsh white morning sun from upper left",
    "s03-relay": "Harsh white morning sun from upper left",
    "s04-thanks": POUR_LIGHT,
    "s05-faces": POUR_LIGHT + " and in front of the men, catching all three shield rims",
    "s06-file": POUR_LIGHT,
    "s28-stain": POUR_LIGHT,
    "s08-supper": "Late sun low on the right casting long shadows across camp",
    "s09-night": "Night. Cool moonlight from high left, silver edges on bronze, blue-grey sand and dark ridges under stars.",
    "s10-skin": "First light of dawn. Soft low light grazes the leather seams. Pale sky grades from cool blue above to warm straw at the horizon. The sun is not yet harsh. Pale ochre sand and bare brown ridges in dawn haze.",
}
SHOT = {
    "s07-bowl": "CLOSE looking down between two runners, only four gloves around the centred helmet at 60% height.",
    "s11-stride": "MEDIUM broadside, exactly two full walkers at 80% height, Alexander left and you right.",
    "s12-bank": "WIDE from the landward side looking toward the ford, exactly seven men facing us at a slight angle, you nearest left at 42% height, six receding right.",
    "s13-king": "CLOSE, Alexander alone, head at 52% height on left, pointing arm below his jaw reaching right.",
    "s14-camp": "MEDIUM, three seated men, you at 65% height left, two neighbours right by the river.",
    "s15-council": "WIDE through parted tent flaps, Alexander standing left at 46% height, exactly five seated officers across the right.",
    "s16-coenus": "MEDIUM, exactly two officers, seated man low left, standing Coenus right at 78% height.",
    "s17-tent": "WIDE, four men, you and two companions seated left at 32% height, one standing officer beyond the fire at centre right.",
    "s18-cheers": "MEDIUM, exactly three men at 70% height, embracing pair left, you centre beside the royal tent on right.",
    "s19-cart": "WIDE, exactly five men, sick passenger on cart left, four walkers curving right, nearest at 36% height.",
    "s20-halter": "CLOSE, Alexander alone on right, head at 55% height behind an empty mule halter entering left.",
    "s21-alone": "MEDIUM, one seated soldier left at 54% height, empty dune to right.",
    "s22-stream": "WIDE, exactly two men, you kneeling left at 35% height, companion right beside a low tent.",
    "s23-flood": "MEDIUM, exactly two men running uphill right, you leading at 74% height, companion behind at 60%.",
    "s24-debris": "CLOSE straight down, zero people, paired sandals left and a trapped skin right.",
    "s25-beach": "WIDE, exactly six on foot, Alexander crouched at 40% height in the left foreground, five scouts watching behind him against pale cliffs.",
    "s26-choice": "MEDIUM over your left shoulder, you alone, olive shoulder left and helmet centred at 42% height above your shield.",
    "s27-divide": "MEDIUM, exactly eight men. Alexander in right-facing profile fills the left half, head 40% of frame height, helmet 30% directly below. You and six others form a smaller rank at right.",
    "s01-shield": "MEDIUM at soldier eye level, exactly one soldier left of centre, head to knees filling 72% of frame height, eyes up and right toward Alexander off frame. Lower legs and sandals outside frame.",
    "s03-relay": "WIDE at soldier eye level, small figures in a big landscape; the land fills most of the frame. Exactly two runners side by side in full stride moving right, just right of centre, shoulders almost touching; nearer man 28% of frame height watching the path, partner half a step behind at 25% looking down at the helmet between them.",
    "s02-spill": "CLOSE, camera at standing soldier eye height, tilted down. Exactly one figure, Alexander just right of centre, framed from the lower cuirass at his waist to his sandals at 65% of frame height, sandals just above the lower fifth. Head, mouth and shoulders outside frame above the top edge.",
    "s04-thanks": "MEDIUM at eye level, exactly three men waist up. Two runners left, Alexander right at 75% of frame height. Centre the level helmet at Alexander's CHEST height. His head bows over it, mouth well above the rim with a wide gap. Keep ridges low and the exchange against plain sky. No ground visible.",
    "s05-faces": "CLOSE at eye level, exactly three faces stepping back from left to right, each above its own shield rim, three rims in all. Heads fill 48%, 39% and 32% of frame height. Leave clear gaps between heads and space beyond the farthest so each head can be cropped alone.",
    "s06-file": "WIDE looking up the file, exactly eight men. Seven raised shields sweep from lower left toward Alexander on the right third. Nearest man 38% of frame height, leader 25%. Alexander is on slightly higher ground so his red cloak stands clear above the front rank against the ridge.",
    "s28-stain": "CLOSE looking straight down at the ground. No people, horizon, ridges or sky. Only a short segment of the pouring helmet lip enters at top centre. Centre the flat black pebble and leave a broad ring of clean sand around the impact.",
    "s08-supper": "MEDIUM at seated eye level, exactly three men and one live mule. Mule left, viewer-soldier centre at 65% of frame height, two companions behind. Keep the bowl and empty halter together on the lower right third.",
    "s09-night": "WIDE from a low rise, exactly seven men. Six march away from mid-left to upper right between ridges, nearest 28% of frame height. Keep the whole sleeper in the lower third with a clear strip of sand separating him from the rear marcher.",
    "s10-skin": "CLOSE in profile, exactly one soldier. Head fills 45% of frame height. Stack the entire flattened skin, limp spout and open mouth down the centre with room above the seams and below the chin.",
}
SCENES = {
    "s07-bowl": ("body", "He could have had that drink. You couldn't.",
        "Two gloves per side cradle the bronze clear of both cheek pieces. Leave sand around the whole contour and a sharp white glint in the still water between the guards. Leather wrist ties and a linen cuff edge the shot."),
    "s11-stride": ("both", "And the king? There's no horse. He's walking.",
        "Both look ahead and step right in sync, equally tired plain mouths under lifted chins. Separate the red cloak from your shoulder and keep both leading sandals equally buried in parallel furrows. A rawhide lash and jar neck flank the tracks."),
    "s12-bank": ("soldier", "his army told him no. Not one step further.",
        "You plant both sandals clear of your grounded shield. Six more bronze rims bar the crossing behind you. All eyes on the king off left. Leave a continuous strip of fields above the river bend. A spear butt and wicker creel frame your feet."),
    "s13-king": ("alexander", "And he gave in.",
        "His arm still points across the river but his eyes look off RIGHT toward the rank. Keep fingertip inside frame, jaw clenched and eyes above the soft ford. Bronze cloak pin and stitched sword belt catch the light."),
    "s14-camp": ("soldier", "You've walked all the way to India.",
        "You watch your awl draw thread through a frayed strap above your grounded shield. A soot-black pot leads right to neighbours murmuring face to face. Space three tied packs along the bottom."),
    "s15-council": ("alexander", "his speech, and asks if anyone disagrees.",
        "Alexander scans five closed mouths, palm up against bare canvas. Keep his glove separate from every face. Grey-haired Coenus sits among them. A bronze cup and folding stool frame the entrance. No applause."),
    "s16-coenus": ("body", "Then one older officer. Coenus.",
        "Isolate the lowered eyes and tight grip on a bronze cup below the standing man's face. Grey-haired Coenus looks steadily off left toward the king, lips just parting. A wool mantle hangs over a folding stool. No applause."),
    "s17-tent": ("soldier", "He won't see even his closest officers.",
        "Your shield lies flat on the ground beside you. Three bowed heads face the embers between a clay pot and bronze ladle. Leave the lane clear to the officer staring at a thick pale knot beside his face on the red-trimmed royal flap. Tent sealed."),
    "s18-cheers": ("soldier", "The whole camp shouts. Most of you are crying.",
        "Two men hug with one arm each, wet cheeks apart, free palms raised toward the red-trimmed flap. You shout through tears in the same direction. A dropped wool cap and tipped clay cup lie below."),
    "s19-cart": ("body", "So you smash the wagons.",
        "Passenger slumps against a wool roll as the file watches the long path around him. Isolate the sand-choked hub low left and two splintered upper spokes above it for separate crops. A yoke and cut traces lie across the rut."),
    "s20-halter": ("alexander", "and he decided to act like he didn't.",
        "He cuts his eyes away from the embers to the right. Hang the pale nose loop from a pack saddle so it frames one eye without crossing it. Keep the buckle left beside a shallow meat bowl."),
    "s21-alone": ("body", "When they wake up, everyone's gone. A few follow",
        "He looks along fading sandal prints toward the last heel mark below the crest. Leave bare sand beside his open empty hands. A loose sandal and rolled wool cloak rest behind his hip."),
    "s22-stream": ("soldier", "small stream, because it has water.",
        "You watch the stream enter your single leather skin, spout clear against pale stones, shield on back. Follow the narrow bank to your companion intent on a peg under his wooden mallet. Quiet ridge, slack guy ropes, no rain or surge."),
    "s23-flood": ("soldier", "You grab your weapons and run.",
        "Black water snaps the tent ropes low left beside a ripped peg and overturned wicker pannier. Both look uphill. Silhouette your shield and right-hand spear separately against the slope, tip inside frame."),
    "s24-debris": ("empty", "You camped there for the water.",
        "An adult sandal and a tiny child's sandal lie side by side in flattened wet reeds. Torn rope leads to a bulging stoppered waterskin wedged under a bent tent pole. No bodies or blood."),
    "s25-beach": ("alexander", "He digs into the gravel on the beach, and there's fresh water under it.",
        "Alexander scrapes beach gravel with one hand. Fresh water wells up between his fingers in the very hollow he digs. Keep the wet gravel and glint clear of his knees. A leather flask and spear shaft border the gravel."),
    "s26-choice": ("soldier", "Would you have drunk it?",
        "You look down at the water just placed in both gloves. Keep both thumbs apart on the near rim around an unbroken reflection. Your shield hangs from your left forearm, bronze edge and braided grip below the crown. No sip or spill."),
    "s27-divide": ("both", "is a king with water, and an army without.",
        "Alexander holds the full helmet level in both gloves at chest height, eyes down. Leave clear daylight between his mouth and the rim. Align a white glint on the water beneath his mouth. Seven dry faces watch across an empty gap. No drinking, tipping or spill."),
    "s01-shield": ("soldier", "You're one of Alexander's soldiers. You're dying of thirst.",
        "Moments after the pour, at the same spot. The viewer-soldier sags over the shield, shoulders slumped, small worried open mouth, "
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
    "s04-thanks": ("alexander", "He took it. He thanked them. And he",
        "The bareheaded runners in sand and faded blue-grey tunics carry no shields or waterskins. They watch Alexander nod thanks. "
        "Each supports one side of the rim with Alexander's glove beside his own, hands side by side, fingers never interlocking. "
        "Water level, no spill. The helmet stays at his chest, never near his mouth. Keep the white band and lowered brow distinct. " + HELMET),
    "s05-faces": ("soldier", "They look better. Stronger.",
        "Three bareheaded neighbours in sand, grey and faded blue tunics straighten together. Bright eyes nearest, "
        "middle chin lifting, far man's brows easing. All three look up at the same point off right. "
        "A knotted leather sling crosses the nearest bronze shield rim below the first man's mouth."),
    "s06-file": ("alexander", "up, as if every man had just had a drink.",
        "Seven tired bareheaded infantrymen in faded tunics lift round bronze-rimmed wooden shields to shoulder height "
        "as they step out after Alexander. Their eyes follow him as he strides right on foot, eyes ahead. "
        "A broken spear shaft and cracked clay water jar flank the near tracks."),
    "s28-stain": ("alexander", "From watching water hit the sand.",
        "One thin thread from the tipped rim hits the pebble. A few sharp droplets jump as a small uneven patch "
        "of pale sand turns dark beneath it. No puddle. A snapped sandal thong and clay jar sherd sit at the near corners."),
    "s08-supper": ("soldier", 'Out here, the mules keep dying "of the heat". And',
        "You sit facing a shallow clay bowl of cooked meat but cut your eyes left to the mule twitching one long ear. "
        "Your shield lies flat on the ground beside your right hip, off your arm and clear of your sideways glance. "
        "The live mule wears a buckled dark halter. The pale leather halter of a mule already eaten lies open beside the bowl on a reed mat, nose loop empty. "
        "Two bareheaded men in grey tunics study the cooking embers behind you. No gore."),
    "s09-night": ("soldier", "The sun kills too, so you walk at",
        "You bring up the rear, eyes on five bareheaded men in dusty tunics ahead. Six shields total, one per marcher. "
        "Separate the six moonlit rims along the bend. A soldier with no shield sleeps curled in the sand, cheek on his arm. "
        "A loose sandal and a rolled wool cloak lie beside him in the foreground."),
    "s10-skin": ("soldier", "night. But the water is far apart. So some",
        "Still walking, you tip your head back and squeeze your one brown waterskin between both gloves. "
        "Pinched stitched seams meet above the spout. Eyes on the gap above his open mouth. No drop. "
        "A taut leather strap over the near shoulder carries the weight of the shield on your back. Its bronze rim frames the shoulder."),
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
             "approval. Do not save a contact sheet." if key in SAMPLES else "")
    if key == "s28-stain":
        prerequisite = prerequisite.replace("master sheet PNG", "approved s02 PNG")
    if key in ("sheet-alexander", "s02-spill", "s03-relay"):
        context.append(HELMET_REF)
        refs += f"\n- {HELMET_LABEL}: {HELMET_REF}"
        review += " A helmet shaped like the thumbnail's poured helmet passes; small cheek guards are fine."
    elif key == "s04-thanks":
        context.append(SPILL)
        refs += f"\n- HELMET SHAPE ONLY (deep rounded dome and rolled rim, ignore pouring pose): {SPILL}"
        review += " Match the approved s02 helmet. Small cheek guards are fine."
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
    data = ("---json\n" + json.dumps(front) + "\n---\n" + body).encode()
    old = brief.read_bytes() if brief.exists() else None
    # Creating the PNG alone must never invalidate a reviewed brief.
    marker = b"\n# Files\n- "
    alternate = (data.replace(marker + b"NEW ", marker + b"MODIFY ", 1)
                 if marker + b"NEW " in data else data.replace(marker + b"MODIFY ", marker + b"NEW ", 1))
    if old not in (data, alternate):
        brief.write_bytes(data)
        plan.write_text(f"# Plan check: {jid}\nbrief-sha256: {plan_check_hash(brief)}\n\nVERDICT: PENDING\n",
                        encoding="utf-8", newline="\n")
    target = REPO / manifest
    payload = json.dumps(dict(kind="plates", files=[out])) + "\n"
    if not target.exists() or target.read_text(encoding="utf-8") != payload:
        target.write_text(payload, encoding="utf-8")
    try:
        load_brief(brief)
    except BriefError as exc:
        if str(exc) != "creative/high-risk brief needs a valid plan_check file: last line must be VERDICT: PASS":
            raise
        print(f"{jid}: load_brief blocked pending review", file=sys.stderr)
    print("OK", jid)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scenes", help="Comma-separated scene keys")
    parser.add_argument("--sheets", action="store_true")
    args = parser.parse_args()
    default = args.scenes is None and not args.sheets
    selected = SAMPLES if default else ()
    if args.scenes is not None:
        selected = dict.fromkeys(k.strip() for k in args.scenes.split(","))
        for key in selected:
            if key not in SCENES:
                parser.error(f"unknown scene: {key!r}")
    masters = {who: f"{INK}/sheets/master_{who}.png" for who in COSTUME}
    for who, costume in COSTUME.items():
        if not (default or args.sheets):
            continue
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
    for key in selected:
        who, vo, action = SCENES[key]
        if key in PLACE:
            write_scene(key, who, vo, action, masters)
            continue
        identity = masters[who]
        role = ("BODY STYLE ONLY (stickman build and line weight; these are NOT the same man)"
                if key in ("s03-relay", "s05-faces") else "CHARACTER IDENTITY")
        if key == "s28-stain":
            identity = SPILL
            role = "POUR CONTINUITY ONLY (match pebble, sand, splash and lip curvature of the same deep rounded helmet; show only the rim segment)"
        context = [identity, *STYLE]
        if key in ("s04-thanks", "s06-file"):
            context.append(masters["soldier"])
            role += f" (Alexander): {identity}\n- BODY STYLE ONLY (other men)"
            identity = masters["soldier"]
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
        elif key == "s28-stain":
            people = "No hands, feet, faces or reflections of people. Only the lip of the helmet is visible."
            checks = "crop, water thread or impact"
        elif who == "alexander":
            people = (PEOPLE_CUE.replace("no nose, ears or hair", "no nose or ears") + " " + COSTUME[who]
                      + " Keep Alexander's blond hair beneath the diadem. No helmet worn. Other men hairless.")
        elif key in ("s08-supper", "s09-night", "s10-skin"):
            costume = COSTUME[who]
            if key == "s08-supper":
                costume = costume.replace("on the left arm", "on the ground beside him")
            elif key == "s10-skin":
                costume = costume.replace(" at the right hip", "").replace("on the left arm", "on the back")
            people += " " + costume
        light = LIGHT[key]
        if key == "s28-stain":
            light += ", pale ochre sand fills the frame."
        elif key not in ("s09-night", "s10-skin"):
            light += ", pale ochre sand, bare brown ridges softened by heat haze."
        if key in ("s04-thanks", "s05-faces", "s06-file"):
            light += " No sunburst or glow behind ridges."
        if key not in SAMPLES and key != "s09-night":
            light += " Keep the sun disc outside the frame."
        prompt = f"""COMPOSITION: {SHOT[key]}
{LOOK}{light}
{people}
{action}
Avoid blank backgrounds, flat clipart, hatching, stipple, grain, orange cast, glossy surfaces, glow and bloom."""
        write(key, f"{INK}/scenes/{key}.png", context, f'{SHOT[key]} Ep05 VO: "{vo}"',
              refs, prompt, f"Redo for incorrect {checks}, tangled limbs, missing shadows, flatter art, or lettering.", scene=True)


def write_scene(key, who, vo, action, masters):
    style = [f"{INK}/scenes/{name}.png" for name in ("s01-shield", "s03-relay")]
    refs = [("STYLE ONLY (clean ink, shading and depth, ignore sun disc, props and people)", p) for p in style]
    people = ""
    if who != "empty":
        people = PEOPLE_CUE.replace("no nose, ears or hair", "no nose or ears")
        people += " No helmets worn. Bare heads, hairless except where specified. Only the viewer-soldier wears olive. Others wear sand or blue-grey tunics unless specified."
        if who in ("alexander", "both"):
            refs.append(("ALEXANDER IDENTITY", masters["alexander"]))
            people += " " + COSTUME["alexander"] + " Blond curls beneath the diadem."
        if who in ("soldier", "both"):
            refs.append(("VIEWER-SOLDIER IDENTITY", masters["soldier"]))
            costume = COSTUME["soldier"]
            if key in ("s12-bank", "s14-camp", "s17-tent", "s22-stream"):
                costume = costume.replace("on the left arm", "on the ground" if key != "s22-stream" else "on the back")
            if key == "s22-stream":
                costume = costume.replace("flat brown leather waterskin on a cross-body strap at the right hip", "brown leather waterskin in both gloves")
            people += " " + costume
        elif key != "s20-halter" and key != "s13-king":
            refs.append(("BODY STYLE ONLY (ignore costume and equipment)", masters["soldier"]))
    if key in ("s07-bowl", "s26-choice", "s27-divide"):
        refs.append(("HELMET SHAPE ONLY", f"{INK}/crops/s04-helmet.png"))
        action += " " + CARRIED
    goal = f'{SHOT[key]} Ep05 VO: "{vo}"'
    prompt = f"""COMPOSITION: {SHOT[key]}
{CLEAN_LOOK}{PLACE[key]} {LIGHT[key]}. Keep the sun disc outside the frame, even in reflections.
{people}
{action}
Avoid blank backgrounds, flat clipart, hatching, stipple, grain, orange cast, glossy surfaces, glow and bloom."""
    write(key, f"{INK}/scenes/{key}.png", [p for _, p in refs], goal,
          "\n".join(f"- {label}: {p}" for label, p in refs), prompt,
          "Redo for incorrect count, framing, geography, lighting, action, props, missing shadows or lettering.", scene=True)


if __name__ == "__main__":
    main()

