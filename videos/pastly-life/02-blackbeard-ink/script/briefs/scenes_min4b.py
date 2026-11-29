"""Minute index 3 (video minute 4, b27-b33) plate pass, full auto 2026-11-29 under the min1-min3 rules. The old min4
used m3b_loot_shares three times (b28 no wages, b28 fairer than offices, b29 voted in), m3c twice (b30 pirate rules,
b31 nobody on watch) and m3d twice (b32 dawn, b33 local guides). Two slots go to Howard Pyle archive paintings
(public domain, ink/photos/SOURCES.md): b27 "where is everyone" -> pyle_pub_1920 (Teach's men in a town tavern) and
b28 "fairer than offices" -> pyle_dividing_1920 ("So the Treasure Was Divided"). Three new plates where no plate or
archive picture fits the words:
  b29[1] f6265 "voted in by the crew"   -> m3e_crew_vote
  b30[1] f6436 "pirate rules"           -> m3f_articles
  b33[1] f7163 "local guides on board"  -> m3g_local_pilot
Style follows the min1 pass-2 lessons (scenes_min1c.py, m0c chest = reference) and matches the neighbouring min4
plates: m3e in the m3b overcast-anchor light, m3f at dusk before the m3c night, m3g in the m3d misty dawn.
"""
import importlib.util
import pathlib

_m = importlib.util.spec_from_file_location('min1c', pathlib.Path(__file__).with_name('scenes_min1c.py'))
_min1c = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_min1c)
BOAT, TAG_ZONE = _min1c.BOAT, _min1c.TAG_ZONE
DECK_TAG = ('The bottom fifth of the frame is plain open deck planking only (no props, no feet, no shadows of objects) '
            'for a text tag.')
NOTES = ('Min4 plate pass (full auto 11-29, same rules as min1-min3): three new plates for the crew vote, pirate '
         'articles and local pilot slots so no plate repeats in the minute and each picture matches its words; two '
         'Pyle paintings take the tavern and loot-division slots. m0c lessons: mid-size subjects, packed props, real '
         'sloop anatomy; no birds, exact counts, flags furled, no glow. Free-leg review (gemini, groq, openrouter) applied: m3e foreground no longer touches the tag zone, light is flat overcast sky only, no marks on barrels; m3f sheet blank with ruled lines only; m3g far sloop explicitly empty. m3g redo after two audit FAILs (officer drew a tricorne; brief asked for mist while the shared AVOID bans fog/mist): mist dropped for clear early dawn, bicorne spelled out in CAST as a positive shape, jib and ropes kept in the left half; review 2 (groq, gemini) applied: text zone empty of figures too, diagonal staging so the officer shows, full legs.')
