"""Minutes 2-4 (b10-b34, ~65-240 s) scenes for ep03 script v2.1. Beat text: script/ep03-script.md beats 3-6.
Rules carried from minute 1: text-tag quarter empty, exact counts, gaze stated, no text anywhere, no weapons drawn,
no gore (guards calm, no rope close-ups), every named light flat and dim, gold flat matte mustard."""
NOTES = ('ep03 minutes 2-4 (script v2.1 locked 12-03; Zen "continue" 12-04 past minute 1). Same house style and '
         'rules as scenes_min1 (glow/text magnets removed up front after the 12-03 free review).')

DIM_VAULT = ('Dim warehouse vault interior: slate grey concrete and steel blue-grey shelving, flat grey light from a '
             'doorway, no lamps lit; gold bars dull matte mustard.')
SCENES = [
    # ---- minute 2 ----
    {'id': 'm2a_guards_floor', 'minute': 'minute 2 (b11: "the guards get tied up ... We\'re not showing that part")',
     'goal': 'three security guards sitting calmly on the floor against a wall with their hands behind their backs, '
             'two robbers in balaclavas standing over them with empty hands, one pointing at a steel vault door. Calm, '
             'not violent: no ropes shown close, no injuries, no weapons.',
     'cast': [('guard', 3), ('boss', 1), ('crew', 1)],
     'palette': DIM_VAULT,
     'camera': 'eye-level 3/4 wide view down a vault corridor, the three seated guards along the left wall, the two '
               'robbers standing centre-right, the vault door at the right edge. The lower RIGHT quarter is plain '
               'concrete floor with nothing on it. FOREGROUND = a steel shelf corner cut by the left frame edge.',
     'action': 'The guards look worried and look UP at the robbers. The boss (MASK DOWN) points at the vault door. The '
               'crewman (charcoal jacket, MASK DOWN) stands with arms folded.',
     'props': 'a heavy steel vault door with a dial, steel shelves with plain unprinted boxes, a wall clock with a blank '
              'face, a fire bucket.',
     'scale': 'seated guards about a third of the frame height; standing robbers about half.'},
    {'id': 'm2b_forgot_code', 'minute': 'minute 2 (b12-b13: one guard cannot remember his half of the code)',
     'goal': 'a terrified guard standing at a big round vault dial with one hand on the dial and the other on his head, '
             'his mind blank, while two robbers and YOU stare at him waiting.',
     'cast': [('guard', 1), ('boss', 1), ('you', 1), ('crew', 1)],
     'palette': DIM_VAULT,
     'camera': 'eye-level medium view, the guard at the dial in the centre-left facing the vault (profile), the three '
               'robbers in a tight overlapping group on the right, all looking LEFT at him. The lower LEFT quarter is '
               'plain floor with nothing on it.',
     'action': 'The guard\'s eyes are huge and empty, mouth a wobbly line, sweat drops flying. The boss leans in '
               'impatiently, arms folded. YOU (MASK DOWN) bite a gloved fingertip. The crewman taps his wristwatch.',
     'props': 'a huge round steel vault door with a big numbered-looking dial drawn with plain tick marks only (no '
              'numbers), steel frame, plain steel walls.',
     'scale': 'figures about three fifths of the frame height.'},
    {'id': 'm2c_you_sweat', 'minute': 'minute 2 (b14-b15: "You\'re standing there sweating into your woolly hat.")',
     'goal': 'a MEDIUM CLOSE-UP of YOU in the vault corridor, balaclava pulled half up so the face shows, sweating '
             'buckets into the woolly hat, a forced calm smile.',
     'cast': [('you', 1)],
     'palette': DIM_VAULT,
     'camera': 'MEDIUM CLOSE-UP from the chest up, YOU in the centre-right, eyes sliding LEFT. The lower LEFT quarter '
               'is the plain grey corridor wall with nothing on it.',
     'action': 'Five sweat drops fly off the hat, one drips off the chin, a wobbly forced smile, gloved hand tugging '
               'the collar.',
     'props': 'grey corridor wall, a steel shelf edge behind.',
     'scale': 'head and shoulders fill about two thirds of the frame height.'},
    {'id': 'm2d_three_safes', 'minute': 'minute 2 (b16: "Eventually you\'re through ... You open it up.")',
     'goal': 'inside the vault: three big grey steel safes in a row against the back wall; YOU kneeling at the middle '
             'safe, pulling its heavy door open, the boss leaning over your shoulder.',
     'cast': [('you', 1), ('boss', 1)],
     'palette': DIM_VAULT,
     'camera': 'eye-level 3/4 view, the three safes across the back, YOU and the boss at the middle safe centre-right, '
               'both looking INTO the safe (gaze right). The lower LEFT quarter is plain floor with nothing on it.',
     'action': 'YOU pull the safe door with both hands, leaning back. The boss rubs his gloved hands together, grinning. '
               'The inside of the safe is dark (contents hidden).',
     'props': 'three plain grey steel safes with handles and plain dials (no numbers, no logos), plain steel walls.',
     'scale': 'safes about chest height on a standing man.'},
    {'id': 'm2e_gold_reveal', 'minute': 'minute 2 (b17-b18: "It\'s not cash. It\'s gold.")',
     'goal': 'the reveal: YOU and the boss standing frozen in front of shelves stacked with open plain cardboard boxes '
             'full of gold bars, jaws dropped.',
     'cast': [('you', 1), ('boss', 1)],
     'palette': DIM_VAULT,
     'camera': 'low 3/4 view from behind the shelves corner, the two robbers in the centre-left facing RIGHT toward '
               'the shelves, the shelves of boxes filling the right half. The lower LEFT quarter is plain floor.',
     'action': 'YOU with the balaclava pushed up, mouth wide open, both hands on cheeks. The boss with his moustache '
               'drooping in shock, one hand dropping an empty canvas holdall.',
     'props': 'tall steel shelves, dozens of plain open cardboard boxes each packed with plain gold bars (no stamps), a '
              'pallet of more boxes, an empty canvas holdall falling.',
     'scale': 'figures about half the frame height; shelves twice their height.'},
    # ---- minute 3 ----
    {'id': 'm3a_hk_pallet', 'minute': 'minute 3 (b18-b19: "due to fly to Hong Kong the next day ... one-star review")',
     'goal': 'a wooden shipping pallet stacked with plain cardboard boxes of gold, wrapped in plastic film, a plain '
             'blank luggage-style shipping tag hanging off it, sitting alone by a loading bay door. No people.',
     'cast': [],
     'palette': DIM_VAULT,
     'camera': 'eye-level 3/4 view, the pallet in the centre-right, the closed roller shutter behind. The lower LEFT '
               'quarter is plain floor with nothing on it.',
     'action': 'The plastic film is cut open on one side and a few gold bars poke out.',
     'props': 'a wooden pallet, about twenty plain cardboard boxes in a stack, clear plastic wrap, a plain blank tag '
              '(no writing), a closed roller shutter, a pallet truck.',
     'scale': 'the pallet stack reaches a man\'s chest.'},
    {'id': 'm3b_extras_table', 'minute': 'minute 3 (b20: diamonds, platinum, traveller\'s cheques)',
     'goal': 'a steel table in the vault with a small open black case of diamonds, a few dull silver platinum bars and '
             'a fat bundle of plain paper cheques; YOU leaning in from the left with wide eyes, one gloved finger '
             'reaching toward the diamonds.',
     'cast': [('you', 1)],
     'palette': DIM_VAULT + ' Diamonds are small pale blue-white flat shapes with simple ink outlines, NO sparkle, NO '
                'glint, NO stars.',
     'camera': 'MEDIUM view across the table, YOU on the left looking RIGHT down at the items, the items in the '
               'centre-right. The lower RIGHT quarter is the plain table front and floor with nothing on it.',
     'action': 'YOU\'s eyes huge, eyebrows up, a tiny greedy grin.',
     'props': 'a plain steel table, an open small black case with rows of small diamonds, three dull silver bars, a '
              'thick rubber-banded stack of blank pale green paper slips (no printing), a plain grey wall.',
     'scale': 'table top at the robber\'s waist.'},
    {'id': 'm3c_box_chain', 'minute': 'minute 3 (b23-b24: "Your heist just turned into a house move ... box after box")',
     'goal': 'four robbers in a human chain passing heavy cardboard boxes of gold from the vault shelves to the open '
             'back of a van in the loading bay, all straining; the three guards sit calmly on the floor in the '
             'background.',
     'cast': [('you', 1), ('boss', 1), ('crew', 2), ('guard', 3)],
     'palette': DIM_VAULT,
     'camera': 'wide eye-level side view, the chain running left (shelves) to right (van), the guards small in the '
               'far background on the left. The lower LEFT quarter is plain floor with nothing on it.',
     'action': 'Each robber hands a box to the next, knees bent, cheeks puffed. YOU (MASK DOWN, sweat drop) in the '
               'middle of the chain wobbling. Guards seated, hands behind backs, calm, watching.',
     'props': 'steel shelves of plain boxes, the open back of a plain navy van with boxes piling up inside, a raised '
              'roller shutter.',
     'scale': 'robbers about half the frame height.'},
    # ---- minute 4 ----
    {'id': 'm4a_merry_xmas', 'minute': 'minute 4 (b25-b26: one of your crew says "Merry Christmas.")',
     'goal': 'in the loading-bay doorway a cheerful robber turns back and gives a little wave to the seated guards on '
             'the floor, while YOU, already half outside, look back at him in disbelief.',
     'cast': [('crew', 1), ('you', 1), ('guard', 2)],
     'palette': 'Grey dawn light from the open doorway, dim warehouse inside; slate greys and navy.',
     'camera': 'eye-level 3/4 view from inside the warehouse, the doorway centre-right with grey dawn outside, the '
               'robber in the doorway, YOU just outside, the guards seated in the left foreground-middle. The lower '
               'RIGHT quarter is plain floor with nothing on it.',
     'action': 'The crewman (dark red jacket, MASK DOWN) waves cheerily with a cocky tilt, eyes smiling. YOU (MASK '
               'DOWN) stare back at him, one gloved hand raised in a "what?" shrug. The two guards look up, baffled.',
     'props': 'a doorway, the open roller shutter, a plain navy van outside with its doors closed, wet-free concrete.',
     'scale': 'figures about half the frame height.'},
    {'id': 'm4b_van_away', 'minute': 'minute 4 (b27: "The van pulls out. Nobody\'s chasing you.")',
     'goal': 'the plain navy van, sitting low on its springs from the weight, driving out of the trading estate gate '
             'onto an empty road at grey dawn. Nobody else around.',
     'cast': [],
     'palette': 'Cold grey-blue dawn sky, slate grey road, the warehouses behind; flat overcast light, headlights OFF.',
     'camera': 'wide eye-level 3/4 view from the roadside, the van in the centre-right heading away to the right. The '
               'lower LEFT quarter is plain road and kerb with nothing on it.',
     'action': 'The van\'s rear bumper almost touches the road, small speed lines behind it (drawn ink lines, not '
               'blur).',
     'props': 'an open chain-link gate, a raised barrier arm, warehouses, one far plane tail, an empty road with plain '
              'white lines.',
     'scale': 'the van about a quarter of the frame width.'},
    {'id': 'm4c_you_sick', 'minute': 'minute 4 (b28: "We did it ... Why do I feel sick?")',
     'goal': 'inside the moving van: YOU squeezed in the back between stacked boxes of gold, balaclava rolled up, '
             'pale and queasy, cheeks puffed.',
     'cast': [('you', 1)],
     'palette': 'Dim van interior, charcoal and dark blue-grey ribbed metal; a thin flat pale-grey stripe of light from '
                'the back-door gap (no glow).',
     'camera': 'MEDIUM view, YOU centre-left wedged between boxes, the boxes filling the right. The lower RIGHT '
               'quarter is plain van floor.',
     'action': 'YOU hug one box, face slightly green-tinted, one hand over the mouth, eyes swirly-worried, sweat drop.',
     'props': 'stacks of plain cardboard boxes with gold bars poking out of a few, ribbed metal van walls, a coil of '
              'rope.',
     'scale': 'YOU seated about half the frame height.'},
    {'id': 'm4d_corner_shop', 'minute': 'minute 4 (b29-b30: "Do you take gold?" "Sir, this is a ..." shop joke)',
     'goal': 'a 1983 corner shop counter: YOU (balaclava rolled up) holding out one gold bar to a deadpan cashier who '
             'just stares at it; a sandwich and a can of drink on the counter.',
     'cast': [('you', 1), ('cashier', 1)],
     'palette': 'Flat even shop light from plain ceiling panels (no glow); cream walls, muted shelf colours.',
     'camera': 'eye-level side view across the counter, YOU on the left facing RIGHT, the cashier on the right facing '
               'LEFT. The lower LEFT quarter is the plain counter front and floor with nothing on it.',
     'action': 'YOU smile hopefully, gold bar held out flat on a palm. The cashier has a flat unimpressed face, eyelids '
               'half down, one eyebrow up, arms folded.',
     'props': 'a wooden counter, an old mechanical cash register with plain keys (no numbers), a sandwich in a plain '
              'triangle pack, a plain unbranded drink can, shelves with plain unlabelled tins and packets (NO brand '
              'names, NO logos, NO signs).',
     'scale': 'counter at waist height.'},
    {'id': 'm4e_furnace', 'minute': 'minute 4 (b32: "So the gold has to change shape. Melted down ...")',
     'goal': 'a smelter in a cramped workshop pouring melted gold from a small crucible held in long tongs into a '
             'plain rectangular mould, gold bars stacked on the bench waiting.',
     'cast': [('smelter', 1)],
     'palette': 'Dim workshop: dark grey brick and worn brown wood. The melted gold is a flat mustard-orange colour '
                'with a simple ink outline, NO glow, NO light rays, NO sparks, NO steam; the furnace mouth is a flat '
                'dark orange shape.',
     'camera': 'eye-level 3/4 view, the smelter in the centre-right, the small brick furnace on the left. The lower '
               'LEFT quarter is the plain floor in front of the furnace.',
     'action': 'The smelter leans over carefully, goggles down, pouring a thin stream into the mould.',
     'props': 'a small brick furnace, long tongs, a small crucible, a plain iron mould, a wooden bench with stacked '
              'gold bars and a box of plain copper-coloured coins, hanging tools.',
     'scale': 'the smelter about three fifths of the frame height.'},
]
