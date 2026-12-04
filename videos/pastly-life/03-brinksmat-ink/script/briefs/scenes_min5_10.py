"""Minutes 5-10 (b35-b75, ~238-607 s) scenes for ep03 script v2.1. Beat text: script/ep03-script.md beats 7-13.
Same rules as minutes 1-4. Real people (Noye, Palmer, Fordham) are never drawn as recognisable portraits: generic
cast only; the detective's death is words only (an empty garden, no figures)."""
NOTES = ('ep03 minutes 5-10 (script v2.1 locked 12-03; Zen "continue" 12-04). Same house style and rules as '
         'scenes_min1/min2_4; per-scene setting overrides the London 1983 default where the story moves.')

NIGHT = 'Night: dark slate-blue sky, matte dark greys, any window light is a small flat dim shape with NO glow.'
DAY = 'Flat overcast daylight, muted greys, browns and dusty blues; no sun disc, no glow.'
OFFICE = 'Dim office interior: grey-green walls, worn brown wood, flat grey window light, no lamps lit.'
SCENES = [
    # ---- minute 5 ----
    {'id': 'm5a_shed_neighbours', 'minute': 'minute 5 (b35: a couple near Bath see a crucible in a garden hut)',
     'setting': 'A VILLAGE NEAR BATH, NOVEMBER 1983',
     'goal': 'night, back gardens: an old couple peer over a wooden fence at the neighbour\'s small garden shed whose '
             'little window shows a flat dim orange square. Nobody else.',
     'cast': [('neighbour_m', 1), ('neighbour_w', 1)],
     'palette': NIGHT + ' The shed window is a flat dull orange shape: NO glow, NO rays, NO light spill on the grass.',
     'camera': 'eye-level 3/4 view from behind the couple, the couple at the fence on the left, the shed in the '
               'centre-right of the next garden. The lower RIGHT quarter is plain dark lawn with nothing on it.',
     'action': 'Both peer over the fence, eyes wide. The man points at the shed. The woman holds her mug, mouth an "o".',
     'props': 'a low wooden fence, a small wooden garden shed with a tin chimney pipe (no smoke), a washing line, a '
              'garden gnome, a bare tree, two terraced back walls.',
     'scale': 'the couple about half the frame height; the shed slightly taller than a man.'},
    {'id': 'm5b_desk_shrug', 'minute': 'minute 5 (b36-b38: "that\'s just outside our area ... Nobody comes.")',
     'setting': 'A SMALL TOWN POLICE STATION, NOVEMBER 1983',
     'goal': 'a bored police constable at a front desk holding a phone receiver away from his ear and shrugging, a '
             'wall map behind him with one plain line drawn on it.',
     'cast': [('constable', 1)],
     'palette': OFFICE,
     'camera': 'eye-level medium view across the desk, the constable centre-right facing camera, looking LEFT at the '
               'phone with a "not my problem" face. The lower LEFT quarter is plain desk front and floor.',
     'action': 'He shrugs with one shoulder, eyebrows raised, a mug of tea on the desk (no steam).',
     'props': 'a wooden front desk, a beige 1980s desk phone with a curly cord, a mug, a plain pinboard, a wall map of '
              'plain shapes with one thick plain line and NO labels, a coat stand with a police helmet.',
     'scale': 'the constable seated about half the frame height.'},
    {'id': 'm5c_guards_lineup', 'minute': 'minute 5 (b40-b41: "They look at the guards, one by one.")',
     'goal': 'inside the warehouse office in daylight: four security guards standing in a row against a wall while the '
             'detective walks slowly along the line studying each face, notebook in hand.',
     'cast': [('detective', 1), ('guard', 3), ('inside', 1)],
     'palette': DAY,
     'camera': 'eye-level side view along the line, guards from left to right, the inside man second from the right; '
               'the detective in front of the line, walking RIGHT, looking at the guards. The lower LEFT quarter is '
               'plain floor.',
     'action': 'Three guards stand stiffly, neutral. The inside man (moustache) stares straight ahead, one big sweat '
               'drop. The detective narrows his eyes at him.',
     'props': 'a plain office wall, a filing cabinet, a window with grey sky, a coat hook.',
     'scale': 'figures about three fifths of the frame height.'},
    # ---- minute 6 ----
    {'id': 'm6a_interrogation', 'minute': 'minute 6 (b44-b45: "He talks. He confesses, and he names names.")',
     'goal': 'a bare interview room: the inside man sitting at a small table across from the detective, sweating, '
             'hands open, talking fast; a reel-to-reel style tape recorder on the table.',
     'cast': [('inside', 1), ('detective', 1)],
     'palette': OFFICE,
     'camera': 'eye-level side view across the table, the inside man on the left facing RIGHT, the detective on the '
               'right facing LEFT, leaning in. The lower LEFT quarter is plain floor under the table.',
     'action': 'The inside man gestures with both hands, mouth open mid-sentence, three sweat drops. The detective '
               'writes in his notebook, eyebrows up.',
     'props': 'a small table, two chairs, a plain tape recorder, a plain mug, a bare wall, a small high window.',
     'scale': 'seated figures about half the frame height.'},
    {'id': 'm6b_you_window', 'minute': 'minute 6 (b46: "Day five, you\'re checking the window.")',
     'goal': 'YOU at home in a dim 1983 living room, peeking through net curtains at the street, paranoid, holding a '
             'mug.',
     'cast': [('you', 1)],
     'palette': 'Dim living room, patterned brown carpet, orange-brown sofa; grey daylight through net curtains.',
     'camera': 'eye-level 3/4 view from inside the room, YOU at the window on the right, looking out RIGHT, back '
               'half-turned to camera. The lower LEFT quarter is plain carpet with nothing on it.',
     'action': 'YOU part the net curtain with two fingers, eyes darting, sweat drop, balaclava rolled up like a beanie.',
     'props': 'net curtains, a boxy TV with a blank screen, a sofa, a coffee table with a plain newspaper (no text).',
     'scale': 'YOU about three fifths of the frame height.'},
    {'id': 'm6c_the_knock', 'minute': 'minute 6 (b46-b47: "Day ten, there\'s a knock." arrests)',
     'goal': 'early morning outside a small terraced council house: the detective knocking on the front door, two '
             'constables standing behind him on the path.',
     'cast': [('detective', 1), ('constable', 2)],
     'palette': 'Cold grey dawn, brick terrace, flat light, street lamps off.',
     'camera': 'eye-level 3/4 view from the pavement, the door on the right, the detective knocking with a raised fist, '
               'the constables on the path behind. The lower LEFT quarter is plain pavement.',
     'action': 'Fist mid-knock (small drawn knock lines), stern face. Constables stand ready, hands behind backs.',
     'props': 'a small terraced house with a plain door (no number), a low front wall, a gate, a milk bottle on the '
              'step, a lamppost (off).',
     'scale': 'figures about three fifths of the frame height.'},
    # ---- minute 7 ----
    {'id': 'm7a_kent_dogs', 'minute': 'minute 7 (b48-b49: big house in Kent, two Rottweilers)',
     'setting': 'A COUNTRY HOUSE IN KENT, 1984',
     'goal': 'the crew boss in a sheepskin coat walking two big Rottweilers on leads across the gravel drive of a big '
             'country house, very pleased with himself.',
     'cast': [('boss', 1)],
     'palette': DAY + ' Green lawn, pale stone house.',
     'camera': 'eye-level 3/4 view, the boss and dogs centre-right walking LEFT, the house behind. The lower LEFT '
               'quarter is plain gravel drive.',
     'action': 'The boss smug, chin up. The two dogs pull happily, tongues out. Their collars have plain round tags '
               '(blank, no letters).',
     'props': 'a big pale stone house with columns, a gravel drive, trimmed hedges, a matte dark car parked.',
     'scale': 'the boss about half the frame height; dogs reach his knees.'},
    {'id': 'm7b_old_bailey', 'minute': 'minute 7 (b50: "at the Old Bailey, both get twenty-five years.")',
     'setting': 'A LONDON COURTROOM, DECEMBER 1984',
     'goal': 'an old wood-panelled courtroom: the judge high on the bench, the crew boss and a second crew member '
             'standing in the dock, stunned.',
     'cast': [('judge', 1), ('boss', 1), ('crew', 1)],
     'palette': 'Dim wood-panelled courtroom, dark brown wood, dusty green leather, flat window light.',
     'camera': 'eye-level wide view, the judge on the left high bench looking RIGHT, the dock on the right with the two '
               'men looking LEFT. The lower RIGHT quarter is plain wooden floor.',
     'action': 'The judge points a pen down, stern. The boss\'s moustache droops; the crewman (in a plain suit jacket '
               'over his crew colour, MASK OFF, no balaclava) grips the dock rail.',
     'props': 'a high judge\'s bench, a royal-style plain shield shape above (no text, no emblem detail), wooden dock '
              'with a rail, benches.',
     'scale': 'figures about two fifths of the frame height.'},
    {'id': 'm7c_empty_bag', 'minute': 'minute 7 (b51: his share vanishes while he is in a cell)',
     'goal': 'a prison cell: the crew boss sitting on the bunk holding an empty canvas holdall upside down, a single '
             'moth fluttering out of it.',
     'cast': [('boss', 1)],
     'palette': 'Grey prison cell, flat light from a small barred window.',
     'camera': 'eye-level medium view, the boss on the bunk centre-right, looking DOWN into the empty bag. The lower '
               'LEFT quarter is plain floor.',
     'action': 'He tips the bag, jaw dropped, eyebrows sad. A tiny moth flies out.',
     'props': 'a metal bunk with a grey blanket, a small barred window, a tin cup, bare walls.',
     'scale': 'the boss seated about half the frame height.'},
    {'id': 'm7d_new_name', 'minute': 'minute 7 (b52: the inside man starts his life over with a new name)',
     'goal': 'the inside man in a terrible disguise (fake glasses with a big nose, a flat cap, a raincoat) standing at '
             'a bus stop with a suitcase, glancing sideways.',
     'cast': [('inside', 1)],
     'palette': DAY,
     'camera': 'eye-level medium view, the man centre-right at the bus stop, eyes sliding LEFT. The lower LEFT quarter '
               'is plain pavement.',
     'action': 'He clutches a plain suitcase, trying to look casual, one sweat drop.',
     'props': 'a plain bus stop pole with a blank sign plate, a bench, a suitcase, a brick wall.',
     'scale': 'the man about three fifths of the frame height.'},
    # ---- minute 8 ----
    {'id': 'm8a_bristol_bank', 'minute': 'minute 8 (b54: money flows through banks around Bristol)',
     'setting': 'A BANK IN BRISTOL, 1984',
     'goal': 'a 1980s bank counter: a man in a suit heaving two bulging plain cash bags onto the counter while the '
             'teller behind the glass raises an eyebrow.',
     'cast': [('suit', 1), ('teller', 1)],
     'palette': 'Flat bank interior light (no glow), cream marble-look walls, brown wood counter.',
     'camera': 'eye-level side view, the man on the left facing RIGHT, the teller behind a glass screen on the right '
               'facing LEFT. The lower LEFT quarter is plain floor.',
     'action': 'The man grins innocently. The teller peers over his glasses, one eyebrow way up.',
     'props': 'a wooden counter with a glass screen, two bulging plain cash bags (no symbols), a pen on a chain, a wall '
              'clock with a blank face, no signs or logos.',
     'scale': 'figures about three fifths of the frame height.'},
    {'id': 'm8b_dark_garden', 'minute': 'minute 8 (b55: an undercover detective in the grounds of a house; he is killed - WORDS ONLY)',
     'setting': 'THE GROUNDS OF A COUNTRY HOUSE IN KENT, JANUARY 1985',
     'goal': 'a dark empty winter garden at night: a tall hedge, bare trees, a dark house in the distance. Nobody '
             'in the scene at all. Quiet and sombre.',
     'cast': [],
     'palette': NIGHT + ' Frost-grey grass, very muted.',
     'camera': 'eye-level wide view across the garden toward the distant house. The lower LEFT quarter is plain dark '
               'grass.',
     'action': 'Nothing moves. Still.',
     'props': 'a tall dark hedge, bare trees, a low garden wall, a distant big house with dark windows.',
     'scale': 'the house small in the distance.'},
    {'id': 'm8c_eleven_bars', 'minute': 'minute 8 (b56-b57: eleven gold bars found ... out of thousands)',
     'goal': 'a kitchen table with exactly eleven plain gold bars lined up in a neat row, the detective leaning over '
             'them with a magnifying glass, unimpressed.',
     'cast': [('detective', 1)],
     'palette': DAY + ' A 1980s kitchen, cream and brown.',
     'camera': 'eye-level medium view, the table across the frame, the detective on the right looking LEFT down at the '
               'bars. The lower LEFT quarter is plain table front.',
     'action': 'He holds a magnifying glass over the bars, one eyebrow down, mouth flat.',
     'props': 'a kitchen table, EXACTLY 11 plain gold bars in one row, a kettle, cupboards.',
     'scale': 'the detective about three fifths of the frame height.'},
    # ---- minute 9 ----
    {'id': 'm9a_vienna_fakes', 'minute': 'minute 9 (b58-b59: Vienna police, tungsten painted gold)',
     'setting': 'A POLICE OFFICE IN VIENNA, DECEMBER 1983',
     'goal': 'two Austrian police officers at a table: one has sawn a gold bar in half and both stare at its plain '
             'dull grey inside.',
     'cast': [('austrian', 2)],
     'palette': OFFICE,
     'camera': 'eye-level medium view across the table, the two officers centre, looking DOWN at the cut bar. The '
               'lower LEFT quarter is the plain table front.',
     'action': 'One holds the saw, jaw dropped. The other leans in, eyebrows up, pointing at the grey middle.',
     'props': 'a table, a hand saw, a gold bar cut in two showing a grey core, three more gold bars, a plain lamp '
              '(off).',
     'scale': 'figures about three fifths of the frame height.'},
    {'id': 'm9b_shed_raid', 'minute': 'minute 9 (b60: "In 1985, police finally raid it. They find the furnace.")',
     'setting': 'A VILLAGE NEAR BATH, JANUARY 1985',
     'goal': 'two constables bursting through the door of the garden shed and finding the cold furnace and tongs '
             'inside, nobody home.',
     'cast': [('constable', 2)],
     'palette': DAY + ' The furnace is cold: dark grey, no fire.',
     'camera': 'eye-level view from inside the shed, the door on the right with the constables in it looking LEFT at '
               'the furnace on the left. The lower RIGHT quarter is the plain shed floor.',
     'action': 'Both constables lean in, eyebrows up, mouths open.',
     'props': 'a small cold brick furnace, tongs, an empty crucible, a workbench, garden tools, cobwebs.',
     'scale': 'figures about three fifths of the frame height.'},
    {'id': 'm9c_tenerife', 'minute': 'minute 9 (b60-b61: the owner was on holiday in Tenerife)',
     'setting': 'A BEACH IN TENERIFE, JANUARY 1985',
     'goal': 'a man in sunglasses and a loud shirt lying on a sun lounger under a striped umbrella, a drink in hand, '
             'totally relaxed; sea and a volcano-shaped mountain behind.',
     'cast': [('tourist', 1)],
     'palette': 'Bright but muted holiday colours: dusty sea blue, pale sand, faded umbrella stripes; flat light, NO '
                'sun disc, NO glare.',
     'camera': 'eye-level wide view, the lounger centre-right, the sea behind. The lower LEFT quarter is plain sand.',
     'action': 'He sips through a straw, one hand behind his head, smug smile.',
     'props': 'a sun lounger, a striped umbrella, a small table with a drink, flip-flops, gentle waves, a distant '
              'mountain.',
     'scale': 'the man about a third of the frame height.'},
    {'id': 'm9d_ring_window', 'minute': 'minute 10 (b64-b65: British gold jewellery ... "Check your ring.")',
     'goal': 'a jeweller\'s shop window display seen from the street: rows of plain gold rings and chains on velvet '
             'stands, YOU standing outside looking at your own ring with suspicion.',
     'cast': [('you', 1)],
     'palette': DAY + ' Gold jewellery flat matte mustard, NO sparkle, NO glints.',
     'camera': 'eye-level 3/4 view, the window on the left, YOU on the right looking DOWN at your hand. The lower RIGHT '
               'quarter is plain pavement.',
     'action': 'YOU hold up one hand, squinting at a plain gold ring, one eyebrow up.',
     'props': 'a shop window with velvet stands, plain rings and chains, a plain shop front with NO signs or text.',
     'scale': 'YOU about three fifths of the frame height.'},
    # ---- minute 10 ----
    {'id': 'm10a_docklands', 'minute': 'minute 10 (b66: money into new buildings in London\'s Docklands)',
     'setting': 'LONDON DOCKLANDS, LATE 1980s',
     'goal': 'the Thames riverside with old dock warehouses and new office blocks going up behind them, tall cranes '
             'against a grey sky. No people.',
     'cast': [],
     'palette': DAY,
     'camera': 'wide eye-level view across the river. The lower LEFT quarter is plain river water.',
     'action': 'Cranes lift steel beams; scaffolding on half-built towers.',
     'props': 'old brick dock warehouses, three half-built office towers with scaffolding, four tall cranes, a few '
              'moored barges, NO signs, NO logos.',
     'scale': 'towers fill the top half.'},
    {'id': 'm10b_field_dig', 'minute': 'minute 10 (b66: "the rest is still buried somewhere")',
     'goal': 'a dark empty field at night with a spade stuck in a small pile of fresh earth next to a little hole, a '
             'corner of a gold bar just visible in the dirt. No people.',
     'cast': [],
     'palette': NIGHT,
     'camera': 'low eye-level view, the spade and hole in the centre-right. The lower LEFT quarter is plain dark '
               'grass.',
     'action': 'Still. No birds.',
     'props': 'a spade, a pile of earth, a small hole, the corner of a gold bar, a far hedge, a bare tree.',
     'scale': 'the spade about half the frame height.'},
    {'id': 'm10c_you_cell', 'minute': 'minute 10 (b72-b73: "Should\'ve just stayed in bed.")',
     'goal': 'YOU in a prison cell lying on the bunk staring at the ceiling, balaclava still rolled up like a beanie, '
             'deeply regretful.',
     'cast': [('you', 1)],
     'palette': 'Grey prison cell, flat light from a small barred window.',
     'camera': 'eye-level medium view, the bunk across the frame, YOU lying with eyes looking UP. The lower LEFT quarter '
               'is plain floor.',
     'action': 'YOU sigh, hands on chest, a single tear, mouth a wobbly line.',
     'props': 'a metal bunk, grey blanket, small barred window, a tin cup, bare walls.',
     'scale': 'YOU lying across about half the frame width.'},
    {'id': 'm10d_rooftop_tease', 'minute': 'minute 10 (b75: next episode tease, a rooftop lookout)',
     'setting': 'A LONDON ROOFTOP AT NIGHT, 1971',
     'goal': 'YOU crouched on a London rooftop at night behind a chimney stack holding a chunky 1970s walkie-talkie to '
             'your ear, looking down at the street.',
     'cast': [('you', 1)],
     'palette': NIGHT + ' Street lamps below are small flat dim dots, no glow.',
     'camera': 'eye-level 3/4 view across the rooftops, YOU centre-right looking DOWN-LEFT. The lower LEFT quarter is '
               'plain dark roof slates.',
     'action': 'YOU press the walkie-talkie to your ear, eyes wide, alert, balaclava rolled up.',
     'props': 'chimney stacks, roof slates, a TV aerial, distant rooftops and a church spire, a chunky walkie-talkie '
              'with a long antenna.',
     'scale': 'YOU crouched about half the frame height.'},
]
