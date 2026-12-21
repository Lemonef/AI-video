"""ep05 v3 card designs, minutes 2 and 3. Same row format as CARDS in ep05_make_v3_card_briefs.py."""

CARDS = {
    "SameSame": ("b12", "same", None, "explain, split colour", [], """
King and soldier in the same desert with the same empty gauge.
- One ground line at y 950 across the frame. The left half of the background is royal red (#b5483f), the right half olive (#9aa65c), with a thick dark vertical line at x 960 between them. `alex_walk` (x 480) and `you_walk` (x 1440), both exactly 640 px high, walk on the spot in lockstep: same frame, same bounce. Sand dashes slide left under both at the same speed.
- Beside each man's head stands the same tall glass tube (SVG, 90 px wide, 420 px high, dark outline, blue water; x 160 and x 1120, top at y 170), about 60% full at frame 0.
- "just as thirsty": both tubes drain together to the bottom, at exactly the same level on every frame, and give one small shake when empty.
- Second "as you": the dividing line drops out of the picture and both halves snap to one sand yellow (#e8c777). They keep walking in step. Hold.
No text."""),
    "Seesaw": ("b17", None, None, "explain, white", [], """
What happens when he asks for more than the army will give: the other end steps off.
- White background, ground line at y 980. A big seesaw: dark-outlined wooden plank, 1500 px long, on a triangular block at x 960 (top of the block at y 760). Frame 0: four `you_stand`, 400 px high, stand close together on the right end, which rests on the ground; `alex_proud`, 520 px high, stands on the high left end. People stay upright and their feet stay on the plank at every angle.
- "asks": a wooden block (SVG, 210 x 130 px) with "MORE" in Marker lands on the left end beside him; the plank tips a little his way. Another block on "army", another on "more than": each one tips it further until the plank is level and the soldiers wobble.
- "willing to give": one more block, the left end goes down, the soldiers go up.
- "give": the four hop off to the right, one after another within 8 frames, and land on the ground as `you_side_eye`. The left end slams down with a shake; the blocks tumble over him.
- "and so has he": Alexander stands as `alex_sulk`, 430 px high, feet at y 980, at the left between the blocks. The empty right end sways in the air. Hold.
Text: only "MORE" on the blocks."""),
    "EightYears": ("b19", "eight", None, "explain, parchment", ["sandals"], """
Eight years of walking, and one pair of sandals.
- Flat warm parchment background (#ecd9a8). A thick dark dashed road winds in wide curves from the bottom left to the top right: no coastlines, no country shapes. A small wooden sign "HOME" stands at its start (x about 170, y about 900), a sign "INDIA" at its end (x about 1690, y about 480). `you_walk`, 380 px high, is already on the road beside HOME at frame 0.
- Top left "YEAR 1" in Marker about 190 px. From "years" on it counts up to 8, one step at a time, evenly until "India", each step with a small slam. The soldier walks along the road the whole time, always standing upright on it, never covering the counter, and reaches the INDIA sign on "India". Behind him the road turns from dashed to solid.
- "India": `sandals`, about 560 px high, worn full of holes, slam down in the lower middle (x about 1000, foot at y 1040) with three dust puffs. Hold: a small flap of dust, the soldier becomes `you_thirsty`.
Text: "HOME", "INDIA", "YEAR" and the number."""),
    "Elephants": ("b20", "they", "alexander", "interrupt, loud", ["elephant"], """
More and more elephants until there is no room left for you.
- Flat hot pink background (#f39ab8), ground line at y 980. Frame 0: `you_stand`, 620 px high, in the middle (x 900); the trunk and head of the first `elephant` (faces left, about 640 px high) already poke in from the right edge.
- "have": the first elephant stomps in. "more": a second one behind it, on "elephants" two more, then more every 3 frames, in two rows, sizes 520 to 760 px, front ones overlapping the back ones, each arrival with a ground shake. Together they push the soldier to the left.
- "anyone": elephants fill the whole frame from x 230 to the right edge, some cut by the frame. The soldier is squeezed flat against the left edge (scaleX about 0.4, x about 110), now `you_thirsty`, his face still visible and not covered. Hold with small breathing squeezes.
No text."""),
    "Crickets": ("b24", None, None, "interrupt, empty on purpose", [], """
The longest silence in the camp: an empty card with one cricket.
- This card is empty on purpose, so the rules "first frame is full" and "a third of the frame high" do not apply here: plain white, only one thin ground line at y 820. Drawing the cricket in SVG is allowed here: flat green, dark 8 px outline, long bent back legs, two long feelers, big round white eyes with dots, about 300 px long.
- Frame 0: only its feelers and head look in from the left edge at the ground line. It makes three separate hops to the right (each hop a clear arc, squash on landing, a short pause between) and stops at x about 1050 on "one".
- Then it slowly turns its eyes to the viewer and one feeler twitches. Hold. Nothing else moves.
No text."""),
    "ClapCry": ("b27", None, None, "explain, warm", [], """
One officer claps, the next one cries, and the two get in each other's way.
- Flat warm yellow background (#f2c14e), ground line at y 970. Frame 0: `officer_clap`, 780 px high, in the middle (x 960), rocking.
- "clap": he claps three times, 6 frames apart: quick squash of the body, short thick ink lines burst out beside his hands, the frame shakes a little.
- "some of them": `officer_cry`, 760 px high, slides in from the right and shoves him to x 560; the crying one stops at x 1370.
- "cry": big flat blue tears with dark outline shoot out of his eyes to both sides in arcs, one every 3 frames, and a blue puddle grows on the ground line until it reaches the first man's feet. The clapping goes on, and with every clap he stamps: his body rises 12 px and lands at y 970, which splashes the puddle. Hold.
No text."""),
    "Fork": ("b28", "he's", "in", "explain, white", ["signpost"], """
He goes on; everybody else goes home.
- White background, ground line at y 960. In the middle `signpost`, about 620 px high (x 960). Write "HOME" on the upper board (it points left) and "MORE WAR" on the lower board (it points right), Marker, sized to fit inside the boards. Frame 0: `alex_point`, 600 px high, right of the post (x 1290); left of the post a crowd of nine `you_stand`, 380 to 450 px high in two rows, between x 120 and x 760, looking at him.
- "going on anyway": he becomes `alex_walk` and marches to the right with a strong step, to x about 1650.
- "won't force anyone": the crowd stays where it is. One man looks at his neighbour (`you_side_eye`), two shrug (`you_shrug`).
- "the rest can go home": they turn (`you_walk`, flipped) and walk off to the left, one after another, faster and faster, out of the frame.
- "they left their king": the left two thirds are empty except the signpost and two dropped shields drawn as flat round SVG shapes. He stops, small and alone at the right edge, as `alex_sulk`, 420 px high, x 1640. Hold.
Text: "HOME" and "MORE WAR"."""),
    "GuiltTrip": ("b28", "in", None, "interrupt, loud", [], """
The king uses guilt like a travel agent.
- Flat dark red background (#8e2a2a) with a lighter red flat sunburst. Frame 0: `alex_sulk`, 560 px high, stands in the middle (x 960, foot at y 790) on a short ground line at y 790, tips of spears already poking in from all four edges.
- "the middle": about 16 long flat spears (SVG, wooden shaft, grey point, dark outline) shoot in from all sides in two waves and stop in a ring around him, their points about 90 px away from him, trembling. They never touch or cover him.
- "his enemies": a big paper ticket (SVG, cream, notched ends, dark outline, 1100 x 240 px, turned -4 degrees, centred at x 960, y 910) slams in across the bottom with "GUILT TRIP" in red Marker about 140 px and "one way" in Hand about 44 px close under it; it covers at most his feet. Shake. Hold with the spears still trembling.
Text: "GUILT TRIP" and "one way"."""),
}
