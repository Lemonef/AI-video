"""ep06 cue sheet: which music and which real recording plays on which word. Real recordings only (skills/sound).
usage: python -X utf8 mix.py <take, e.g. ../voice/v1> <picture.mp4 or -> <out.mp4>

Direction: pirate comedy bounces, every joke lands in silence, fear = the music simply stops.
The last line has no music at all. Times come from words, so a new voice take needs no change here."""
import pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT/'tools/ink'))
from talk_mix import SR, Mix, big, db, load  # noqa: E402
import numpy as np  # noqa: E402

take, picture, out = sys.argv[1:4]
Y = pathlib.Path(__file__).resolve().parent/'yt'
E4 = ROOT/'videos/pastly-life/04-pompeii-ink/assets/sfx/music'
E5 = ROOT/'videos/pastly-life/05-alexander-ink/assets/sfx'
y = lambda name: load(Y/f'{name}.mp3')
m = Mix(take); start, end, cue = m.start, m.end, m.cue

# ---------- music: (clip, from, to, level against the voice, extras)
MUSIC = -18
CHASE_SKIP = 23.7   # the battle song breaks loose at 0:28; this puts that moment on the landing of the first ship
comic, sneaky, ukulele = y('bushwick-tarantella'), y('sneaky-spelunking'), y('emerald-seas')
flashback, goodbye, hero = y('drunken-sailor'), y('sailor-s-song'), y('the-trapezist')
night, dark = y('dead-forest'), load(E5/'music/tension.ogg')
piano = load(E4/'sad-piano.mp3')

m.music(comic, 0, cue('a01', 'kill')-.05, MUSIC, fout=.05)                                  # stops dead on "kill you"
m.music(comic, start('a02'), end('a05'), MUSIC, skip=cue('a01', 'kill'), fout=.1)
m.music(comic, start('b01'), cue('b02', 'laughs')-.3, MUSIC, skip=start('b01'), fout=.05)   # his laugh is alone
m.music(comic, start('b09'), end('b10')+.3, MUSIC, skip=40, fin=.2, fout=.6)
m.music(sneaky, start('c01'), cue('c04', 'doctor')-.2, MUSIC, fout=.5)
m.music(ukulele, start('d01'), end('d05')-.1, MUSIC, fout=.05)                              # stops on the chair
m.music(ukulele, start('d08'), end('d10')+.4, MUSIC, skip=start('d08')-start('d01'), fout=.5)
m.music(dark, start('e09')+3, end('e11')-.1, MUSIC-3, fin=2, fout=.1)
m.music(flashback, start('f01')+4, cue('f03', 'whole')-.1, MUSIC-1, fin=1, fout=.4)         # held breath before "No."
m.music(dark, start('f05'), cue('f05', 'door')-.1, MUSIC-2, fin=.8, fout=.1)
m.music(flashback, start('f09'), end('f11')+.4, MUSIC-1, skip=45, fin=.6, fout=.8)
m.music(goodbye, start('g01'), end('g06')-2, MUSIC, fout=1.5)
m.music(hero, start('h01'), end('h04')-.6, MUSIC+1, fin=.5, fout=.1)
m.music(night, start('i05'), cue('i08', 'nobody')-.1, MUSIC-2, fin=1.5, fout=.1)            # then only the sea
m.music(sneaky, start('j02')-.2, end('j05')-.5, MUSIC-1, skip=50, fout=.1)
m.music(piano, start('j06'), end('j07')+.5, MUSIC-2, fin=1, fout=1)
m.music(comic, start('k01'), end('k03'), MUSIC-1, skip=80, fin=.4, fout=.8)
m.music(dark, start('k04')+3, cue('k07', 'knives')+.6, MUSIC-2, fin=2, fout=.3)

# ---------- places: quiet beds under the scenes
sea, crickets, fire = y('waves-crashing-on-rock-beach'), y('afternoon-crickets-long'), y('daytime-forest-bonfire')
SEA = -24
for a, b in (('a01', 'c03'), ('d01', 'd10'), ('e01', 'e11'), ('g01', 'g08')):
    m.fx('sea', sea, start(a)-.1, SEA, end(b)-start(a)+.4, fin=.4, fout=.5)
for a, b in (('c04', 'c07'), ('i01', 'm02')):
    m.fx('sea at night', sea, start(a)-.1, SEA-1, end(b)-start(a)+.5, skip=60, fin=.5, fout=.4)
    m.fx('fire', fire, start(a), SEA+1, end(b)-start(a)+.3, fin=.6, fout=.4)
m.fx('crickets', crickets, start('f05'), SEA, cue('f05', 'door')-start('f05'), fin=.6, fout=.05)
m.fx('forum birds', y('june-songbirds'), start('k04')+4, SEA, end('k06')-start('k04')-4, fin=1, fout=.8)

END_SCREEN = 170/30     # seconds after the last word; same number as the end screen in shots/k.tsx, change together
TAIL = 13.0             # silent tail in voice/cast.json, change together
m.fx('end screen: only the sea', sea, end('k09')+2.2, SEA+4, TAIL-2.2, skip=60, fin=END_SCREEN-2.2, fout=1.5)

