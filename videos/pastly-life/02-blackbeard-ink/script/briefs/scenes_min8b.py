"""Minute index 7 (video minute 8, b60-b67) plate pass, full auto 2026-11-29 under the min1-min7 rules. The old min8
used m7a four times (b60, b61, b64, b66), m7b twice (b61, b62), m7c twice (b63, b64) and m7d three times (b65, b66,
b67), and no archive picture. After this pass m7a-m7d appear once each, on the beat whose words they show:
  m7a (the deck brawl)        -> b60[0] "now it's even, on their ship"
  m7b (powder room, lit fuse) -> b61[1] "a lit fuse"
  m7c (sword snaps)           -> b64[0] "his blade snaps Maynard's sword"
  m7d (battered, still up)    -> b65[1] "five bullets, about twenty cuts, still standing"
Archive pictures (public domain, rows in assets/ink/photos/SOURCES.md) on b63[0] "BANG", b64[1] "neck cut" and
b66[0]. Three new plates where no plate or archive picture fits the words:
  b62[0] "the plan was to blow the whole ship up"      -> m7f_ship_cutaway
  b66[1] "his crewmates are going down one by one"     -> m7g_crew_down
  b67[1] "they still outnumber you, a few minutes left" -> m7h_surrounded
"""
import importlib.util
import pathlib

_m = importlib.util.spec_from_file_location('min1c', pathlib.Path(__file__).with_name('scenes_min1c.py'))
_min1c = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_min1c)
BOAT = _min1c.BOAT
NOTES = ('Min8 plate pass (full auto 11-29, same rules as min1-min7): three new plates so no plate repeats in the '
         'minute and each picture matches its words. m0c lessons: mid-size subjects, packed props, real sloop anatomy; '
         'no birds, exact counts, flags furled, no glow. m3g lessons: never ask for mist, fog or smoke; text zones empty '
         'of masts, ropes, heads, hats and arms; officer hat is the bicorne from CAST. No gore: hurt men lie or sit '
         'still, no blood, no wounds shown. Light matches m7a-m7d: overcast midday, slate-grey sea.')
OVERCAST = ('Overcast midday: flat dusty grey sky, slate-grey sea, worn brown wood; broad flat daylight from the upper '
            'left, soft low-contrast shadows falling right; flat painted sky with no glare, no sun disc, no glow. The air '
            'is clear (no smoke, no fog, no haze).')
SCENES = [
    {'id': 'm7f_ship_cutaway', 'minute': 'minute 8 (b62: the plan was to blow the whole ship up; slow pull back; text lower right)',
     'goal': 'the plan, shown as a cutaway: a side cross-section of the small navy sloop (' + BOAT + ') cut open like a '
             'cartoon diagram, the fight on the deck above and, directly below it in the hold, one pirate crouched by a '
             'stack of powder kegs with a long fuse cord, the whole ship sitting on top of the kegs.',
     'cast': [('crew', 3), ('navy', 3)],
     'palette': OVERCAST + ' Inside the hold: dim warm-brown wood, the cut edge of the hull shown as clean pale planks.',
     'camera': 'FLAT SIDE-ON CUTAWAY view, the whole sloop seen exactly from the side and sliced open lengthwise, filling '
               'the middle two thirds of the frame width, waterline across the lower third. TOP = the deck with the '
               'mast and furled sail in the LEFT third. MIDDLE = the cut-open hold under the deck, a ladder down from a '
               'hatch, the powder room at the centre. BOTTOM = slate-grey sea below the waterline. The lower RIGHT '
               'quarter is plain sea and hull planking with nothing in it, for a text tag.',
     'action': 'Exactly six figures. On the deck three navy sailors and two pirate crewmen push and shove with swords, '
               'small, no blood. In the hold directly below them one pirate crewman crouches beside the kegs holding the '
               'end of a long fuse cord, looking up at the ceiling with a nervous grin. The fuse is not lit, no sparks.',
     'props': 'eight round wooden powder kegs with plain iron hoops (no letters, no symbols) stacked in the hold, one long '
              'fuse cord, a ladder, a hatch, deck planks, the mast with a furled sail, rigging in the left third only. '
              'No lanterns, no birds. All flags furled tight. No fire, no glow.',
     'scale': 'sloop about four men long; kegs reach a crouching man\'s chest; deck figures about one sixth of the frame height.'},
    {'id': 'm7g_crew_down', 'minute': 'minute 8 (b66: his crewmates are going down one by one; slow pan right to left; text upper left)',
     'goal': 'the tide turns: on the navy sloop deck the pirate crewmen are down one after another (sitting dazed, lying '
             'still, one held by two navy sailors), while more navy sailors stand over them; Blackbeard is a small '
             'figure still fighting at the far end.',
     'cast': [('bb', 1), ('crew', 3), ('navy', 4)],
     'palette': OVERCAST,
     'camera': 'EYE-LEVEL WIDE view straight along the deck from the stern toward the bow. FOREGROUND = a dropped '
               'cutlass and a pirate hat lying on the planks, cut by the bottom-right frame edge. MIDDLE = the three '
               'pirate crewmen down at staggered depths across the centre and right. BACK = Blackbeard small near the '
               'bow, the mast and furled sail in the RIGHT third. The upper LEFT quarter is plain grey sky over the rail '
               'with nothing in it (no mast, no rope, no head, hat or arm), for a text tag.',
     'action': 'Exactly eight figures. One pirate crewman sits slumped against the rail with eyes shut; one lies flat on '
               'his back, still, eyes closed; one is held by both arms by two navy sailors, his feet off the deck, '
               'looking scared. Two more navy sailors stand over the others with swords lowered. At the far end '
               'Blackbeard swings his sword, roaring, alone. No blood, no wounds.',
     'props': 'deck planks, a dropped cutlass, a dropped pirate hat, a coil of rope, a barrel, the rail, the mast with a '
              'furled sail in the right third. No birds. All flags furled tight. No smoke.',
     'scale': 'near figures about two fifths of the frame height; Blackbeard about one sixth.'},
    {'id': 'm7h_surrounded', 'minute': 'minute 8 (b67: they still outnumber you, a few minutes left; slow push in; text lower centre)',
     'goal': 'outnumbered: seen from behind Blackbeard, a wall of navy sailors fills the deck in front of him, swords '
             'pointed at him, far too many to fight; Blackbeard\'s back and shoulders in the foreground, sword still raised.',
     'cast': [('bb', 1), ('officer', 1), ('navy', 7)],
     'palette': OVERCAST,
     'camera': 'OVER-THE-SHOULDER view from just behind Blackbeard at his shoulder height, Blackbeard seen from behind and '
               'a little to the left, large in the LEFT third, cut at the waist by the bottom frame edge, his torn coat '
               'and crooked hat visible. MIDDLE = seven navy sailors in two staggered rows across the centre and right, '
               'the officer in the middle of the front row. BACK = rail, sea, sky. The lower centre band of the frame '
               'is plain deck planks with nothing in it (no feet, no swords), for a text tag.',
     'action': 'Exactly nine figures. Blackbeard stands with his sword raised in one hand, his coat torn, his hat askew. '
               'Seven navy sailors face him in two rows, swords pointed at him, determined faces, some stepping forward. '
               'The officer in the front row points his sword at Blackbeard. No blood, no wounds shown.',
     'props': 'deck planks, plain swords, the rail, the mast and furled sail at the far right edge, rigging. No birds. '
              'All flags furled tight. No smoke.',
     'scale': 'Blackbeard about two thirds of the frame height; navy sailors about one third.'},
]
