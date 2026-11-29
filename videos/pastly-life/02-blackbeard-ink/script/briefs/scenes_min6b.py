"""Minute index 5 (video minute 6, b42-b50) plate pass, full auto 2026-11-29 under the min1-min5 rules. The old min6
used m5b_both_stuck four times (b43, b44, b45, b46), m5a twice (b42, b43), m5c twice (b46, b47) and m5d twice (b48,
b50), and no archive picture. After this pass each of m5a-m5d appears once, on the beat whose words it shows:
  m5a (axe on the anchor cable)          -> b43[0] "cut the anchor rope"
  m5b (navy crew heaving barrels over)   -> b45[0] "throws its ballast overboard, even its water barrels"
  m5c (navy rowing in, gap closing)      -> b47[0] "the gap is closing"
  m5d (Blackbeard raising a cup, shouting) -> b50[0] "no mercy" (the 1724 account has him drink a toast to it)
b44[0] "a ridge of sand under the water" takes the 1852 U.S. Coast Survey sketch of Ocracoke Inlet (public domain,
shoal soundings round the real inlet). Four new plates where no plate or archive picture fits the words:
  b42[0] "he may never have killed anyone. Today that changes." -> m5e_today_changes
  b43[1] "then a jolt, your ship sits still"                      -> m5f_jolt
  b46    "all stuck in the sand like a beach traffic jam"         -> m5g_traffic_jam (b46 becomes one shot)
  b48    "Damn you for villains, who are you?"                    -> m5h_who_are_you
"""
import importlib.util
import pathlib

_m = importlib.util.spec_from_file_location('min1c', pathlib.Path(__file__).with_name('scenes_min1c.py'))
_min1c = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_min1c)
BOAT = _min1c.BOAT
NOTES = ('Min6 plate pass (full auto 11-29, same rules as min1-min5): four new plates so no plate repeats in the '
         'minute and each picture matches its words; the 1852 Coast Survey Ocracoke chart takes the sandbar slot. '
         'm0c lessons: mid-size subjects, packed props, real sloop anatomy; no birds, exact counts, flags furled, '
         'no glow. m3g lessons: never ask for mist or fog; text zones empty of masts, ropes, heads, hats and arms; '
         'officer hat is the bicorne from CAST. Light matches m5a-m5d: overcast grey morning, slate-green water. Free-leg review (groq, openrouter, gemini) applied: m5g count fixed to ten, m5f camera from the port side so the mast stays right, simpler barrel pose, m5h hands empty (no cup). Smoke/fuse and flag-pointing suggestions rejected: no smoke/glow rule, and b49 carries the we-are-no-pirates line on a quote card.')
OVERCAST = ('Overcast grey morning: flat dusty grey sky, slate-green water, pale tan sandbars, worn brown wood; broad '
            'flat daylight from the upper left, soft low-contrast shadows falling right; flat painted sky with no '
            'glare, no sun disc, no glow. The air is clear (no fog, no haze).')
