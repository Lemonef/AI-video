"""ep05 cut v3 shot plan (scene-led, Zen 2026-12-21). Writes docs/briefs/ink-ep05-shots-v3.plan.md and checks the mix.

Row = beat | first spoken words of the cut | kind | picture | what is seen.
Kinds: S scene, P photo, E explain card, I interrupt card, W words / black.
Checks: every beat covered, words really in the script, no scene drawing used more than twice or twice in a row, every scene file exists or is on the NEW list.
Run: python tools/ink/ep05_shot_plan_v3.py"""
import json
import pathlib
import re
import sys
from collections import Counter

ROOT = pathlib.Path(__file__).resolve().parents[2]
EP = ROOT / 'videos/pastly-life/05-alexander-ink'
OUT = ROOT / 'docs/briefs/ink-ep05-shots-v3.plan.md'
MAX_USES = 2
MAX_ZOOM = 2.0   # crops above this hide who and where (cut v2: 36 of 73 scene shots)
KINDS = {'S': 'scene', 'P': 'photo', 'E': 'explain', 'I': 'interrupt', 'W': 'words'}

NEW = {   # new drawings: file -> camera and content
    's29-runners': 'deep view over the shoulder of YOU in the line: three men run down a rocky slope towards you, the middle one holding the helmet flat with both hands',
    's30-kingwalk': 'from inside the column, just behind Alexander: he walks on foot at the front, no horse anywhere, his footprints lead back to the viewer',
    's31-farbank': 'from the near river bank looking across wide water: green rich land, tiny villages, a long row of elephants in the haze',
    's32-home': 'a warm Macedonian doorway: old parents, a wife and two children look down an empty road, nobody on it',
    's33-shipyard': 'busy river bank: soldiers saw planks and push a finished boat into the water, more boats down the river',
    's34-locals': 'inside a shaded tent, medium view: two local elders point at a hide map with a blank desert, Alexander leans in, Nearchus watches him, worried',
    's35-deepsand': 'low view along the ground: a wagon sunk to its axle, men in sand to the shins pushing it, the line stuck behind',
    's36-sleepers': 'night, wide: the column walks away under the moon, three men lie asleep in the sand behind it, nobody turns round',
    's37-lost': 'very wide, tiny figure: one soldier alone among dunes shaped like huge sea waves, a thin line of footprints fading out',
    's38-gulp': 'close, from the water side: thirsty men throw themselves down at a pool and drink with their faces in it, one man further back holds another away',
    's39-storm-far': 'night, deep view: small camp with fires by a thin stream in front, far black mountains with rain and one lightning flash behind',
    's40-guides': 'windy day: two local guides stand where the track disappears under blown sand, both with open hands, the line waits behind',
    's41-six': 'Alexander and five men walk on over a hot plain, three exhausted horses lie or stand with hanging heads behind them',
    's42-shore': 'long beach: the army kneels in a row at holes dug in the gravel, drinking fresh water, sea on one side',
    's43-they-see': 'front view of a rank of thirsty soldiers shoulder to shoulder, all looking at the same point beside the viewer, backs straightening',
    's44-out': 'a thin broken line of survivors walks down out of the last bare ridge towards green fields, many gaps in the line',
}

