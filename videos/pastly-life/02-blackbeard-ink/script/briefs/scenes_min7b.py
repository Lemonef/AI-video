"""Minute index 6 (video minute 7, b51-b59) plate pass, full auto 2026-11-29 under the min1-min6 rules. The old min7
used m6a_broadside three times (b51, b52, b55), m6b_navy_hurting three times (b52, b53, b54), m6c twice (b55, b56)
and m6d twice (b58, b59), and no archive picture. After this pass m6a-m6c appear once each, on the beat whose words
they show, and m6d keeps only b59 "the hatches burst open" (its CALLBACKS entry is dropped):
  m6a (the broadside fired)           -> b51[0] "fires everything on one side of the ship at once"
  m6b (navy men down, captain dead)    -> b52[2] "and its captain is dead"
  m6c (empty deck, hooks thrown)       -> b56[1] "throw hooks across and pull the two boats together"
  m6d (hatches burst)                  -> b59[0] "the hatches burst open"
Three archive pictures (public domain, rows in assets/ink/photos/SOURCES.md): Willem van de Velde's 'The Cannon Shot'
(c. 1707) on b52[0] "it's a massacre", Frank Schoonover's 'Blackbeard in Smoke and Flame' (1922) on b54[1] "for a
moment it looks like you win", an 18th-century hand grenade on b55[1] "bottles stuffed with gunpowder".
Three new plates where no plate or archive picture fits the words:
  b53[1] "twenty of you, sixty of them, a third of them are down" -> m6e_navy_reeling
  b55[0] "the smoke clears; Maynard's deck looks almost empty"    -> m6g_deck_empty
  b58[0] "never trust a free win. You jump across."               -> m6h_jump_across
"""
import importlib.util
import pathlib

_m = importlib.util.spec_from_file_location('min1c', pathlib.Path(__file__).with_name('scenes_min1c.py'))
_min1c = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_min1c)
BOAT = _min1c.BOAT
NOTES = ('Min7 plate pass (full auto 11-29, same rules as min1-min6): three new plates so no plate repeats in the '
         'minute and each picture matches its words; three public-domain archive pictures take the massacre, the '
         'brief hope and the grenade slots. m0c lessons: mid-size subjects, packed props, real sloop anatomy; no '
         'birds, exact counts, flags furled, no glow. m3g lessons: never ask for mist, fog or smoke; text zones empty '
         'of masts, ropes, heads, hats and arms; officer hat is the bicorne from CAST. No gore: hurt men lie or sit '
         'still, no blood, no wounds shown. Light matches m6a-m6d: overcast grey morning, slate-green water.')
OVERCAST = ('Overcast grey morning: flat dusty grey sky, slate-green water, worn brown wood; broad flat daylight from '
            'the upper left, soft low-contrast shadows falling right; flat painted sky with no glare, no sun disc, no '
            'glow. The air is clear (no smoke, no fog, no haze).')
