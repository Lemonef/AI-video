"""Sound for the rough climax cut (voice/climax.json). Real recordings only. Moves into mix.py when the climax is approved.
usage: python -X utf8 climax.py ../voice/climax <picture.mp4 or -> <out.mp4>

Direction: fear = no music. Panic = the comedy song at its loudest, stopped dead by the soldiers. After that only sea and fire."""
import pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parents[4]
sys.path.insert(0, str(ROOT/'tools/ink'))
from talk_mix import Mix, big, load  # noqa: E402

take, picture, out = sys.argv[1:4]
Y = pathlib.Path(__file__).resolve().parent/'yt'
y = lambda name: load(Y/f'{name}.mp3')
m = Mix(take); start, end, cue = m.start, m.end, m.cue
tail = lambda line, following, share: end(line)+(start(following)-end(line))*share   # same shares as shots/m.tsx, change together

MUSIC, PANIC = -18, -11   # nobody speaks in the panic tail, so the song may be the loudest thing there
halt = start('i09')-.55
m.music(y('dead-forest'), 0, cue('i08', 'nobody')-.1, MUSIC-2, fin=.6, fout=.1)
m.fx('panic song', y('bushwick-tarantella'), cue('m03', 'Now'), PANIC, halt-cue('m03', 'Now'), skip=40, fout=.04)

sea, fire = y('waves-crashing-on-rock-beach'), y('daytime-forest-bonfire')
m.fx('sea at night', sea, 0, -25, m.sec, skip=60, fin=.3, fout=.6)
m.fx('fire', fire, 0, -23, end('i11')+1.2, fin=.3, fout=.3)

yell, coins, creak = big(y('crowd-yelling-series')), y('coins-shuffling'), y('wood-creak-on-old-ship-series')
splash, chain = y('water-splashes-series'), y('chain-jingle')
m.fx('boat lands', splash, end('i08')-.1, -11, .9, skip=1.85, fout=.3)
m.fx('crew screams', yell, end('m03'), -10, halt-end('m03'), fout=.04)
m.fx('chest will not move', creak, tail('m03', 'i09', .15), -9, 1.2, fout=.2)
m.fx('coins fall', coins, tail('m03', 'i09', .29), -6, 1.2, skip=1.15, fout=.2)
m.fx('rowing', splash, tail('m03', 'i09', .42), -8, 1.2, skip=1.85, fout=.2)
m.fx('soldiers come', y('wild-battle-crowd-approach'), tail('m03', 'i09', .78), -10, halt-tail('m03', 'i09', .78), skip=12, fin=.2, fout=.04)
m.fx('everybody drops', y('broken-plates'), cue('m04', 'sit')+.12, -12, .5, skip=5.45, fout=.2)
m.fx('ropes', chain, end('m04')+.1, -11, 1.4, fout=.3)
m.fx('last rope', chain, tail('m04', 'm05', .52), -9, .7, fout=.2)
m.fx('chair creaks', creak, tail('m04', 'm05', .9), -12, .6, fout=.2)

for t, name in m.log: print(f'{t:7.2f}  {name}')
m.finish(None if picture == '-' else picture, out)
