"""Minutes 9-11 (b69-b87) plate pass, full auto 2026-11-29 under the min1-min8 rules. The old wiring used m8a three
times (b68-b70), m8b three times (b71-b73), m9a/m9c/m9d twice each, m10a three times (b84-b86) and m10b twice (b87).
After this pass each plate appears once per minute, on the beat whose words it shows. Ten new plates:
  b69[0] "to Virginia"                         -> m8d_sail_north
  b70[1] "just a legend" (headless swim)        -> m8g_swim_legend
  b71[1] "in time" (fuse stopped)               -> m8e_fuse_stopped
  b73[1] "in the pirate's DMs" (Knight letter)  -> m8f_knight_letter
  b79[2] the crew led off to trial              -> m9e_led_away
  b81[0] "Samuel Odel"                          -> m9f_odel_freed
  b81[1] "party guest: freed"                   -> m9g_odel_walks
  b85[1] "no promotion"                         -> m10c_no_promotion
  b86[0] "paid four years late"                 -> m10d_paid_late
  b87[2] "tell us in the comments"              -> m10e_crew_ask
"""
import importlib.util
import pathlib

_m = importlib.util.spec_from_file_location('min1c', pathlib.Path(__file__).with_name('scenes_min1c.py'))
_min1c = importlib.util.module_from_spec(_m)
_m.loader.exec_module(_min1c)
BOAT = _min1c.BOAT
NOTES = ('Min9-11 plate pass (full auto 11-29, same rules as min1-min8): ten new plates so no plate repeats in a '
         'minute and each picture matches its words. m0c lessons: mid-size subjects, packed props, real sloop anatomy; '
         'no birds, exact counts, flags furled, no glow. m3g lessons: never ask for mist, fog or smoke; text zones empty '
         'of masts, ropes, heads, hats and arms; officer hat is the bicorne from CAST. No gore: no blood, no wounds, no '
         'severed head shown (a lidded crate only). Min9 rule: no gallows, no nooses, no hanging shown.')
OVERCAST = ('Overcast midday: flat dusty grey sky, slate-grey sea, worn brown wood; broad flat daylight from the upper '
            'left, soft low-contrast shadows falling right; flat painted sky with no glare, no sun disc, no glow. The air '
            'is clear (no smoke, no fog, no haze).')
HOLD = ('Dim ship hold: warm brown wood, soft daylight falling through an open hatch from the upper left, gentle soft '
        'shadows, no lantern glow, no sparks. The air is clear (no smoke, no haze).')
OFFICE = ('Dusty colonial office interior: pale plaster walls, worn brown wood desk and shelves, soft daylight from a '
          'window on the left, gentle soft shadows, no glow. The air is clear (no dust beams, no haze).')
STREET = ('Bright overcast day: pale dusty blue sky, grey cobbles, worn brown and grey wooden town houses; soft diffused '
          'daylight, gentle soft shadows, no glow. The air is clear (no fog, no haze).')
JAIL = ('Cold winter interior: cool grey stone, dusty blue shadows, pale daylight through a small barred window on the '
        'left; gentle soft shadows, no glow. The air is clear (no haze).')
DUSK = ('Calm dusk at sea: soft dusty orange and lilac sky, slate-blue water, worn brown wood; low soft light from the '
        'left, gentle soft shadows; flat painted sky with no sun disc, no glare, no glow. The air is clear.')
