"""ep05 v3 card designs, minutes 6 to 9. Same row format as CARDS in ep05_make_v3_card_briefs.py."""

CARDS = {
    "CampShort": ("b53", "so", None, "explain, side view", ["tent_shut"], """
He makes camp far away from the water, on purpose.
- Side view: flat pale sky, sand ground with a dark top line at y 900. At the far right a flat blue pool in the ground with dark outline (x 1500 to 1840, surface at y 900) with a big blue drop sign (SVG, 180 px) bobbing over it. Frame 0: `you_run`, 460 px high, x 900, foot at y 900, already running to the right towards the pool, tongue-out speed strokes behind him.
- "Alexander starts": `alex_point`, flipped so he points left, 620 px high, steps in between him and the pool (x 1330); the runner brakes hard, dust strokes, and becomes `you_thirsty`.
- "making camp": `tent_shut`, 480 px high, slams down at the far left (x 250), then two flat simple tents (SVG, sand-white, dark outline) beside it.
- "well short of the water": a thick dashed distance arrow draws itself from the tents to the pool along y 990 and stretches; the pool slides 60 px further away.
- "on purpose": a rope is round the soldier's waist (SVG) and leads back to the tent peg; he leans towards the water at an angle, the rope is tight and trembles. Alexander becomes `alex_stand`. Hold.
No text."""),
    "DropWarning": ("b54", None, None, "interrupt, warning", [], """
The one thing you want is the thing that kills you.
- Flat white background. Frame 0: one huge clean flat blue water drop (SVG, dark outline, white highlight), 640 px high, hangs in the middle (x 960, top at y 120) and wobbles; left of it `you_thirsty`, 520 px high, x 480, foot at y 1040, leans towards it with a little hop; the drop is at most 600 px wide and never covers him.
- "even the water": the drop bulges and shines (three thick flat shine strokes), slides 40 px towards him.
- "can kill": the drop snaps to black in one frame, the background snaps to flat warning yellow with thick black diagonal stripes along the top and the bottom edge; two round eye holes and a row of teeth appear in the drop: it is now a cartoon skull in the shape of a drop. Shake.
- "you": the soldier jumps back to x 260, now `you_side_eye`. Hold: the skull drop sways.
No text."""),
    "Moon": ("b57", None, None, "explain, night", [], """
A quiet night. Too quiet.
- Flat deep navy background with about 25 small flat stars. A huge flat pale moon (SVG circle with three flat craters, dark outline), 620 px, centre x 1350, y 380. A dark flat hill line at the bottom, top at y 800. Frame 0: `you_asleep`, 300 px high (lying, 645 px wide), x 830, foot at y 850, beside one small flat tent (SVG, 380 px wide, x 250, foot at y 850); his body breathes (slow squash). A thin flat stream (blue band with dark outline, 46 px high) runs along y 920 across the whole frame.
- "middle": a snore bubble (SVG circle outline) grows at his mouth and shrinks again. "night": it pops.
- After "night": the water band gets thicker by 24 px, very quietly, and one small pebble starts to shake. Hold.
No text."""),
    "StreamRiver": ("b59", None, None, "interrupt, from above", [], """
The small stream becomes a river in one second.
- Map view from above, flat dark sand (#7d6748). Twelve small flat tents from above (SVG: cream squares with a cross fold line, dark outline, each about 130 px) stand in three rows. A thin flat blue stream, 50 px wide with a dark outline and white foam strokes, runs from the top left to the bottom right between them, already swelling at frame 0.
- "stream": it is 200 px wide, the first two tents spin and are carried off to the bottom right.
- "is a river": it swells in two hard jumps, each with a shake, to about 700 px; eight more tents, two flat shields and one flat cart from above are swept along, turning.
- Hold: the water touches the left and the right edge, only two tents are left at the very corners, one starts to turn.
No text."""),
    "SmallThings": ("b62", "most", None, "explain, silent", [], """
No joke here. Two small things in the mud.
- Plain warm white background, one thin dark ground line at y 820, a flat brown shallow puddle (SVG, dark outline, 900 px wide) in the middle on the line. Frame 0: one small child's sandal (SVG, flat brown leather with two straps, dark 9 px outline, about 330 px long, seen from the side) lies tipped in the puddle at x 720, and a small wooden toy horse on wheels (SVG, flat light wood, dark outline, about 380 px high, one wheel broken off beside it) lies on its side at x 1190. Drawing the toy horse is allowed.
- "wives and children": one flat drop falls from the top on the puddle, a slow ring spreads. "who followed": a second ring.
- "are dead": everything stands still; the colours of the card go to flat greys within 12 frames. Hold in silence.
No jokes, no bounce, no shake, no text. This card is exempt from the rule "something acts every 1.5 s" and "a third of the frame high"."""),
    "LeftWheel": ("b65", None, "he", "interrupt, game show", [], """
The guides are lost, so the king spins a wheel.
- Flat pink background (#f39ab8) with a turning lighter sunburst. A huge wheel of fortune (SVG, dark outline, 8 flat wedges in two sand colours, 780 px across, centre x 1180, y 520) with a big arrow drawn across it like a compass needle; a red pointer on the left side of the rim. Frame 0: the wheel spins fast already; `alex_proud`, 700 px high, x 340, foot at y 1010, one step beside it.
- "picks a direction": the wheel gets slower, ticks past the pegs, wobbles between two wedges.
- "left": it stops with the needle pointing left, "LEFT!" slams in at the top in Marker, about 230 px, yellow with thick dark outline, x 1180, y 130, shake, flat confetti. `you_side_eye`, 480 px high, rises from the bottom right corner (x 1760, foot at y 1060). Hold.
Text: "LEFT!"."""),
    "SixLeft": ("b65", "he", "keeps", "explain, white", [], """
A few riders start, the heat takes horse after horse, six ride on.
- White background, a flat huge sun (SVG, yellow, dark outline, straight ray blocks), 420 px, top right corner, partly cut. Ground line at y 940. Ten men ride to the right in two loose rows (the back row 60 px higher): every horse is a flat simple hobby-horse shape: a stick horse (SVG, brown head with mane and a stick, dark outline) between the legs of the man; drawing these stick horses is allowed. In front `alex_walk`, 480 px high, x 1600; behind him nine `you_walk`, 360 px high, between x 130 and x 1330. All there from frame 0, bouncing like riders.
- "with a few men": they gallop, dust strokes.
- "their horses give out": one every 6 frames, the four stick horses at the back go limp (head drops, x-shaped eye) and fall over; their riders become `you_refuse` sitting beside them, and all four slide back and out to the left as the others ride on.
- "in the heat": exactly Alexander and five men are left, still riding (Arrian: he rode on with five); they close up and keep galloping. He does not look back. Hold.
No text."""),
    "FreshWater": ("b66", "there's", None, "explain, cut through the ground", [], """
Why there is fresh water under a beach.
- Cut-through view, whole frame: flat pale sky to y 380; the beach as a flat sand block with a dark top line that slopes from y 380 at the left to y 520 at x 1250; right of it flat dark blue sea to the bottom, surface at y 520, with two flat grey fish shapes allowed. Inside the sand, from y 640 down to y 900, a light blue lens of fresh water (flat, dark dashed outline) resting under the gravel dots; below it the sand is darker.
- Frame 0: a hole is already half dug at x 620 (a flat dark-outlined shaft, 150 px wide); `alex_stand`, 340 px high, stands at its left edge, `you_shrug`, 320 px high, at its right edge.
- "fresh": the shaft goes down in two jerks, sand blobs fly out. "water": it breaks into the light blue lens; fresh water rises in the shaft to a third of its height, a big flat drop jumps out of the hole.
- "under it": "FRESH" in blue Marker about 120 px lands inside the lens, "SALT" in white Marker about 120 px in the sea. The soldier becomes `you_stand` with a hop. Hold: small waves.
Text: "FRESH" and "SALT"."""),
    "NoTotal": ("b68", "a", None, "explain, white", [], """
Most of the picture is missing, and the number stays blank.
- White background, ground line at y 700. Frame 0: a tight row of fourteen `you_stand`, 360 px high, fills the ground line from x 90 to x 1830.
- "a great part": from the right to the left man after man turns into a dotted outline (Ghost), one every 2 frames, until only four are left, spread out (positions 2, 5, 9, 13); on "doesn't" these four become `you_thirsty`.
- "Arrian never": below the line a big paper bill slides up from the bottom edge (SVG, cream, dark outline, 1300 x 270 px, x 960, top at y 780) with "TOTAL DEAD:" in Marker about 130 px and an empty box beside it. From the left edge `arrian_write` leans in, 420 px high, x 170, foot at y 1060, in front of the paper's edge.
- "gives a total": the pen hand's ink line starts in the box, makes one short wiggle, stops, and is crossed out. The box stays empty and blinks once. Hold.
Text: "TOTAL DEAD:"."""),
    "ArrianPicks": ("b69", None, None, "explain, shelf", ["helmet_dry", "elephant", "greek_ship"], """
Out of a whole life of victories, he picks a helmet of spilled water.
- Flat dark teal wall (#2f5d62). One long wooden shelf (SVG, dark outline) runs from x 620 to the right edge at y 620. On it as museum trophies, each about 300 px high, with a small blank brass plate: a gold crown (SVG), `elephant`, a flat stone city tower (SVG), `greek_ship`, and at the far right, half in the shadow and dusty, `helmet_dry`, 210 px high. Left: `arrian_point`, 780 px high, x 300, foot at y 1040. All there from frame 0.
- "not the day": his pointing direction, shown by a flat yellow spotlight circle, jumps along the shelf: "not" the crown, "the" the elephant, "day" the tower, "picks" the ship, and each one gets a short head shake (the trophy wobbles left and right).
- "the helmet": the spotlight lands on the helmet; dust pops off; it jumps off the shelf and grows to 520 px high in the middle front (x 1180, foot at y 1020), "he says": Arrian nods.
- "the finest thing": a big flat gold medal ribbon (SVG) drops over the helmet with a bounce; the trophies behind lean back. Three thick shine strokes. "ever did": small bow of Arrian (squash). Hold.
No text."""),
    "WhichDesert": ("b70", None, "so", "explain, two maps", ["helmet_dry"], """
Even Arrian is not sure where it happened, and he says so.
- Flat light olive background (#c9cf9a). Two big paper maps (SVG, cream, dark outline, folds), 640 x 520 px each: left one centred x 760, y 380, right one centred x 1520, y 380. Each shows only a flat landscape sign: left tall grey mountains, right yellow dunes with a sun. Below them `arrian_write`, 560 px high, x 250, foot at y 1040, and a table line at y 960. Frame 0: `helmet_dry`, 230 px high, sits on the right map; a red pin stands beside it.
- "careful": Arrian stops writing and lifts his head (small squash).
- "some writers": three speech bubbles (SVG, small, with scribble lines) pop up over the left map. "put it earlier": the helmet hops in a big arc from the right map to the left map; a red "?" lands on it.
- "in another country": it hops back halfway and hangs between the two maps, turning.
- "far from this desert": both maps tilt away from each other. Arrian becomes `arrian_point`, small shrug bounce. The helmet stays in the air between them with the "?". Hold.
Text: only "?"."""),
    "Rewind": ("b70", "so", None, "interrupt, video tape", [], """
The film winds back to the start.
- The card shows the episode's own pictures as a film strip running backwards. A black film strip band (SVG with white square holes along the top and bottom edge) fills the whole frame; inside it full-height picture frames, 1500 x 844 px, slide fast from left to right with motion skew. Pictures, in this order, from ink/scenes: `s25-beach.png`, `s23-flood.png`, `s21-alone.png`, `s19-cart.png`, `s18-cheers.png`, `s13-king.png`, `s09-night.png`, `s01-shield.png` (use Img with staticFile('ink/scenes/<name>')). They are served at run time, do not check for the files.
- Frame 0: already running. Two big flat white rewind triangles (SVG, dark outline, 260 px) pulse in the middle; three flat white distortion bars jump up and down.
- "where": the strip gets slower with a jerk. "standing": it stops with s01-shield filling the whole frame exactly (1920x1080), the triangles pop away, the bars are gone. Hold this picture cleanly until the end.
No text."""),
    "Gap": ("b79", "all", None, "explain, split", [], """
A king with water on one side, an army without on the other, and glass between them.
- Background: left 40% flat cool blue (#a7d3e6), right 60% flat hot sand (#efc46a), ground line at y 970. Between them at x 770 a thick glass wall (SVG: pale flat band 70 px wide, dark outline, two white shine strokes) from top to bottom. Frame 0: `alex_stand`, 720 px high, x 250, foot at y 970, and on the right five `you_thirsty`, 440 to 520 px high in two rows, x between 980 and 1800, looking at him.
- "a king with water": `helmet_full`, 330 px high, drops into the picture beside him (x 570, foot at y 970, 309 px wide, clear of him and of the glass) with a splash; he becomes `alex_ignore`.
- "an army without": the men press up to the glass one after another: the first one's face squashes against it (scaleX 0.85), a flat breath spot appears on the glass. Behind them an empty `waterskin`, 200 px high, falls down.
- After "without": the glass gets one thin crack line. Hold.
No text."""),
    "MyRead": ("b81", "part", "after", "explain, two papers", [], """
What Arrian wrote, and what is only my own reading.
- Flat warm grey background (#d9d2c3). Left: a cream scroll (SVG, dark outline, rolled ends), 780 x 700 px, centred x 500, y 560, headed "ARRIAN" in Marker about 110 px, with four thick ink scribble lines. Right: a yellow sticky note (SVG, dark outline, folded corner, turned 4 degrees), 700 x 640 px, centred x 1400, y 540, headed "MY READ" in red Marker about 120 px. Both there from frame 0. `you_shrug`, 380 px high, stands on the sticky note's lower part as if it were his ground, foot at y 830.
- "my read": the note jumps up and lands again with a slap, three short strokes.
- "not Arrian's": a thick flat red line draws itself between the two papers from top to bottom; the scroll slides 50 px to the left, away. Hold.
Text: "ARRIAN" and "MY READ"."""),
    "Verdict": ("b82", None, None, "explain, gym", [], """
Three weights Alexander can lift, and the last one is a whole army.
- Flat orange background (#f0a04b), a flat darker floor from y 900. Frame 0: `alex_stand`, 560 px high, x 960, foot at y 940, in the middle; `arrian_point`, 520 px high, x 250, foot at y 940, as the judge at the left with a small raised flag (SVG). On the floor at the right lies the first barbell (SVG, flat dark plates, 700 px wide).
- "verdict": the judge flicks the flag.
- "endurance": the barbell jumps up over his head (he becomes `alex_proud`), its plates labelled "ENDURANCE" on a board hanging from the bar, Marker about 100 px.
- "self-control": a second, bigger barbell drops on top of the first: board "SELF-CONTROL". He squashes a little and holds.
- "skill at managing an army": from "skill" on the third one flies in from the right, landing on "army": a long plank with nine `you_stand`, 200 px high, standing on it like on a stage; it ends on top; board "AN ARMY". Everything sways left and right and stays up. Heads of the men stay below y 30 from the top.
- Hold: the judge's flag goes up.
Text: the three boards, each on one line, not covering a face. Alexander's head stays visible under the first bar."""),
    "Shadow": ("b84", None, None, "explain, quiet", ["helmet_dry"], """
He walks away from the emptied helmet, his shadow does not want to.
- Flat pale yellow background, flat sand floor from y 760 with a dark line. A low sun: long shadows. Frame 0: `helmet_dry`, 330 px high, x 420, foot at y 1010; `alex_walk`, 640 px high, x 900, foot at y 860, walks to the right, away from it. His shadow (the same cutout as a flat dark brown shape: brightness 0, about 55% opacity, stretched and laid flat to the left on the floor, scaleY about -0.30 with a skew, inside the frame) is joined to his feet.
- "still cost him": he gets slower, his steps heavier, moves to x 1250. The shadow gets longer and does not leave the helmet.
- "a drink": the shadow turns round on its own (it switches to the flipped `alex_point` silhouette) and stretches its arm to the helmet.
- "badly wanted": the shadow's hand nearly touches the helmet, trembling. He himself becomes `alex_stand`, back straight, looking ahead. Hold.
No text."""),
}
