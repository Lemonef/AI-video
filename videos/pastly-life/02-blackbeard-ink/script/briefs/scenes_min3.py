"""Minute index 3 (b27-b33) fresh scenes. Story per beat: see tools/ink/ep02_full_shots.py comments.
b29 (quartermaster), b30 (rules) and b33 (2 boats, 60 sailors) stay cards; min1 review lessons applied
(no birds, few props, exact figure counts, flags furled)."""
NOTES = 'Min1 review lessons applied up front (no birds, props cut, counts exact, flags furled). See scenes_min3_review.md.'
# m3a retired 2026-11-29 (min4 plate pass, scenes_min4b.py): b27 "where is everyone" now shows the Howard Pyle
# tavern painting (pyle_pub_1920, public domain), which carries the same crew-in-town picture as a real archive
# image. Kept here so the drawn plate's spec stays on record; the plates check reads SCENES only.
RETIRED = [
    {'id': 'm3a_town_tavern', 'minute': 'minute 4 (b27: half the crew, with Israel Hands, is off in town miles away)',
     'goal': 'a small wooden riverside tavern in Bath at evening: off-duty pirate crewmen relaxing at tables, singing '
             'and arm-wrestling, clearly far away from their ship.',
     'cast': [('crew', 5)],
     'palette': 'Dark interior at dusk: dusty blue-grey plaster, worn brown wood beams and tables. ONLY light = soft cool grey dusk light from one side window on the left; the room falls off from that window into deep soft shadow, the far right side of the room clearly darker, NOT evenly lit. Deeper cel shading with clear shadow shapes on figures and furniture, like the STYLE MATCH image. No lamps, no candles, matte surfaces.',
     'camera': 'EXTERIOR looking IN: camera outside the tavern at dusk, looking through one open side window from a few steps away, eye level. FOREGROUND = the dark wooden window frame and sill filling the frame edges like a border, a rain barrel outside cut by the bottom-left edge; MIDDLE = through the window, the five crewmen inside at two tables, smallish; BACK = the bar counter with three barrels behind it inside. Outside the window frame on the right, a sliver of plain rural wooden riverbank with trees and one far ship mast (NO stone buildings, NO bridge, NO church or tower: Bath in 1718 is a tiny wooden village).',
     'action': 'Two crewmen arm-wrestle at the near table, faces strained. One crewman stands on a bench singing with '
               'his tankard raised. One crewman sits with his boots up on a table, his bandana pulled down over his eyes, '
               'napping (no hats on anyone). One crewman leans on the bar counter laughing. Every figure, including the man '
               'on the bench and the man at the bar, casts a clear soft contact shadow on the floor or bench under him. '
               'Figures overlap, staggered at different depths, no flat row.',
     'props': 'two wooden tables, benches and stools, plain pewter tankards, three barrels standing on the floor behind a '
              'wooden bar counter, wooden beams, a side window with a wooden riverbank, trees and one far mast. No birds, '
              'no animals, no signs or writing.',
     'scale': 'table top at a standing man\'s hip; tankard about hand-sized; barrel reaches a man\'s hip.'},
]
SCENES = [
    {'id': 'm3b_loot_shares', 'minute': 'minute 4 (b28: no wages, shares: one for you, two for the captain; the voted-in beat moved to m3e in scenes_min4b.py, no reuse in a minute)',
     'goal': 'on the flagship deck, coins being shared out in small piles on a barrel head: each crewman gets one pile, '
             'Blackbeard gets two, everyone looks oddly satisfied.',
     'cast': [('bb', 1), ('crew', 4)],
     'palette': 'Overcast afternoon at anchor: dusty grey sky, slate sea, worn brown deck; soft diffused daylight, gentle soft shadows, coins matte dull gold, no sparkle.',
     'camera': 'HIGH TOP-DOWN view looking almost straight down from the rigging onto the barrel head used as a table. MIDDLE = the round barrel head with coin piles in the centre; the five figures seen from above standing around it (their round heads, hat brims and shoulders, short foreshortened bodies, still full cartoon stickmen with feet visible); FOREGROUND = a yard of rope rigging cut by the top-left edge; deck planks running diagonally, the open coin chest and a coiled rope on the planks at the bottom-right.',
     'action': 'One crewman pushes small even piles of coins across the barrel head with a flat hand. Blackbeard stands '
               'behind the barrel, two piles in front of him, thumbs up, grinning. One crewman holds up a single coin '
               'to inspect it, one nods with arms folded, one walks away happily holding his small pile in cupped hands. '
               'Figures overlap, staggered at different depths.',
     'props': 'a barrel used as a table with small piles of plain flat unmarked dull gold discs (no engraving, no faces, no symbols), an open wooden chest of '
              'coins, a coiled rope, the mainmast with rigging, rail and sea. No birds. All flags furled tight.',
     'scale': 'barrel head at a standing man\'s hip; a coin pile about palm-sized; chest about shoulder-wide.'},
    {'id': 'm3c_nobody_watch', 'minute': 'minute 4 (b31: night before the attack, nobody keeps watch)',
     'goal': 'a small one-mast sloop at anchor in a quiet inlet at night: the crew all asleep on deck, the lookout '
             'post empty, a spyglass lying abandoned.',
     'cast': [('bb', 1), ('crew', 4)],
     'palette': 'Night: deep dusty blue-grey sky with a pale cool moon behind thin cloud, slate-black water, worn brown wood; soft cool moonlight, gentle soft shadows, dry matte deck, no lanterns, no glow.',
     'camera': 'LOW view with the camera lying on the deck at the bow, looking back along the planks toward the stern. FOREGROUND = the abandoned brass spyglass lying on the planks close to camera, large, cut by the bottom-left edge; MIDDLE = the sleeping figures receding along the deck, getting smaller; BACK = the mast with Blackbeard asleep against it, the stern, the dark wooded shoreline and moonlit sky above.',
     'action': 'Blackbeard sleeps sitting against the mast, hat tipped over his face, arms folded, snoring. Four crewmen '
               'sleep in different poses: one curled on a coil of rope, one flat on his back with an arm hanging over a '
               'barrel, one hugging a bottle, one slumped against the rail. Nobody is awake. Figures staggered at '
               'different depths, overlapping a little.',
     'props': 'the small one-mast sloop deck with a furled sail and rigging, a brass spyglass lying abandoned on the deck, '
              'a coil of rope, two barrels, one plain brown bottle, a dark wooded shoreline. No birds, no lanterns.',
     'scale': 'rail at a standing man\'s waist; the sloop only about four men long; spyglass about forearm length.'},
    {'id': 'm3d_dawn_sails', 'minute': 'minute 4 (b32: dawn, mist, a sail appears, then a second)',
     'goal': 'misty grey dawn in the inlet: a sleepy crewman wakes at the rail, rubbing his eyes, and sees two small '
             'sails emerging from the mist.',
     'cast': [('crew', 1)],
     'palette': 'Misty dawn: pale dusty blue-grey mist, slate-grey water, worn brown wood; soft diffused light, no sunbeams, no glow, gentle soft shadows.',
     'camera': 'OVER-THE-SHOULDER view from just behind the crewman at the sloop rail looking out over the water, eye level, horizon about one third from the top; the crewman seen from behind and a little to the side, large in the left third. FOREGROUND = the rail and a coiled rope cut by the bottom edge; MIDDLE = the crewman at the rail; BACK = two small sloops with sails half hidden in the mist, one slightly ahead of the other, a faint low shoreline.',
     'action': 'The crewman leans on the rail, one hand rubbing his eye, the other hand dropping a tankard in surprise, '
               'mouth open. In the mist two small one-mast sloops with full sails appear, the near one clearer, the far '
               'one fainter. No figures visible on the far sloops.',
     'props': 'the sloop rail, a coiled rope, a falling pewter tankard, two distant small one-mast sloops with grey sails '
              'and furled flags, mist over the water, a faint low shoreline. No birds.',
     'scale': 'rail at a standing man\'s waist; the distant sloops small and far away, roughly the size of the crewman\'s hand in frame.'},
]