# ---------- one lead sound per moment
crowd, laugh, knee = big(y('crowd-talking')), y('male-laugh'), y('man-laugh-and-knee-slap')
yell, coins, creak = big(y('crowd-yelling-series')), y('coins-shuffling'), y('wood-creak-on-old-ship-series')
slam, splash, chain = y('door-slams-fast-four-times'), y('water-splashes-series'), y('chain-jingle')
m.fx('crew cheers', yell, .05, -15, cue('a01', 'in')-.1, fout=.05)
m.fx('crew laughs', knee, cue('a04', 'laugh')+.15, -9, 2.2, skip=2.05, fout=.4)
m.fx('crew laughs', big(laugh), cue('a04', 'laugh')+.2, -12, 1.6, skip=1.3, fout=.4)
m.fx('ship creaks', creak, start('a06')+.2, -17, end('a06')-start('a06'), fout=.3)
m.fx('silver', coins, cue('b02', 'silver')-.1, -12, 1.4, skip=1.15, fout=.4)
m.fx('rope drops', y('broken-plates'), cue('b07', 'fifty')+.35, -15, .7, skip=5.45, fout=.3)
m.fx('silver rain', coins, cue('b09', 'ransom')-.4, -10, 2.2, skip=3.0, fout=.6)
m.fx('knives', y('knife-sharpen'), cue('c04', 'sharpen')-.05, -12, fout=.2)
m.fx('party', crowd, cue('c04', 'drink')-.6, -15, cue('c04', 'doctor')-cue('c04', 'drink'), skip=10, fin=.6, fout=.5)
m.fx('splash', splash, cue('d05', 'games'), -15, 1.2, skip=1.85, fout=.4)
m.fx('crew laughs at last', knee, start('e08')+.5, -8, end('e08')-start('e08')+.4, skip=4.2, fout=.4)
m.fx('crew laughs at last', big(laugh), start('e08')+.8, -11, 2, skip=1.3, fout=.4)
m.fx('door opens', y('creaking-wooden-door'), end('f05')-.12, -10, .75, skip=3.3, fout=.3)
m.fx('bribe', coins, end('f07')-.7, -12, 1, skip=1.15, fout=.3)
m.fx('ship bell', y('ship-bell'), cue('g01', 'ship')-.1, -13, 2.6, fout=1)
m.fx('chests', coins, cue('g01', 'money'), -11, 1.8, skip=4.1, fout=.5)
m.fx('oars', y('light-splashing-of-water'), start('g06'), -17, 4, fin=.4, fout=1)
m.fx('ships move', creak, cue('h04', 'turns')-.1, -17, end('h04')-cue('h04', 'turns')+.6, fout=.4)
m.fx('war crowd', y('wild-battle-crowd-approach'), cue('h03', 'ships')-.2, -14, 2.2, skip=12, fin=.3, fout=.6)

# ---------- the chase: one song from the ships to the cheer, then nothing but the sea. Shares = shares in shots/m.tsx, change together
tail = lambda line, following, share: end(line)+(start(following)-end(line))*share
CHASE, DUCK = -11, -10          # in the silent tails the song leads; under a voice it drops by DUCK
run0, run1 = end('i08')+.3, tail('m05', 'm06', .12)
drums = y('the-battle-of-1066')[int(CHASE_SKIP*SR):][:int((run1-run0)*SR)].copy()
env = np.ones(len(drums), np.float32)*db(-4)
at = np.arange(len(drums))/SR+run0
env[at >= tail('m01', 'm02', .45)] = 1.          # full power from the landing on
for line in ('m01', 'm02', 'm03', 'm04', 'm05'): env[(at > start(line)-.12) & (at < end(line)+.08)] = db(DUCK)
k = int(.08*SR); env = np.convolve(env, np.ones(k)/k, 'same')
m.fx('chase song', drums*env[:, None], run0, CHASE, fin=1.2, fout=.04)
m.fx('sea by the ship', sea, start('m03'), SEA, start('j01')-start('m03')-.6, skip=60, fin=.5, fout=1)
m.fx('ship hits the beach', slam, tail('m01', 'm02', .55), -6, .5, skip=.45, fout=.2)
m.fx('ship hits the beach', splash, tail('m01', 'm02', .53), -9, 1.2, skip=1.85, fout=.4)
m.fx('soldiers', y('wild-battle-crowd-approach'), tail('m01', 'm02', .7), -13, tail('m03', 'm04', .4)-tail('m01', 'm02', .7), skip=8, fin=.3, fout=.5)
m.fx('crew screams', yell, tail('m02', 'm03', .33), -13, tail('m02', 'm03', .95)-tail('m02', 'm03', .33), fout=.3)
m.fx('chair is thrown', creak, tail('m03', 'm04', .47), -12, .5, fout=.1)
m.fx('chair lands', y('broken-plates'), tail('m03', 'm04', .65), -13, .4, skip=5.45, fout=.2)
m.fx('sawing', y('knife-sharpen'), end('m04')-.1, -11, tail('m04', 'm05', .3)-end('m04'), fout=.05)
m.fx('rope snaps', slam, tail('m04', 'm05', .3), -9, .25, skip=.45, fout=.1)
m.fx('ship gets away', splash, tail('m04', 'm05', .4), -13, 2.2, skip=1.85, fin=.1, fout=.8)
m.fx('crew cheers', yell, start('m05')-.1, -14, tail('m05', 'm06', .1)-start('m05'), skip=3, fout=.06)
m.fx('chair creaks', creak, tail('m05', 'm06', .72), -13, .9, fout=.3)
m.fx('chains', chain, cue('j01', 'all')-.3, -12, 1.6, fout=.4)
m.fx('silver on the desk', coins, end('j02')-.4, -13, 1, skip=1.15, fout=.3)
m.fx('prison door', slam, end('j06')+.05, -8, 1.1, skip=.45, fout=.5)
m.fx('senate door', y('wood-door-creak-open'), cue('k07', 'door')-.2, -10, fout=.3)
m.fx('last door', slam, end('k09')+.55, -5, 1.6, skip=.45, fout=.9)                          # black, then the end screen

for t, name in m.log: print(f'{t:7.2f}  {name}')
m.finish(None if picture == '-' else picture, out)