SCENES = [
    {'id': 'm5e_today_changes', 'minute': 'minute 6 (b42: one historian says he may never have killed anyone; today that changes; slow pan; text low right)',
     'goal': 'the calm before the fight: at first light Blackbeard stands alone at the rail of his anchored sloop, one gloved hand resting on the hilt of his sheathed cutlass, staring hard across the water at two small navy sloops at the mouth of the inlet, his face grim and still.',
     'cast': [('bb', 1)],
     'palette': OVERCAST,
     'camera': 'EYE-LEVEL MEDIUM view from his deck, behind and beside Blackbeard, three-quarter on so his face shows, Blackbeard in the LEFT half of the frame. FOREGROUND = a coiled rope and the top of a barrel cut off by the bottom-left frame edge. MIDDLE = Blackbeard at the rail of the pirate sloop (' + BOAT + '), the mast and furled sail behind him on the left. BACK = flat slate-green water, a low wooded shoreline, and in the centre-right distance two small navy sloops with furled sails side by side at the inlet mouth, small with distance. The lower RIGHT quarter of the frame is plain open water with nothing in it (no boat, no rope, no rail post, no hat, no arm), for a text tag.',
     'action': 'Exactly one figure, Blackbeard. He stands still at the rail, chin down, eyes narrowed at the far navy sloops, mouth a hard flat line, one gloved hand on the hilt of the cutlass that stays in its scabbard at his hip, the other hand flat on the rail. No smoke, nothing fired, nobody else visible on either navy sloop.',
     'props': 'the rail, the mast and furled mainsail, rigging lines, the rope coil, the barrel, the sheathed cutlass, the two far navy sloops with furled sails. No birds. All flags furled tight. No smoke.',
     'scale': 'Blackbeard mid-size, about half the frame height; each far sloop about a twelfth of the frame width.'},
    {'id': 'm5f_jolt', 'minute': 'minute 6 (b43: then a jolt, your ship sits still; quick push in; text upper left)',
     'goal': 'the moment the pirate sloop runs onto the sandbar: the whole crew is thrown forward off balance as the hull stops dead, one crewman thrown over a barrel, another grabbing a rope to stay up, a bucket flying, and a small spray of sand-coloured water bursting up at the bow.',
     'cast': [('crew', 4)],
     'palette': OVERCAST,
     'camera': 'EYE-LEVEL MEDIUM-WIDE view from the port side of the deck of the pirate sloop (' + BOAT + '), looking forward and to the right toward the bow, the mast standing in the right half of the frame, the figures in the RIGHT two thirds, three-quarter on so the faces show. FOREGROUND = a tipped crate and a loose rope coil cut by the bottom-right frame edge. MIDDLE = the four crewmen pitching forward on the deck. BACK = the bow with a short burst of churned sandy water and a pale sand shoal just under the surface ahead, and the low shore. The upper LEFT third of the frame is plain grey sky with nothing at all in it (no mast, no sail, no rigging, no rope, no head, hat or arm of any figure), for a text tag; the mast and rig stay in the right half.',
     'action': 'Exactly four crewmen, all caught mid-stumble, leaning hard toward the bow. One is thrown forward over a barrel, bent at the waist, head down but face visible, eyes wide. One clutches a rigging rope with both hands, feet sliding, teeth gritted. One sits down hard on the deck, mouth open in a yell. One stumbles forward with arms windmilling, a wooden bucket flying out of his hand. Every face visible in three-quarter, each a different shocked look. Nobody holds a weapon. Nobody is hurt.',
     'props': 'the deck planking, the barrel, the flying bucket, the tipped crate, rope coils, the mast and furled mainsail in the right half, the bow splash of sandy water. No birds. All flags furled tight.',
     'scale': 'figures mid-size, about a third of the frame height.'},
    {'id': 'm5g_traffic_jam', 'minute': 'minute 6 (b46: grown men with cannons, all stuck in the sand like a beach traffic jam; slow push in; text upper left)',
     'goal': 'a comic beach traffic jam: seen from high above, three small sloops sit stuck at odd tilts on pale sandbars in shallow water, each crew pushing with long poles or standing in the knee-deep water shoving at the hull, everyone fed up, nobody moving.',
     'cast': [('bb', 1), ('crew', 3), ('officer', 1), ('navy', 5)],
     'palette': OVERCAST,
     'camera': 'HIGH-ANGLE WIDE view looking down at about forty-five degrees over the inlet shallows. The pirate sloop (' + BOAT + ', black-hulled, small cannons on deck) sits on a sandbar in the RIGHT third, tilted to one side; the two small navy sloops sit on sandbars in the LOWER half of the frame only (centre-bottom and bottom-left, both hulls entirely below the horizontal middle line), one tilted the other way. All three are real decked sailing sloops, not rowboats: a raised rail round a flat deck, a bowsprit, one tall mast, and exactly two small black cannons poking out over the rail on each sloop, clearly visible. FOREGROUND = the edge of a pale sandbar and shallow ripples along the bottom. BACK = slate-green water and a strip of low wooded shore along the top right. The upper LEFT quarter of the frame (left half, top half) is plain open slate-green water with nothing in it (no boat, no hull, no pole, no mast top, no figure), for a text tag; every hull and mast stays out of it.',
     'action': 'On the pirate sloop: Blackbeard stands with hands on hips glaring at the water, the thin lit fuses tucked under his hat trailing two small grey wisps as on his character sheet (the only smoke in the picture), one crewman leans on a long pole pushing at the sand, two crewmen stand knee-deep in the water shoving the hull. On the first navy sloop: the navy officer in his large black two-cornered bicorne hat (clearly readable from above) throws his hands up in frustration, two navy sailors push with poles. On the second navy sloop: three navy sailors stand knee-deep in the water heaving at the hull. Exactly ten figures in total (four on the pirate sloop, three on each navy sloop), all small, every face a fed-up look. Nobody fires, nobody holds a weapon.',
     'props': 'three small single-mast sloops with furled sails, small cannons on each deck, long wooden poles, pale sandbars, ripples. No birds. All flags furled tight. No smoke.',
     'scale': 'each sloop about a quarter of the frame width; figures small, about a fifteenth of the frame height.'},
    {'id': 'm5h_who_are_you', 'minute': 'minute 6 (b48: across the water Blackbeard shouts, damn you for villains, who are you; slow push in; text low right)',
     'goal': 'Blackbeard shouting across the water: he leans out over the rail of his stuck sloop, both hands cupped round his mouth, bellowing at the navy sloop across a strip of water, while on the far sloop the navy officer turns toward the shout.',
     'cast': [('bb', 1), ('crew', 1), ('officer', 1), ('navy', 2)],
     'palette': OVERCAST,
     'camera': 'EYE-LEVEL MEDIUM view from the deck of the pirate sloop (' + BOAT + '), Blackbeard in the LEFT half, side-on and leaning toward the right, his face in clear profile with the mouth wide open. FOREGROUND = the rail and a coiled rope cut by the bottom-left frame edge. MIDDLE = Blackbeard at the rail, one crewman crouched behind him peeking over the rail. BACK = a strip of slate-green water and, in the upper right, the small navy sloop at mid-distance with the officer and two navy sailors at its rail; its mast and sails sit in the upper right. The lower RIGHT quarter of the frame is plain open water with nothing in it (no boat, no rope, no rail post, no hat, no arm), for a text tag.',
     'action': 'Exactly five figures. Blackbeard leans out over the rail with both hands cupped round his open mouth, eyebrows slammed down, shouting hard. One crewman crouches behind him peeking over the rail with a nervous grin. On the far navy sloop the navy officer, wearing his bicorne hat, turns toward the shout with a stern, alert face, and two navy sailors behind him stare across, wide-eyed. No smoke, nobody fires, nobody holds a raised weapon. Both hands are empty, held open round his mouth; nothing in them.',
     'props': 'the pirate sloop rail, rope coil, a barrel, the far navy sloop with furled sails, its rail. No birds. All flags furled tight, the navy flag furled on its staff. No smoke, no speech bubbles, no writing.',
     'scale': 'Blackbeard mid-size, about half the frame height; the far figures small, about a sixth of the frame height.'},
]