SCENES = [
    {'id': 'm8d_sail_north', 'minute': 'minute 9 (b69: they sail back to Virginia; slow pan left to right; text upper left)',
     'goal': 'the trip home: the small navy sloop (' + BOAT + ') sailing up a calm coast, seen small and far, the officer '
             'standing at the bow with his BACK to the camera looking ahead to the right, a plain lidded wooden crate lashed onto the '
             'bowsprit spar itself with rope.',
     'cast': [('officer', 1), ('navy', 3)],
     'palette': OVERCAST,
     'camera': 'DISTANT EYE-LEVEL WIDE side view from the water, the sloop moving left to right, the whole hull inside the '
               'middle and right thirds only (stern at about 40% of the frame width, bow tip at about 85%), lots of empty sea '
               'and sky around it; one mast at about 62% of the frame width carrying ONE gaff mainsail: a four-sided fore-and-aft sail that sits BEHIND the mast (toward the stern, on the mast\'s left), its top edge on a short spar (the gaff) angled up and back toward the stern; nothing crosses forward of the mast except a small triangular jib to the bowsprit; NO yard across the mast, NO lug or lateen sail, NO square sail; all sail stays right of the frame centre; a low green-grey shoreline along the far horizon. The upper LEFT '
               'quarter is plain grey sky with nothing in it (no mast, no rope, no sail, no bird), for a text tag.',
     'action': 'Exactly four figures. The officer stands at the bow seen from BEHIND in back three-quarter view (his back and '
               'shoulders toward the camera, head turned right toward the bow, NO face and NO eyes visible, no chest or coat '
               'buttons visible), one hand on the rail, calm. His hat is a BICORNE worn side to side: from behind it reads as '
               'a flat half-moon across the head, NO point at the front or back, NOT a three-cornered tricorne. Two navy sailors haul a line at the mast. At the stern '
               'one sailor holds a long straight wooden tiller bar that sticks out forward from the rudder head, clearly drawn '
               'and clearly in his hands. Small calm wake behind the hull.',
     'props': 'the sloop with one raised sail, rigging, a plain closed wooden crate tied to the bowsprit with rope (lid '
              'nailed shut, nothing showing), a long straight tiller bar, a low shoreline. No flag, no pennant, no streamer anywhere. No birds. No smoke.',
     'scale': 'sloop about four men long, stern at about 40% and bow tip at most 88% of the frame width (hull plus bowsprit at most 48% of the width); each figure at most one seventh of the frame height (small, the shot is far away).'},
    {'id': 'm8e_fuse_stopped', 'minute': 'minute 9 (b71: they stopped the fuse in time; slow push in; text upper left)',
     'goal': 'saved in time: in the hold of the pirate sloop a navy sailor kneels by a stack of powder kegs and pinches '
             'the unlit fuse cord in two with his fingers, a pirate crewman sitting tied up against the wall behind him, '
             'grumpy.',
     'cast': [('navy', 1), ('crew', 1)],
     'palette': HOLD,
     'camera': 'LOW view at keg height inside the hold, the kegs stacked in the RIGHT half, the navy sailor kneeling in the '
               'centre, the tied crewman sitting at the back right. The upper LEFT quarter is plain dark plank wall and '
               'the hatch light with nothing in it (no rope, no head, no hat, no arm), for a text tag.',
     'action': 'Exactly two figures. The navy sailor kneels, holding the long fuse cord in both hands and pulling it '
               'apart where it is cut, a relieved half smile, wiping his brow with his sleeve. The pirate crewman sits '
               'with his hands tied in front of him with rope, scowling, arms crossed. The fuse is not lit, no sparks.',
     'props': 'six round wooden powder kegs with plain iron hoops (no letters, no symbols), one long fuse cord cut in two, '
              'a ladder under an open hatch, plank walls, a coil of rope. No lanterns, no fire, no glow.',
     'scale': 'kegs reach a kneeling man\'s chest; figures about half the frame height.'},
    {'id': 'm8f_knight_letter', 'minute': 'minute 9 (b73: the letter in the pirate\'s DMs; slow push in; text upper left)',
     'goal': 'the secret letter: the colonial official in a powdered wig (Tobias Knight) sits at a desk sealing a folded '
             'letter with red wax, while a pirate crewman waits by the door with his hat in his hands, glancing around '
             'nervously.',
     'cast': [('wig', 1), ('crew', 1)],
     'palette': OFFICE,
     'camera': 'EYE-LEVEL MEDIUM view across the room, the desk and the official in the RIGHT half, the crewman at the '
               'door in the centre-left middle distance. The upper LEFT quarter is plain plaster wall with nothing on '
               'it (no picture, no shelf, no window, no head), for a text tag.',
     'action': 'Exactly two figures. The official presses a seal onto a blob of red wax on a folded letter, looking '
               'sideways at the crewman with a sly little smile. The crewman stands by the half-open door turning his hat '
               'in both hands, eyes darting. Nobody else in the room.',
     'props': 'a wooden desk, a folded letter, a stick of red sealing wax, a small brass seal, a quill in an ink pot, a '
              'candlestick without a flame, a half-open wooden door, a small shelf of books on the right wall. No glow.',
     'scale': 'figures about half the frame height; the desk reaches the seated man\'s chest.'},
    {'id': 'm9e_led_away', 'minute': 'minute 10 (b79: the crew are marched off to trial; slow pan right to left; text upper right)',
     'goal': 'marched off: three navy guards lead a line of four pirate crewmen in chains down a cobbled town street '
             'toward a plain courthouse, seen from behind.',
     'cast': [('navy', 3), ('crew', 4)],
     'palette': STREET,
     'camera': 'EYE-LEVEL view from behind the line, looking down the street, the prisoners walking away from camera in '
               'the centre and LEFT half, the plain brick courthouse with steps at the far end, wooden houses on both '
               'sides. The upper RIGHT quarter is plain sky over low roofs with nothing in it (no sign, no bird, no head), '
               'for a text tag.',
     'action': 'Exactly seven figures, all seen from behind or in profile. Four pirate crewmen shuffle in a line, wrists '
               'chained in front, heads down. One navy guard leads at the front, two walk beside the line holding plain '
               'muskets upright. No gallows, no nooses, no rope hanging from anything.',
     'props': 'cobbled street, wrist chains, two muskets held upright, wooden town houses, a plain brick courthouse with '
              'steps and a door, a hand cart by a wall. No birds, no gallows, no signs with letters.',
     'scale': 'near figures about two fifths of the frame height; courthouse about one third of the frame height.'},
    {'id': 'm9f_odel_freed', 'minute': 'minute 10 (b81: Samuel Odel; slow push in; text upper right)',
     'goal': 'unlocked: in a stone jail cell a navy guard bends to unlock the wrist shackles of a well-dressed party guest '
             '(Samuel Odel, the merchant), who holds his wrists out with a hopeful, sheepish grin.',
     'cast': [('navy', 1), ('merchant', 1)],
     'palette': JAIL,
     'camera': 'EYE-LEVEL MEDIUM view inside the cell, both figures in the LEFT two thirds, the barred window on the left '
               'wall. The upper RIGHT quarter is plain grey stone wall with nothing on it (no bars, no chain, no head, '
               'no hat), for a text tag.',
     'action': 'Exactly two figures. The merchant sits on a plain wooden bench holding both wrists out, an iron shackle on '
               'each, smiling sheepishly with raised eyebrows. The guard bends over him turning a big iron key in one '
               'shackle, a bored face. One shackle already hangs open.',
     'props': 'iron wrist shackles with a short chain, a big iron key on a ring, a wooden bench, a straw pile, a small '
              'barred window, a stone floor. No birds. No glow.',
     'scale': 'figures about three fifths of the frame height.'},
    {'id': 'm9g_odel_walks', 'minute': 'minute 10 (b81: party guest, freed; slow pull back; text lower centre)',
     'goal': 'off scot free: the party guest (Samuel Odel, the merchant) strolls out of a courthouse door into the street, '
             'tipping his hat with a sly grin, a navy guard in the doorway behind him shrugging.',
     'cast': [('merchant', 1), ('navy', 1)],
     'palette': STREET,
     'camera': 'LOW EYE-LEVEL view from the street toward the courthouse door, the merchant in the centre stepping down '
               'onto the cobbles, the guard small in the doorway behind. The lower centre band of the frame is plain '
               'grey cobbles with nothing on it (no feet, no shadows of people, no objects), for a text tag.',
     'action': 'Exactly two figures. The merchant walks toward camera with a light step, tipping his hat with one hand, '
               'a sly grin, his other hand in his coat pocket. The guard leans in the doorway with arms spread in a '
               'shrug. No chains on the merchant.',
     'props': 'a plain brick courthouse front with a wooden door and three stone steps, grey cobbles, wooden town houses '
              'at the sides. No birds, no gallows, no signs with letters.',
     'scale': 'the merchant about half the frame height; the guard about one fifth.'},
    {'id': 'm10c_no_promotion', 'minute': 'minute 11 (b85: no promotion for Maynard; slow push in; text lower left)',
     'goal': 'no reward: the navy officer (Maynard) stands hopefully at attention before a desk, while a stern older '
             'official in a powdered wig behind the desk shakes his head and pushes a paper aside.',
     'cast': [('officer', 1), ('wig', 1)],
     'palette': OFFICE,
     'camera': 'EYE-LEVEL MEDIUM view from the side, the officer standing in the RIGHT third facing left, the desk and '
               'seated official in the centre. The desk has a SOLID closed wooden front panel down to the floor, so the '
               'official\'s legs and feet are hidden behind it. The lower LEFT quarter is plain wooden floor and that '
               'closed desk front with nothing on it (no feet, no shoes, no papers, no objects), for a text tag.',
     'action': 'Exactly two figures. The officer stands straight with his bicorne hat under his arm, a hopeful face '
               'turning to dismay. The wigged official sits, eyes looking DOWN at the desk (never at the officer), head tilted '
               'mid-shake, one hand pushing a single sheet of paper away across the desk. The officer wears WHITE '
               'trousers (not dark breeches) with black boots, as on his character sheet.',
     'props': 'a wooden desk, one sheet of paper, a quill in an ink pot, a closed ledger, a window on the left wall, a '
              'small shelf. No glow, no signs with letters.',
     'scale': 'figures about three fifths of the frame height.'},
    {'id': 'm10d_paid_late', 'minute': 'minute 11 (b86: paid four years late; slow push in; text lower left)',
     'goal': 'finally paid: an older, greying navy officer (Maynard, four years later) holds out his palm as a clerk in a '
             'powdered wig drops one tiny coin purse into it, the officer staring at it, deadpan.',
     'cast': [('officer', 1), ('wig', 1)],
     'palette': OFFICE,
     'camera': 'EYE-LEVEL CLOSE-MEDIUM view across a wooden counter, the officer in the RIGHT half, the clerk behind the '
               'counter in the centre. The lower LEFT quarter is plain counter top with nothing on it (no coins, no '
               'hands, no papers), for a text tag.',
     'action': 'Exactly two figures. The officer has grey streaks in his hair, his coat a little faded; he holds out one '
               'open palm and stares flatly at the tiny cloth purse landing in it. The clerk drops the purse with two '
               'fingers, bored. One cobweb in the upper corner of the room.',
     'props': 'a wooden counter, one tiny cloth coin purse, a ledger open on the counter with plain lines (no letters), a '
              'quill, a window on the left wall, one cobweb in the upper right corner. No glow.',
     'scale': 'figures about three fifths of the frame height; the purse about the size of a plum.'},
    {'id': 'm10e_crew_ask', 'minute': 'minute 11 (b87: tell us in the comments; slow push in; text top centre)',
     'goal': 'the sign-off: Blackbeard and his crew on the deck of their sloop at dusk turn to face the viewer, Blackbeard '
             'pointing straight at the camera with a grin, the crew leaning in curious.',
     'cast': [('bb', 1), ('crew', 3)],
     'palette': DUSK,
     'camera': 'EYE-LEVEL MEDIUM view from the deck facing the group, Blackbeard in the centre, the three crewmen around '
               'him at staggered depths, the mast at the far left edge, sea and sky behind. The top centre band of the '
               'frame is plain sky with nothing in it (no mast, no rope, no sail, no hat brim, no bird), for a text tag.',
     'action': 'Exactly four figures, all looking straight at the camera. Blackbeard points one finger at the viewer with '
               'a big friendly grin, eyebrows up. One crewman leans in with a hand cupped to his ear, one scratches his '
               'head thinking, one grins with his arms crossed.',
     'props': 'deck planks, the rail, the mast with a furled sail at the far left edge, a barrel, a coil of rope. No '
              'birds. Flag furled tight. No smoke, no glow.',
     'scale': 'figures about half the frame height, heads below the top quarter.'},
    {'id': 'm8g_swim_legend', 'minute': 'minute 9 (b70: the legend says the body swam around the ship; slow pan left to right; text upper left)',
     'goal': 'the tall tale, no body shown: three navy sailors lean over the rail of the small navy sloop (' + BOAT + '), '
             'eyes wide and jaws dropped, staring down at a ring of ripples circling the hull in the water below.',
     'cast': [('navy', 3)],
     'palette': OVERCAST,
     'camera': 'CLOSE HIGH view from a little above and behind the three sailors, looking down past them at the water '
               'beside the hull. Only a short stretch of the rail and deck is in frame, cut by the RIGHT and bottom-right '
               'edges; the three sailors lean over it in the RIGHT half. NO mast, NO sail, NO rigging, NO bowsprit, NO '
               'shore anywhere in the frame. The whole LEFT half of the frame is slate-grey water with the ripple rings; '
               'the upper LEFT quarter is plain water with nothing in it (no rope, no sail, no head, no hat, no arm), for a text tag.',
     'action': 'Exactly three figures. All three lean over the rail pointing down, eyes huge, one with his hat lifting '
               'off in surprise, one clutching the sleeve of the next man. In the water a neat ring of small ripples and a '
               'thin wake curve circle the hull. Nothing in the water: no body, no head, no hands, no fish, no blood.',
     'props': 'the rail, deck planks, a coil of rope, the slate-grey sea with ripple rings and a thin curving wake. No '
              'birds. Flag furled tight. No smoke, no glow.',
     'scale': 'figures about one third of the frame height.'},
]