SCENES = [
    {'id': 'm3e_crew_vote', 'minute': 'minute 4 (b29: the quartermaster is voted in by the crew; slow push in; text low left)',
     'goal': 'a crew election on deck: crewmen raise their hands high to vote, and the newly chosen quartermaster steps forward from the group, one hand on his chest, proud and a little surprised, while Blackbeard watches from the side with arms folded and a nod.',
     'cast': [('bb', 1), ('crew', 6)],
     'palette': 'Overcast afternoon at anchor: dusty grey sky, slate sea, worn brown deck; broad flat overcast daylight from the upper left, soft low-contrast shadows falling right (the only light is this dull sky; no lamps); flat painted sky with no glare, no glow.',
     'camera': 'EYE-LEVEL MEDIUM-WIDE view along the main deck of the anchored sloop (' + BOAT + '), three-quarter on to the group. FOREGROUND = a coil of rope and a water bucket at the right, cut off by the RIGHT frame edge and standing entirely above the bottom fifth. MIDDLE = the crew group in the centre and right, the quartermaster just in front of them, Blackbeard by the mast on the left. BACK = the furled mainsail, rigging and a low grey shore. ' + DECK_TAG + ' Every foot and shadow sits at least a quarter of the frame height above the bottom edge.',
     'action': 'Exactly seven figures. Five crewmen stand bunched together, each with one arm raised straight up to vote, every face visible in three-quarter with a different look (cheering open mouth, firm nod, grin, serious, one shouting). One crewman, the new quartermaster, has stepped one pace forward out of the group toward the camera, one hand flat on his chest, eyebrows raised, a proud surprised smile. Blackbeard leans against the mast on the left with arms folded, giving one approving nod and a small grin. Figures overlap, nobody in a flat row. Nobody holds a weapon.',
     'props': 'the deck planking, the mast, a furled mainsail on its boom, rigging lines, two barrels and a crate behind the group, the rope coil, the bucket. No paper, no writing; no stencils, brands or marks on any barrel or crate. No birds. All flags furled tight.',
     'scale': 'figures mid-size, about a third of the frame height.'},
    {'id': 'm3f_articles', 'minute': 'minute 4 (b30: the pirate rules, the articles every man signs; slow pull back; text upper right)',
     'goal': 'signing the pirate articles at dusk: on deck the crew gathers round an upturned barrel used as a table, a crewman leans over it signing a sheet of paper with a quill while the next man waits his turn with his hand raised to swear, and the quartermaster holds the sheet flat.',
     'cast': [('crew', 5)],
     'palette': 'Dusk at anchor: dusty violet-grey sky fading to warm cream low on the horizon at the left, slate sea, worn brown deck; soft low light from the left, long soft blue-grey shadows falling right, dry matte colours. No lantern, no glow, no sun disc.',
     'camera': 'EYE-LEVEL MEDIUM view on deck, the barrel table in the LEFT two thirds, three-quarter on to the group. FOREGROUND = the edge of a sea chest and a coiled rope cut off by the bottom-left frame edge. MIDDLE = the upturned barrel with the sheet of paper, the inkpot and the five crewmen round it. BACK = the rail, the slate water and a low dark shoreline. The upper RIGHT third of the frame is plain open sky with nothing in it (no mast, no rigging, no heads), for a text tag; the mast and rig stay in the left half.',
     'action': 'Exactly five crewmen round the barrel. One bends over it, the quill tip resting on the sheet as if signing, with a focused frown and his tongue poking out. One, the quartermaster, holds the sheet flat with both hands and watches the signature with a serious face. One stands next in line with his right hand raised as if swearing an oath, a solemn face. Two wait behind, one with arms folded and a nod, one scratching his chin thoughtfully. Every face visible in three-quarter. Nobody holds a weapon.',
     'props': 'the upturned barrel, one plain cream sheet of paper on it, blank except for a few faint thin grey horizontal ruled lines (no writing, no scribbles, no letters, no numbers, no marks of any kind), a small inkpot and the quill, the sea chest, rope coil, a second barrel behind the group. No birds. All flags furled tight.',
     'scale': 'figures mid-size, about a third of the frame height; the paper small, about a twentieth of the frame width.'},
    {'id': 'm3g_local_pilot', 'minute': "minute 4 (b33: local guides on board Maynard's two navy sloops; slow push in; text upper right)",
     'goal': "a local guide steering the navy through the shallows: at the bow of one of Maynard's small navy sloops a local pilot in plain clothes points ahead at the sandbanks, while a navy sailor swings a lead line to measure the depth and the navy officer leans in to listen.",
     'cast': [('pilot', 1), ('navy', 1), ('officer', 1)],
     'palette': 'Early dawn: pale dusty blue-grey sky with no sun visible, calm slate-grey water with paler sandy streaks over the shallow sandbanks, worn brown wood; soft even low light from the left, no sunbeams, no glow, gentle soft shadows falling right. The air is clear (no fog, no haze).',
     'camera': 'EYE-LEVEL MEDIUM view from the deck just behind the bow of the navy sloop (' + BOAT + '), looking forward and a little to the side so all three faces show in three-quarter, the figures in the LEFT two thirds. FOREGROUND = the bow rail and a coiled rope cut by the bottom-left edge. MIDDLE = the three figures at the bow. BACK = flat calm water with two long pale sandbanks just breaking the surface, and far off on the left a second small navy sloop, small and pale with distance. The upper RIGHT third of the frame is plain pale sky with nothing in it with nothing at all in it (no mast, no rigging, no sail, no spar, no rope, no head, hat or arm of any figure), for a text tag. The three figures stand in a short diagonal from the pilot at front left to the officer a step behind at centre, all fully visible, every leg and foot shown above the bottom edge, none hidden by the rail.',
     'action': 'Exactly three figures at the bow. The local pilot leans over the rail, one arm stretched out pointing at a gap between the sandbanks, a sure squinting face. The navy sailor beside him swings a lead line on a rope over the side, watching the water with a careful face. The navy officer stands just behind the pilot at his shoulder (behind him, not beside him) and leans in, one hand on the rail, listening with a frown of concentration. The three are the only people anywhere in the frame: the far sloop shows only its hull, mast and furled sails, nobody aboard, no silhouettes.',
     'props': 'the bow rail, the lead weight on its rope, the rope coil, a small furled jib on a short spar above the bow at the far left, to the left of the three figures, the jib, spar and every rope kept entirely inside the left half of the frame, the far faint sloop with furled sails. No flags flying. No birds.',
     'scale': 'figures mid-size, about two fifths of the frame height; the far sloop small, about a tenth of the frame width.'},
]
