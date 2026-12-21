"""ep05 v3 card designs, minutes 4 and 5. Same row format as CARDS in ep05_make_v3_card_briefs.py."""

CARDS = {
    "PersiaTent": ("b30", None, None, "interrupt, loud", ["tent_shut"], """
The man who conquered the biggest empire on earth now fits in one tent.
- Flat royal purple background (#6a3d8f). Frame 0: `alex_proud`, 760 px high, x 520, foot at y 990, one foot of a huge unrolled paper map beside him: the map (SVG, cream, dark outline, folded-paper creases, about 1150 x 640 px, centred x 1270, y 560) says "PERSIA" in Marker about 230 px. The map waves a little; on "Persia" a red stamp "MINE" slams onto it.
- Silence after "Persia" (from about 1.6 s to 3.3 s): the map folds itself in half, again, and again, each fold with a snap, getting smaller towards x 1270, foot y 990.
- "now": the last small packet pops into `tent_shut`, about 560 px high, x 1270, foot at y 990.
- "sulking": Alexander becomes `alex_sulk`, 520 px high, and slides behind the tent until only his head and one shoulder look out beside it; a small dark scribble cloud (SVG) turns over the tent. Hold.
Text: "PERSIA" and "MINE"."""),
    "Staring": ("b32", None, None, "interrupt, game show", ["tent_shut"], """
A staring contest between a shut tent and an army that does not blink.
- Two flat halves, orange (#f0913a) left, teal (#3f8f8c) right, with a jagged dark-outlined lightning edge between them at x 960. Left: `tent_shut`, 700 px high, x 440, foot at y 1000. Right: `you_refuse` (sitting), about 560 px high, x 1480, foot at y 1000. In the middle top "VS" in Marker about 200 px, yellow with thick dark outline. All there from frame 0.
- "goes quiet": a pair of angry eyes (SVG: white with dark outline, dots, slanted brows, about 220 px wide) opens on the tent cloth and stares right. The soldier stares back: camera pushes in on both a little.
- "nobody": a round counter board under the VS (SVG, cream, dark outline) flips "DAY 1", on "changes" "DAY 2", on "their mind" "DAY 3", each flip with a small shake.
- After "mind": the tent's eyes blink first, twitching; the soldier does not move. Hold.
Text: "VS" and "DAY" with the number."""),
    "ThreeDays": ("b33", None, "then", "explain, sky", ["tent_shut", "sun"], """
Three days pass over a tent that never opens.
- Flat light blue sky, flat sand ground with a dark top line at y 880. `tent_shut`, 720 px high, x 960, foot at y 880, never moves. Frame 0: the `sun`, about 240 px, is already rising at the left.
- The sun runs over the tent in a high arc from left to right three times (frames 0-15, 20-34, 39-50). Between two runs (frames 16-19 and 35-38) the sky snaps to navy with a few stars. The sun passes behind the tent top, never over it.
- Each time the sun goes down (frames 15, 34, 50) a tally stroke in thick ink is drawn at the top left (three strokes, each about 170 px high).
No text."""),
    "Omen": ("b33", "then", "so", "explain, dusk", ["altar"], """
He asks the gods for a yes, and the smoke says no.
- Flat dusk orange-pink background (#e7a07a), a flat blue river band with dark outline and three wave strokes from y 760 to y 880 across the whole frame, sand below it. Frame 0: `altar`, 460 px high, x 960, foot at y 1010, its fire moving; `alex_point`, 520 px high, x 430, foot at y 1010, pointing at the river.
- "sacrifice": thick flat dark grey smoke (SVG, dark outline, puffy shape) rises from the fire. "for the crossing": it forms a flat arrow pointing to the far side, wobbly.
- "the signs": the arrow bends, twists and breaks. "bad": the smoke snaps into one huge X, about 560 px, over the river (centre x 960, y 330), with a shake; Alexander becomes `alex_sulk`. Hold, the X puffs slowly.
No text."""),
    "DontMove": ("b35", None, None, "explain, white", [], """
How to beat Alexander: sit down.
- White background, ground line at y 960. One thick rope (SVG, tan, dark outline, twisted pattern) runs across the frame at about y 700. Left: `alex_walk`, flipped so he pulls to the left, 620 px high, x 420, leaning back, the rope starts at his hands. Right: `you_refuse` (sitting), 500 px high, x 1480; the rope ends in a simple loop round his waist. All there from frame 0, rope tight and trembling.
- "say no": Alexander pulls with a big jerk, dust strokes at his feet, the rope stretches; the soldier does not move a pixel. "to Alexander": a second, bigger jerk.
- "nobody fights him": three more soldiers (`you_refuse`, 340 px high) plop down one after another in a back row behind and above the first (x 1220, 1480, 1740, foot at y 440), sitting with folded arms, on their own short ground line, no overlap with his head.
- "just don't move": Alexander pulls in small desperate jerks, slides on his feet towards the soldiers by 180 px, sweat drops fly. After "move": the rope snaps, he tumbles backwards out to the left as `alex_sulk` turned 80 degrees. The soldiers have not moved. Hold.
No text."""),
    "Scoreboard": ("b36", "'because", None, "interrupt, stadium", [], """
His whole career on one scoreboard, and one line he lost.
- Flat dark green background (#1f5a3c). A big old stadium scoreboard (SVG: dark board, thick light wooden frame, two posts to the bottom edge), about 1300 x 860 px, x 1080, top at y 60. At the left `alex_proud`, 620 px high, x 230, foot at y 1020. Frame 0: the title row "ALEXANDER VS" is there, and the first row.
- Rows in Marker about 96 px, name left, result right, light letters: "PERSIA  WIN", "TYRE  WIN", "INDIA  WIN" (results in green #7ed957). They flip in one after another between the start and "ones".
- "ever let": the last row "HIS OWN ARMY" flips in, the result field stays blank and rattles.
- "beat him": "LOSS" slams in, red, with a shake; Alexander becomes `alex_sulk`. The red word blinks twice. Hold.
Text: only those words. All rows fit inside the board with at least 40 px margin."""),
    "Gps": ("b37", None, None, "interrupt, phone", [], """
The navigation says home, then it sends you through a desert.
- A phone navigation screen fills the whole frame: flat pale green map (#cfe3b4) with a few flat light roads, no labels. A thick blue route line with dark outline starts at the bottom middle and runs up a wide friendly road to a house icon (SVG) at the top left (x 300, y 190), with "HOME" in Marker about 100 px beside it. In front, big: `you_walk`, 460 px high, x 960, foot at y 960, on the route.
- "going home": the house bounces, the route pulses, a green flat direction board at the top right shows a big arrow to the left and "HOME".
- "then how": the board flickers to "REROUTING..." and the map shakes.
- "turn into this": the route line whips round to the right, away from the house, straight into a huge empty flat yellow desert area (it slides in and covers the right two thirds of the map) with one small skull icon and two rocks. The board flips to a yellow one: arrow to the right, "DESERT  60 DAYS". The soldier becomes `you_shrug`. At 5.0 s the board arrow hops once more. Hold.
Text: "HOME", "REROUTING...", "DESERT  60 DAYS"."""),
    "ThreeWays": ("b39", None, None, "explain, map", ["elephant", "greek_ship", "waterskin"], """
One army, three ways home, and you get the worst one.
- A flat simple map fills the frame: upper part sandy land (#ead7a0), lower part flat blue sea (#6bb4d6), one wavy dark coast line from the left edge (y 820) to the right edge (y 760). At the right a flat blue river comes down to the sea; the army stands there at frame 0: a crowd of eight small-looking `you_stand`, 300 px high, around x 1560, foot between y 560 and y 720, one of them clearly in front.
- "part of the army": `elephant` (faces left), 300 px high, pops up beside them. "inland road": a thick green dashed line draws itself in a high arc across the top of the land to the left edge (foot line at y about 340, so nothing leaves the top) and the elephant with two soldiers walks along it, out at the left by "elephants".
- "by ship": `greek_ship`, 300 px high (flip it if its bow points right), slides out on the sea and sails left along a white dashed line at y about 960; two soldiers' heads look over its side.
- "the rest follow Alexander": `alex_walk`, flipped to walk left, 340 px high, starts along the coast with three soldiers behind him (`you_walk`, flipped); a thick red dashed line draws itself in front of them along the coast to the left edge.
- "through a desert": the land along the red line turns bright empty yellow with "GEDROSIA" in Marker about 130 px, letters wide apart, above the walkers, not under them.
- "that's you": the last soldier in the red line stops and turns to `you_shrug`, a big red map pin with "YOU" drops over his head; it bounces again at 11.4 s. Hold.
Text: "GEDROSIA" and "YOU"."""),
    "QueenCyrus": ("b40", "a", None, "explain, sand", [], """
Two great armies went into this desert. Count who came out.
- Flat bright sand band across the whole frame between y 300 and the bottom, flat pale sky above, a dark wavy line between them. Two lanes: the upper ground line at y 620, the lower one at y 1010. At the far left of both lanes a wall of flat dark dust (SVG, puffy, dark outline) that covers x 0 to 520.
- Frame 0: in the upper lane the first small figures already step out of the dust. "a queen once came out": `queen`, 330 px high, walks out to x 1500 in the upper lane; "twenty men": twenty `you_thirsty`, 150 px high, follow in two tight rows behind her; "20" in Marker about 200 px lands at the right end of the lane.
- "Cyrus the Great": `cyrus`, 420 px high, walks out of the dust in the lower lane to x 1450. "with seven": exactly seven `you_thirsty`, 230 px high, follow him one by one; "7" in red Marker about 260 px slams in at the right end of the lower lane, with a shake.
- Hold: the dust settles for a moment and shows a field of dotted outlines (Ghost of `you_thirsty`, about 14) behind both groups.
Text: "20" and "7". The numbers never touch a person."""),
    "BeatThem": ("b42", None, "other", "explain, loud yellow", [], """
A race nobody should want to win.
- Flat yellow background (#ffd84d). A big three-step winners' podium (SVG, white fill, dark outline), 1300 px wide, standing on a line at y 1000: middle step 1 (top y 560), left step 2 (top y 690), right step 3 (top y 780), each number in Marker about 170 px on its front. Frame 0: `cyrus` stands on step 2 and `queen` on step 3, each about 400 px high, tired; step 1 is empty.
- "one reason": `alex_walk`, 480 px high, marches in from the left along the ground.
- "wanted to beat": he jumps onto the empty first step and becomes `alex_proud` with a bounce.
- "them both": a cardboard sign on a stick (SVG) pops up in front of the podium: "CROSSED IT WITH AN ARMY"; flat confetti falls. The other two lean away from him. Hold.
Text: the three numbers and the sign, everything readable, nobody covered."""),
    "FeedShips": ("b42", "other", None, "explain, side view", ["greek_ship", "grain_sacks"], """
Stay near the coast and hand food to the ships.
- Side view, whole frame: left 55% sand ground with a dark top line at y 800, right 45% flat blue sea, surface at y 860 with a wavy dark line, both filled to the bottom. Frame 0: `greek_ship`, 640 px high, floats at x 1480, its keel at y 930, bobbing; three `you_stand`, 480 px high, on the sand at x 240, 520, 800; `grain_sacks`, 300 px high, beside the first one.
- "stay near the coast": the ship and the men move along a little together, small wave strokes.
- "get food": the sacks travel from hand to hand to the right: they hop over the three men in three arcs, on "and", "get" and "food".
- "to the ships": the last man throws them; the sacks fly in a high arc and land on the ship's deck, the ship dips deep, water splashes, and `nearchus`, about 260 px high, pops up on the deck with a small hop. Hold: the ship bobs.
No text."""),
    "OneWitness": ("b43", None, None, "interrupt, courtroom", [], """
One man tells it, and there is nobody else to ask.
- Flat brown courtroom (#7a4a2e) with a darker wooden rail (SVG) along the bottom, y 820 to 1080. Left of the middle a witness stand (SVG, wood, dark outline, 420 px wide, top at y 640) with `nearchus`, 560 px high, behind it, visible from the waist up, x 560. A board on the stand reads "NEARCHUS" in Marker about 80 px. Frame 0: he is there and gestures (small rocking).
- "the only one": a flat pale spotlight cone snaps on him.
- "who tells it": a big speech bubble (SVG, white, dark outline) pops up right of his head with a tiny `alex_proud` picture about 260 px high in it.
- "nobody can check": the spotlight swings to the right over a row of four empty wooden chairs (SVG, each about 260 px high, x 1050 to 1800) with a sign "OTHER WITNESSES" above them. A dotted outline of a person flickers on one chair and is gone. Hold: a small cobweb line hangs down from the sign.
Text: "NEARCHUS" and "OTHER WITNESSES"."""),
    "MudSnow": ("b45", "is", "wagons", "explain, three panels", [], """
Walking on this sand is like walking in mud or fresh snow.
- Three tall panels side by side with thick dark borders fill the frame: brown mud (#6e4a2f), white-blue snow (#dcebf5), yellow sand (#e8bf62); the sky above the ground in each is a flat lighter tone. In each the ground surface is at y 640. In each panel stands the same `you_thirsty`, 640 px high, centred, and he is sunk to the same depth: the ground covers his legs up to the knees (draw the ground shape in front of him with a small dent and rim round his legs).
- Frame 0: all three pull at one leg, small jerks. "mud": the mud panel bumps. "fresh snow": in the same frame all three jerk up 40 px, then sink 70 px deeper with a "splat" ring of blobs in the panel's colour.
- After "snow": the borders shake and the sand panel pushes the other two away until it fills half of the frame. Hold.
No text."""),
    "Detour": ("b45", "so", None, "explain, map from above", ["wagon"], """
The whole army walks a giant loop because of a few wagons.
- Flat sand map from above (#ecd08a), one big dune in the middle (SVG: a crescent shape about 800 px wide in a darker flat sand, dark outline). At the left edge `wagon`, 260 px high, x 230, foot at y 620, with six `you_walk`, 210 px high, in a line behind and beside it; at the right edge a flat blue water hole with dark outline (x 1720, y 560). Frame 0: a straight short dotted line runs from the army over the dune to the water.
- "the whole army": the first men step onto the straight line. "has to take": a big red X slams on it and they hop back.
- "the long way round": a thick dashed line draws itself in one silly huge loop: down along the bottom edge, up, round the dune, over the top, and only then to the water. Wagon first, the men behind it follow that line in small hops, always upright.
- "for the wagons": the wagon stops halfway, everybody bumps into the man in front; all heads (`you_side_eye`) turn to the wagon. Hold.
No text."""),
    "Ignore": ("b48", "decided", None, "interrupt, sneaky", ["mule_dead"], """
He knows exactly what is in the pot, and decides not to see it.
- Flat mint background (#a9d8c0), ground line at y 970. Frame 0: `alex_ignore`, 780 px high, x 520, foot at y 970, looking away from the pot. Right of him, big: a flat pot drawn in SVG like the one in samples.tsx (WhoCarries): round dark grey-brown belly, thick rim, two ring handles, 10 px outline, no shine, about 620 px wide, x 1400, standing on the ground.
- "act like": one mule leg (hoof up, cropped from `mule_dead` as in WhoCarries) rises slowly out of the pot behind the rim. Alexander's body turns a few degrees further away, three small music notes (SVG) float from his mouth: he whistles.
- "he didn't": three more legs shoot up, two ears (cropped from `mule_dead`) pop over the rim, the pot rattles. `you_side_eye`, 480 px high, slides up from behind the pot at the right edge (x 1800) and freezes. Alexander still looks away. Hold; the notes go on.
No text."""),
    "Dots": ("b51", None, None, "explain, night from above", [], """
Seen from above: the line cannot stop for three small dots.
- Flat dark navy background (#17233f). A long bent line of 26 white dots, each about 34 px, with a dark outline, crosses the frame from the lower left towards one big flat blue water drop (SVG, 230 px high, white highlight) at the upper right (x 1690, y 270). The front dot is a little bigger and red with a tiny gold crown line: the king. The line crawls forward all the time, evenly, one after another. Its front is at about the middle of the frame at frame 0.
- "doesn't stop": three dots in the middle of the line flicker, get grey and stay behind; the dots behind them bend round them and close the gap. The line does not slow down.
- "it can't": the three lie still, tiny "z z" strokes (SVG lines, no letters) over them; the line is past them now.
- "it has to reach water": the front dot reaches the blue drop, the drop pulses; the camera pulls back a little, the three grey dots are alone in a huge dark field. Hold.
No text."""),
}