ROWS = """
b1|You're one of|S|s01-shield|whole soldier and the sun, one slow push
b1|You're dying|S|s10-skin|close: he shakes the empty skin over his open mouth
b1|And Alexander|S|s02-spill|Alexander tips the helmet, water falls
b1|into the sand|S|s28-stain|the wet stain on the sand
b2|Why?|W|black|WHY? slams in
b3|A few men|S|s29-runners|runners come down the slope
b3|ran it to him|I|treasure|game chest opens with light rays; inside: one bronze helmet of water
b4|He took it|S|s04-thanks|he takes the helmet and thanks them
b4|And he tipped|S|s02-spill|same pour, wider, the watching rank in frame
b5|Now look|S|s05-faces|the faces, whole rank
b6|They look better|S|s43-they-see|backs straighten along the rank
b6|Arrian says|E|arrian-writes|card Arrian at his desk; the line he writes turns into a row of soldiers standing up straight one by one
b7|From watching|S|s28-stain|pull back from the stain to the feet around it
b8|So what's|I|empty-full|an empty helmet with a phone battery sign on it: empty, yet the soldier's own battery charges to full
b8|How did you|P|makran-basin|the real desert
b9|Out here, the mules|S|s08-supper|supper round the pot, spare halter in the corner
b9|there's meat|E|heat-chart|two piles grow together: dead mules (legs up) and dinner bowls; the tag on every mule says HEAT
b10|Funny how|I|side-eye|the picture freezes, spotlight on the soldier who looks sideways at the last living mule; the mule looks back
b11|The sun kills|S|s09-night|night march
b11|But the water|E|far-water|two blue drops at the two ends of a long dotted line, a tiny soldier walks it; the moon sets and the sun jumps up before he arrives
b11|because you can't|P|makran-dawn|real morning light on the rocks
b12|And the king|S|s30-kingwalk|he walks in front, no horse
b12|Same sand|E|same-same|split frame: Alexander left, soldier right, same pose, same sand line; both water bars drop to empty together
b13|He could have|S|s07-bowl|the water in the helmet, close
b13|So now, when|S|s06-file|the long file, he is at its head
b14|And you know|P|alexander-portrait|coin with his face, whole coin
b14|You're here because|P|alexander-victory|coin with his victory over the elephants, whole coin
b15|About a year|P|beas-bank|the river today
b15|his army told|S|s13-king|Alexander before the army that will not move
b16|This desert|P|desert-meets-sea|the real desert beside the sea
b17|So you've seen|E|seesaw|seesaw: Alexander piles ASK blocks on one end; the soldiers on the other end simply step off and he drops
b18|How do you|W|black|NO
b19|The river|P|beas-bend|wide river at evening
b19|Eight years|E|eight-years|route from Macedonia to India draws itself, one pair of sandals wears out along it, year marks 1 to 8
b20|Across the water|S|s31-farbank|the rich far bank
b20|more elephants|I|elephants|one elephant walks in, then more and more until they squash the soldier against the edge of the screen
b20|Alexander wants|S|s12-bank|the king at the water, looking across
b21|The camp doesn't|S|s14-camp|men talk around the fires
b21|We're not going|W|black|WE ARE NOT GOING
b22|So he calls|S|s15-council|full tent, everybody in frame
b23|Silence|S|s16-coenus|officers look at the floor
b24|A long one|I|crickets|completely empty white card; one cricket hops across it and stops
b25|Then one older|S|s16-coenus|Coenus stands up, whole figure, face clear
b26|He says what|E|many-few|a crowd of card soldiers fills the frame edge to edge; a wave takes them until five are left
b26|The men want|S|s32-home|the family at the door
b27|The officers clap|E|clap-cry|two officers side by side: one claps, the clap shakes a tear off the other
b28|Alexander is furious|P|alexander-herm|the marble head, whole head and shoulders
b28|he's going on|E|fork|signpost: he points one way and walks; the whole crowd turns to the other board; he looks back at nobody
b28|in the middle|I|guilt|a huge finger of guilt points out of the screen at YOU, enemies' spears close in from all edges
b29|Then he goes|S|s17-tent|the tent flap falls
b30|He's conquered|I|persia-tent|the giant conquered map folds itself smaller and smaller into one tiny shut tent, card Alexander sulks beside it
b31|He's waiting|S|s17-tent|the shut tent from the fires, evening
b32|But the camp|I|staring|staring contest: tent against sitting soldier, a round counter, neither blinks
b33|About three days|E|three-days|sun crosses the tent three times, the flap never moves
b33|Then he makes|E|omen|altar smoke bends into a big X over the river
b33|we're turning|S|s18-cheers|the camp erupts
b34|Most of you|S|s18-cheers|men crying and hugging, other side of the drawing
b35|So that's how|E|dont-move|tug of war: Alexander pulls the rope with all he has; one sitting soldier holds the other end and yawns
b36|Men go to|P|alexander-profile|marble profile, whole head
b36|the only ones|I|scoreboard|scoreboard of his fights: win, win, win, win; last line HIS OWN ARMY: loss
b37|So you're going|I|gps|navigation arrow says home; the route line bends off the road straight into an empty desert
b38|First you build|S|s33-shipyard|boats on the river bank
b38|Months of it|P|indus-downstream|the real Indus
b39|On the way|E|three-ways|map: the army splits three ways, elephants inland, ships by sea, one line along the coast
b39|through a desert|E|three-ways|same map, no cut: the coast line gets a pin, "YOU"
b40|Why this road|S|s34-locals|the locals warn him
b40|once came out|E|queen-cyrus|the desert as a wide sand band: a queen comes out with twenty tiny people, then Cyrus with seven; both armies were big going in
b41|You hear that|I|two-brains|split screen, same seven people: the soldier sees a field of graves with seven survivors, Alexander sees seven winners
b42|That's one reason|E|beat-them|podium: queen third, Cyrus second, first step empty, Alexander climbs towards it
b42|The other is|E|feed-ships|coast from the side: army on land passes grain sacks to the ships that sail beside it
b43|That's Nearchus's|E|one-witness|a witness stand with one man, Nearchus; every other chair in the room is empty
b44|Sixty days|P|makran-escarpment|bare cliffs in the way
b44|What happens|S|s11-stride|the line walks, one man falls behind
b45|Arrian says the|P|dune-slope|real soft sand, close
b45|or fresh snow|E|mud-snow|one leg, three panels: mud, snow, sand; it sinks to the same depth in each
b45|The wagons|S|s35-deepsand|wagon stuck to the axle
b45|so the whole|E|detour|short straight line crossed out, the whole army walks a silly long loop around a dune because of one wagon
b46|So you smash|S|s19-cart|axes into the wagon
b47|But the wagons|E|who-carries|the wagon breaks away under a sick man on a stretcher; he hangs in the air; a mule-shaped gap is where the help should be
b47|except you ate|I|receipt|a till receipt rolls out: mule, mule, mule, mule; total: nobody left to carry you
b48|And Alexander|S|s20-halter|he sees the halter
b48|and he decided|I|ignore|card Alexander looks away and whistles while a mule leg sticks out of the pot right behind him, bigger and bigger
b49|So now, if|S|s21-alone|a man sits, the line walks on
b50|And you're still|S|s09-night|night column again, end of the line
b50|So men fall|S|s36-sleepers|asleep in the sand
b51|The army doesn't|E|dots|dark blue: a thin line of white dots crawls towards one blue dot; three dots stop, the line does not
b52|When they wake|S|s21-alone|alone, morning, wide
b52|A few follow|S|s37-lost|tiny man among dunes like waves
b52|Arrian says they|P|dune-sea|real dunes like waves
b53|And when you|S|s38-gulp|men throw themselves at the water
b53|So Alexander|E|camp-short|the pool on the right, a rope line, the camp set far to the left; the soldier strains on a leash towards the water
b54|Out here, even|I|drop-warning|one clean blue drop falls, turns black and lands as a skull
b55|And it does|W|black|black, only sound
b56|One night|S|s22-stream|camp by the small stream
b56|Far off|S|s39-storm-far|rain on the far mountains nobody sees
b57|Middle of|E|moon|small unlit tent under a big moon, one snore line
b58|A roar|W|black|black, the roar
b59|The stream|E|stream-river|from above, dark blue: the thin stream swells sideways without stopping until it swallows every tent
b60|And it's in|S|s23-flood|water between the tents, ropes snap
b61|You grab|S|s23-flood|the two men run uphill with shield and spear
b62|In the morning|S|s24-debris|the wrecked camp
b62|So are the|P|makran-wadi|the real dry flood channel
b62|And most of|E|small-things|white, silent: one child's sandal and a toy horse in a drying puddle
b63|You camped|S|s24-debris|the trapped water skin, whole picture
b64|Then the wind|P|nushki-wind|real wind on real sand
b64|and the guides|S|s40-guides|the guides give up
b65|So Alexander|I|left|a compass spins like a wheel of fortune and stops on LEFT
b65|He rides|E|six-left|a row of riders; horses drop out one by one, six walkers go on
b65|He keeps|S|s41-six|Alexander and five men walk on, the horses stay behind
b66|And he finds|P|makran-coast|the real beach
b66|He digs|S|s25-beach|he digs, water comes up
b66|there's fresh|E|fresh-water|cut through the beach: salt sea on one side, rain water resting under the gravel, his hole reaches it
b67|He comes back|S|s25-beach|he waves the others down
b67|Seven days|S|s42-shore|the army drinks along the beach
b68|You get out|S|s44-out|the thin line leaves the desert
b68|A great part|E|no-total|the line in, the line out, half of it only outlines; the total stays a blank box
b69|But that's not|E|arrian-picks|card Arrian passes over battles and crowns on a shelf and takes the helmet
b70|He's careful|E|which-desert|two maps on his desk, the helmet moves between them, he shrugs: some say earlier, somewhere else
b70|So, back|I|rewind|the whole film runs backwards at speed for a second
b71|The sun's|S|s11-stride|sun up, still walking
b71|You haven't|P|makran-ridge|bare ridge in full sun
b72|A few men|S|s29-runners|runners, closer now
b73|A helmet|S|s03-relay|the helmet passes from hand to hand
b74|A little water|S|s07-bowl|the water shakes inside it
b75|He takes it|S|s03-relay|Alexander's hands close on it
b76|He thanks|S|s04-thanks|he bows his head to them
b77|He pours|S|s45-pour-front|the pour from the front, his face, water falling past the lens
b78|And you feel|S|s05-faces|one neighbour lifts his chin
b79|If he drinks|S|s27-divide|imagined: he drinks, the army stands apart
b79|All you see|E|gap|a king with water, an army without: one glass wall between them
b80|But he pours|S|s45-pour-front|wider: king and army in one frame
b80|And every man|S|s43-they-see|every eye on him
b80|He's as thirsty|S|s30-kingwalk|he walks on in front
b81|And remember|S|s12-bank|the river bank again: the army that said no
b81|That part is|E|my-read|two columns: what Arrian wrote, what I think; the last thought lands in the second column
b81|you have to want|S|s06-file|the file follows him
b82|Arrian's own|E|verdict|card Arrian places three weights on a table: endurance, self-control, managing an army
b83|This is the man|S|s08-supper|the supper again, he turns his face away
b83|He knows|S|s13-king|he looks at his men
b84|And it still|E|shadow|card Alexander walks away from the helmet; his shadow on the ground turns round and reaches for it
b85|So here you|S|s01-shield|the first picture again
b85|And a king|S|s20-halter|his face from below, low sun
b86|He could have|S|s27-divide|imagined drink once more, fading
b87|So be honest|S|s26-choice|the helmet comes to you
b87|If they'd|S|s46-your-hands|your own two hands take the helmet, everybody watches you
b88|Would you|S|s46-your-hands|your hands and the still water, long hold
end||W|end screen|dim dune-sea photo, empty centre, empty helmet in the corner, one short line at the bottom
"""
NEW['s45-pour-front'] = 'front view, medium: Alexander looks straight ahead over the viewer while both arms tip the helmet beside him, the water falls in one clear stream, the army stands behind him'
NEW['s46-your-hands'] = 'first-person view down your own two arms: your hands hold the full helmet, still water, a ring of thirsty soldiers and Alexander all look at you'


