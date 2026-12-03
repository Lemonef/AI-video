"""Minute 1 (0:00-1:15: hook + 6:40 arrival) scenes for ep03 script v2.1. Beat text: script/ep03-script.md beats 1-2."""
NOTES = ('Free spec review 12-03 (Qwen, Nemotron, Gemini, Cohere) folded: text magnets cut (boxes, notice board, clock, livery), glow sources cut (torch, corridor lamp, headlights, tower), m1b 5->4 figures. ep03 minute 1 (script v2.1 locked 12-03). Hook = max stakes (zen-decisions 12-03): vault door, police light, '
         'YOU in the van. Beat 2 = arrival at Unit 7 + inside man holding the door. Text-tag quarter empty, exact counts, '
         'gaze stated, no text anywhere, no weapons pointed, no gore.')
SCENES = [
    {'id': 'm0a_vault_opens', 'minute': 'minute 1 (hook threat 1: "a vault nobody was ever supposed to open")',
     'goal': 'a huge round steel vault door swinging open in a dark 1983 warehouse vault, plain gold bars stacked in the '
             'dark beyond it. No people.',
     'cast': [],
     'palette': 'Very dim interior: slate-grey and steel blue-grey concrete and steel; the only light is a thin cold grey '
                'wedge from the opening door falling across the floor; gold bars dull matte mustard.',
     'camera': 'low worm\'s-eye 3/4 view from the floor near the door hinge, the round door filling the RIGHT half as it '
               'swings toward camera, the dark vault interior through the gap centre-left. The lower LEFT quarter is plain '
               'dark concrete floor with nothing on it, for a text tag. FOREGROUND = the thick door edge with its locking '
               'bolts cut by the right frame edge; MIDDLE = the gap and the light wedge; BACK = shelves of gold bars.',
     'action': 'The heavy door is caught mid-swing, a few centimetres of light widening across the floor.',
     'props': 'a thick round steel vault door with a big spoked wheel and a row of round locking bolts, a steel door frame, '
              'grey steel shelves with neat stacks of plain gold bars (no stamps), a few plain unprinted brown cardboard boxes.',
     'scale': 'the door is about twice a man\'s height; a gold bar is the size of a small brick.'},
    {'id': 'm0b_police_lights', 'minute': 'minute 1 (hook threat 2: "London\'s toughest police squad will hunt you down")',
     'goal': 'a 1983 British police car parked at night in a narrow London street of terraced houses, its roof light a '
             'flat muted blue. No people.',
     'cast': [],
     'palette': 'Night: dark slate-blue sky, wet-free matte dark grey road, dull brick terraces; street lamps switched off; the '
                'car roof light is a flat muted blue shape with NO glow.',
     'camera': 'eye-level 3/4 front view down the street, the car in the centre-right third pointing toward camera, '
               'terraces converging to a vanishing point. The lower LEFT quarter is plain pavement and kerb with nothing '
               'on it. FOREGROUND = a lamppost cut by the left frame edge; MIDDLE = the car; BACK = the street.',
     'action': 'The car waits, engine off, headlights OFF. Every house window has its curtains drawn (no faces, no figures).',
     'props': 'a boxy 1980s saloon car, plain white body with NO stripe, NO markings, NO lettering anywhere, a small blue roof light '
              'box (flat colour, unlit look), terraced houses with front doors and dark windows, a kerb with two round metal dustbins, a '
              'lamppost with its lamp switched off.',
     'scale': 'the car roof reaches a man\'s chest; doors of the houses are about one and a half car heights.'},
    {'id': 'm0c_van_you', 'minute': 'minute 1 (hook end: "You\'ve got ten days" -> you in the van)',
     'goal': 'inside the dark back of a 1983 van: YOU sitting on a wheel arch, balaclava rolled up, scared and excited, '
             'two crewmen beside you; a thin stripe of dawn light across your face.',
     'cast': [('you', 1), ('crew', 2)],
     'palette': 'Very dim van interior, charcoal and dark blue-grey ribbed metal; one thin flat pale-grey stripe of dawn light '
                'from the slightly ajar back doors falls across YOU only (a flat colour band, no glow, no rays).',
     'camera': 'MEDIUM CLOSE eye-level view, YOU in the centre-left facing camera at a slight 3/4 angle, looking RIGHT '
               'toward the back doors; the two crewmen behind on the right, softer in shadow, looking at the doors too. '
               'The lower RIGHT quarter is plain dark van floor with nothing on it, for a text tag. FOREGROUND = a '
               'canvas holdall bag cut by the bottom-left frame edge; MIDDLE = YOU; BACK = crewmen and the doors.',
     'action': 'YOU grip your knees, eyes wide, a nervous half-smile, one sweat drop. Crewman 1 (bottle-green jacket) '
               'pulls his balaclava down. Crewman 2 (charcoal jacket) checks the door handle.',
     'props': 'ribbed metal van walls, two back doors slightly ajar, a plain unbranded canvas holdall, a coil of rope.',
     'scale': 'seated figures fill about two thirds of the frame height; the van ceiling is just above their heads.'},
    {'id': 'm1a_unit7_dawn', 'minute': 'minute 1 (b2: "6:40 in the morning ... outside Unit 7, a warehouse next to Heathrow")',
     'goal': 'grey November dawn on a 1983 trading estate next to Heathrow: a plain dark van parked outside a long '
             'corrugated-metal warehouse unit, a parked plane tail visible over the roof far behind. No people visible.',
     'cast': [],
     'palette': 'Cold grey-blue dawn sky, slate-grey concrete, blue-grey corrugated walls; soft flat overcast light, no lamps '
                'lit, no sunrise glow, no sun disc.',
     'camera': 'wide eye-level 3/4 view across the empty forecourt, the warehouse running diagonally from the left into '
               'the distance, the van parked centre-right near the side door. The lower LEFT quarter is plain concrete '
               'forecourt with nothing on it. FOREGROUND = a chain-link fence post cut by the left frame edge; MIDDLE = '
               'the van and side door; BACK = more plain units and one plane tail far away.',
     'action': 'The van sits with its engine off and windows dark (no faces visible). The side door of the warehouse is '
               'closed.',
     'props': 'a long corrugated-metal warehouse with a big roller shutter and a small side door (no signs, no numbers), '
              'a plain dark navy 1980s panel van, a chain-link fence, two concrete bollards, one parked jet tail fin '
              'far behind the roofs (plain grey, no logo, no lights). Van and warehouse: no markings, no stencils.',
     'scale': 'the roller shutter is about three van heights; the side door is a normal person-size door.'},
    {'id': 'm1b_door_held', 'minute': 'minute 1 (b2: "The door just... opens. That\'s Anthony Black ... your inside man" + the "customer service" aside)',
     'goal': 'the warehouse side door held open from the inside by the inside man (a guard), while the crew boss, YOU and '
             'one crewman in pulled-down balaclavas creep in past him (the rest of the crew are out of frame).',
     'cast': [('inside', 1), ('you', 1), ('boss', 1), ('crew', 1)],
     'palette': 'Grey dawn outside; the corridor inside is lit only by the same flat grey daylight (no lamps); slate greys, navy, muted browns.',
     'camera': 'eye-level 3/4 view from just outside, the open door in the centre, the inside man standing in the '
               'doorway on the RIGHT side holding the door wide with one arm, the crew filing in from the LEFT in a short '
               'curved line. The lower LEFT quarter is plain concrete step with nothing on it. FOREGROUND = a concrete '
               'bollard cut by the bottom-right frame edge; MIDDLE = the figures at the door; BACK = the corridor inside.',
     'action': 'The inside man holds the door wide like a polite doorman, looking nervously over his shoulder down the '
               'corridor (gaze RIGHT). The boss goes first, MASK DOWN, waving the others on. YOU are second, MASK DOWN, '
               'eyes wide, glancing at the inside man. The crewman (bottle-green jacket) follows, MASK DOWN, crouched. Figures overlap a '
               'little, never in a flat row. No weapons shown.',
     'props': 'a metal side door with a push bar, a door frame, a doormat, a concrete step, a plain empty corridor inside with '
              'bare painted walls and a coat hook with one navy jacket.',
     'scale': 'figures about three fifths of the frame height; the door is a normal person-size door.'},
    # balance pass 12-03: minute 1 had 5 plates vs ~19 cards (Zen 11-25: never spam explain cards); 3 more plates
    {'id': 'm0d_crew_six', 'minute': 'minute 1 (b2: "Six armed men.")',
     'goal': 'six robbers in balaclavas standing in a loose huddle behind the open back doors of a dark van at grey '
             'dawn, getting ready. No weapons shown.',
     'cast': [('boss', 1), ('you', 1), ('crew', 4)],
     'palette': 'Cold grey-blue dawn, slate-grey concrete, the navy van; soft flat overcast light, no lamps lit.',
     'camera': 'eye-level 3/4 view from behind the van, the six figures in an overlapping semicircle in the centre, '
               'the van\'s open back doors framing them on the right. The lower LEFT quarter is plain concrete with '
               'nothing on it. FOREGROUND = a concrete bollard cut by the left frame edge; MIDDLE = the six; BACK = the '
               'corrugated warehouse wall.',
     'action': 'The boss in the centre, one hand raised giving quiet orders. YOU at the right edge of the huddle, '
               'pulling your balaclava down, eyes wide. The four crewmen (one each in bottle green, charcoal, brown, '
               'dark red jackets) pull gloves tight, check a wristwatch, crouch to tie a shoe, glance around. MASK '
               'DOWN for all except YOU (halfway). Hands empty: no guns, no tools in hand.',
     'props': 'a plain dark navy van with both back doors open (no markings), a canvas holdall on the ground, a coil of '
              'rope, the warehouse wall behind (no signs).',
     'scale': 'figures about half the frame height; the van roof is a head above them.'},
    {'id': 'm0e_gold_haul', 'minute': 'minute 1 (b3: "Pull it off")',
     'goal': 'YOU staggering toward the open back of a van, hugging a heavy plain cardboard box with gold bars poking '
             'out of the open top, straining and grinning nervously, inside a dim warehouse loading bay.',
     'cast': [('you', 1)],
     'palette': 'Dim warehouse grey and steel blue; flat grey daylight from the open roller shutter; gold bars dull '
                'matte mustard.',
     'camera': 'low 3/4 view at knee height, YOU in the centre-left walking right toward the van\'s open back doors '
               'on the right. The lower RIGHT quarter is plain concrete floor with nothing on it. FOREGROUND = a stack '
               'of plain boxes cut by the left frame edge; MIDDLE = YOU; BACK = the van and the open shutter.',
     'action': 'YOU lean back under the weight, knees bent, cheeks puffed, one sweat drop, a nervous grin, MASK rolled '
               'up. Gaze RIGHT toward the van.',
     'props': 'plain unprinted cardboard boxes, a few plain gold bars poking out of the open box, the open back of a '
              'plain navy van with more boxes inside, a raised roller shutter.',
     'scale': 'YOU about three fifths of the frame height; the box is the size of a microwave oven.'},
    {'id': 'm1c_inside_desk', 'minute': 'minute 1 (b9: "That\'s Anthony Black. He\'s a security guard here.")',
     'goal': 'the inside man (a guard with a thin moustache) sitting at a small security desk in a warehouse corridor, '
             'looking nervously sideways at the camera, sweating.',
     'cast': [('inside', 1)],
     'palette': 'Flat grey early daylight from a high window; slate greys, navy uniform, worn brown desk; no lamps lit.',
     'camera': 'MEDIUM eye-level view, the desk and the inside man in the centre-right, his eyes turned LEFT toward the '
               'camera side. The lower LEFT quarter is plain floor and the plain side of the desk with nothing on it. '
               'FOREGROUND = the corner of a filing cabinet cut by the left frame edge; MIDDLE = the man at the desk; '
               'BACK = the corridor wall and a high window.',
     'action': 'He sits stiffly, both white-gloved hands flat on the desk, a forced polite smile, two sweat drops, eyes '
               'sliding sideways; a big plain key ring on the desk by his hand.',
     'props': 'a small wooden desk, a plain mug, a big key ring, a desk telephone, a blank clipboard (no writing), a '
              'plain wall coat hook with a navy cap, a high window.',
     'scale': 'the man seated fills about half the frame height.'},
]