SCENES = [
    {'id': 'm6e_navy_reeling', 'minute': 'minute 7 (b53: twenty of you, sixty of them; in one blast a third of them are down; slow push in; text upper right)',
     'goal': 'the navy sloop just after the broadside: half the navy sailors are down on the deck, dazed and still, the rest stand shaken among splintered planks and a knocked-over cannon, staring at the pirate sloop in disbelief.',
     'cast': [('navy', 6)],
     'palette': OVERCAST,
     'camera': 'EYE-LEVEL MEDIUM-WIDE view along the deck of a small navy sloop, looking toward the bow, the mast and furled sail in the LEFT third. FOREGROUND = a splintered rail piece and a tipped bucket cut by the bottom-left frame edge. MIDDLE = the six navy sailors spread across the deck in the centre and lower right. BACK = the rail, flat slate-green water and the low shore. The upper RIGHT quarter of the frame is plain grey sky with nothing in it (no mast, no rope, no rigging, no head, hat or arm), for a text tag; the mast and rig stay in the left third.',
     'action': 'Exactly six navy sailors. Three are down: one lies flat on his back with eyes closed, one sits slumped against the rail with his hat knocked off and eyes shut, one lies on his side over a coil of rope. Three are standing: one helps a fallen mate by the arm with a worried look, one clutches the rail staring out to sea, mouth open in shock, one stands frozen with an empty bucket, eyes wide. Every face visible in three-quarter. No blood, no wounds, no gore. Nobody fires, nobody holds a weapon.',
     'props': 'deck planking with splintered gaps, a small cannon knocked onto its side, scattered wooden splinters, rope coils, a bucket, the mast and furled mainsail in the left third. No birds. All flags furled tight. No smoke, no fire.',
     'scale': 'figures mid-size, about a third of the frame height.'},
    {'id': 'm6g_deck_empty', 'minute': "minute 7 (b55: the smoke clears; on Maynard's boat the deck looks almost empty, nobody moving; slow push in; text upper left)",
     'goal': "the bait: seen from the pirate sloop, Maynard's navy sloop drifts close across a short strip of water and its deck looks almost empty, two still bodies lying on the planks and nobody moving, while two pirates at the near rail lean out to look, grinning.",
     'cast': [('crew', 2), ('navy', 2)],
     'palette': OVERCAST,
     'camera': "EYE-LEVEL MEDIUM view over the near rail of the pirate sloop (" + BOAT + "), the two pirates seen from behind and three-quarter on in the lower LEFT, cut at the waist by the bottom frame edge. MIDDLE = a short strip of slate-green water. BACK = the navy sloop broadside-on across the centre and right of the frame, its single mast and furled sail in the right half, its deck clearly visible: bare planks, a closed square hatch cover in the middle of the deck, two navy sailors lying still on the deck, nobody standing. The upper LEFT quarter of the frame is plain grey sky with nothing in it (no mast, no rope, no head, hat or arm), for a text tag.",
     'action': 'Exactly four figures. On the near rail two pirates lean forward on the rail looking across, one grinning wide, one pointing at the empty deck with a sly look. On the navy deck exactly two navy sailors lie flat and still, eyes closed, no blood. Nobody stands on the navy sloop. The hatch cover on the navy deck is closed flat.',
     'props': 'the near rail, a rope coil and a grappling hook lying on the near deck, the navy sloop with one mast, furled sail, a closed square hatch cover and a small cannon on its deck. No birds. All flags furled tight, the navy flag furled on its staff. No smoke.',
     'scale': 'near pirates large, about half the frame height; navy sloop about two thirds of the frame width; lying sailors small.'},
    {'id': 'm6h_jump_across', 'minute': 'minute 7 (b58: never trust a free win; you jump across; quick push in; text upper right)',
     'goal': "the boarding leap: the two sloops are pulled together by grappling ropes and Blackbeard leads his men leaping across the gap onto the navy deck, cutlasses up, roaring, the navy deck still looking empty.",
     'cast': [('bb', 1), ('crew', 3)],
     'palette': OVERCAST,
     'camera': "LOW-ANGLE MEDIUM-WIDE side view of the narrow gap between the two sloops, the pirate sloop (" + BOAT + ") rail on the LEFT, the navy sloop rail on the RIGHT, taut grappling ropes stretched between the rails. Blackbeard mid-leap over the gap in the centre-left, two crewmen leaping behind him, one crewman climbing onto the left rail. BACK = the navy deck with a closed square hatch cover, the navy mast and furled sail in the right half. The upper RIGHT quarter of the frame is plain grey sky with nothing in it (no mast top, no rope, no sail, no head, hat or arm), for a text tag.",
     'action': 'Exactly four figures. Blackbeard leaps across with his cutlass raised overhead, mouth open in a roar, black beard flying. Two crewmen leap after him with cutlasses up and fierce grins. One crewman climbs onto the left rail ready to jump. Every face visible. Nobody is on the navy deck. The hatch cover is closed.',
     'props': 'both sloop rails, three taut grappling ropes with iron hooks biting the navy rail, slate-green water in the gap below, the closed hatch cover, the navy mast and furled sail. No birds. All flags furled tight. No smoke, no fire, no glow.',
     'scale': 'figures mid-size, about two fifths of the frame height.'},
]