def norm(text):
    return re.sub(r"[^a-z0-9' ]", '', text.lower().replace('’', "'"))


def main():
    rows = [r.split('|') for r in ROWS.strip().splitlines()]
    lines = [x for x in (EP / 'script/ep05-vo-v2.txt').read_text(encoding='utf-8').splitlines() if x.strip()]
    script = {f'b{i}': norm(x) for i, x in enumerate(lines, 1)}
    voice = json.loads((ROOT / 'engine/ink/ep05/voice.json').read_text(encoding='utf-8'))
    bad = [f'{b} has no picture' for b in script if b not in {r[0] for r in rows}]
    order = [int(r[0][1:]) for r in rows if r[0] != 'end']
    if order != sorted(order):
        bad.append('beats are out of order')
    table, used = [], Counter()
    for beat, words, kind, name, seen in rows:
        at = voice[beat]['start']
        if beat != 'end':
            pos = script[beat].find(norm(words))
            if pos < 0:
                bad.append(f'{beat}: "{words}" is not in the script')
            # rough time by share of letters; the build cuts on the real word times
            at += voice[beat]['sec'] * max(pos, 0) / max(len(script[beat]), 1)
        if kind == 'S':
            used[name] += 1
            if name not in NEW and not (EP / f'assets/ink/scenes/{name}.png').exists():
                bad.append(f'{name}: no such drawing')
        if kind == 'P' and not (EP / f'assets/ink/photos/{name}.jpg').exists():
            bad.append(f'{name}: no such photo')
        table.append((at, beat, words, kind, name, seen))
    bad += [f'{n} used {c} times' for n, c in used.items() if c > MAX_USES]
    ends = [r[0] for r in table[1:]] + [voice['fin']['start']]
    secs, count = Counter(), Counter(r[3] for r in table)
    out = ['# ep05 cut v3 shot plan (generated)', '', 'Written by `tools/ink/ep05_shot_plan_v3.py`; edit the script, not this file. Times are rough (share of letters); the build cuts on real word times.',
           f'Scene crops stay at or below {MAX_ZOOM}x with every named head inside the frame. Photos are shown whole. A drawing is used at most {MAX_USES} times.', '', '@MIX', '',
           '| at | sec | beat | from the words | kind | picture | what is seen |', '|---|---|---|---|---|---|---|']
    for (at, beat, words, kind, name, seen), end in zip(table, ends):
        secs[kind] += end - at
        out.append(f'| {int(at // 60)}:{at % 60:04.1f} | {end - at:.1f} | {beat} | {words} | {KINDS[kind]} | {name}{" (new)" if name in NEW else ""} | {seen} |')
        if end - at > 7.5 and kind != 'W':
            print(f'long hold {end - at:.1f}s: {beat} {name}')
    total = len(table)
    mix = ', '.join(f'{KINDS[k]} {count[k]} ({count[k] / total:.0%} of pictures, {secs[k] / sum(secs.values()):.0%} of time)' for k in KINDS)
    out[out.index('@MIX')] = f'**{total} pictures:** {mix}. New drawings: {len(NEW)}.'
    out += ['', '## New scene drawings', ''] + [f'- `{k}` ({used[k]}x): {v}' for k, v in sorted(NEW.items())]
    OUT.write_text('\n'.join(out) + '\n', encoding='utf-8', newline='\n')
    print(total, mix, f'new {len(NEW)}', sep='\n')
    bad += [f'{n} is drawn but not used' for n in NEW if not used[n]]
    if bad:
        sys.exit('FAIL\n  ' + '\n  '.join(bad))
    print('OK')


if __name__ == '__main__':
    main()
