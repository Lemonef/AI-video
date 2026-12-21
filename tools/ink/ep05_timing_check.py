"""Compare actual TSX landing constants with the episode's independent word alignment."""
import json
import math
import re
from pathlib import Path
from ep05_camera_check import ROOT, minutes

voice = json.loads((ROOT/'voice.json').read_text())
words = json.loads(Path('videos/pastly-life/05-alexander-ink/assets/vo/words.json').read_text())
source = (ROOT/'interrupts.tsx').read_text(encoding='utf-8-sig')
rows = sum(minutes(), [])


def t(seconds):
    return math.floor(30*seconds+.5)


# Word triggers, including NO on told, the entire footnote on Some and the
# simultaneous self/control alignment. The final "it" belongs to Unchecked.
spec = [
    ('Treasure',3,'treasure'), ('Heat',9,'dying of heat'), ('Chart',10,'heat'),
    ('Far',11,'far apart'), ('Same',12,'same'), ('Balance',17,'asks his army give he'),
    ('Sandals',19,'walked all way india'), ('Overflow',20,'anyone alexander'),
    ('Clock',24,''), ('Quiz',32,'nobody'), ('Unchecked',43,'nobody can check it'),
    ('Receipt',47,'ate'), ('Freeze',65,''), ('Footnote',70,'some'),
    ('Rewind',70,'back standing'), ('Watching',81,'told'), ('Aside',81,'my read'),
    ('Verdict',82,'endurance self skill'), ('Halter',83,'mules'), ('Cost',84,'cost drink'),
]
# Nonverbal actions and unspoken text use local deadlines.
other = dict(Aside=['note'], Chart=['peak'], Far=['stop'], Sandals=['more','last'], Overflow=['bank'],
             Clock=['tick'], Quiz=['question'], Receipt=['line','dots'],
             Freeze=['first','second','shrug','rest','decide'], Verdict=['push'])
for number, (name,b,spoken) in enumerate(spec,1):
    i, = [i for i,r in enumerate(rows) if r[1]==name]
    start, cut = [t(r[0]) for r in rows[i:i+2]]
    body = re.search(rf'^  {name}: {{([^}}]+)}}',source,re.M)[1]
    cues = {k:start+int(v) for k,v in re.findall(r'(\w+):\s*(\d+)',body)}
    assert set(cues)==set(spoken.split()+other.get(name,[])), name
    assert start <= min(cues.values()) <= max(cues.values()) < cut, name
    beat = f'b{b}'
    aligned = {word:t(voice[beat]['start'])+t(offset) for word,offset,_ in words[beat]}
    for word in spoken.split():
        assert cues[word]==aligned[word], (name,word,cues[word],aligned[word])
    if number==7:
        assert cues['way']<cues['more']<cues['last']<cues['india']
    if number==8:
        assert aligned['elephants'] < cues['bank']==start < cues['anyone']
    if number==9:
        assert cues['tick']==start+30
    if number in (10,12):
        assert cues['question' if number==10 else 'line']<=start+12
    if number==13:
        assert list(cues.values())==sorted(cues.values())
        assert cues['decide']<=t(391.9)<cut<aligned['left']
    if number==16:
        assert cues['told']<aligned['no']<cut
    if number==18:
        assert cues['self']==aligned['control'] and cues['push']==cut-1
    print(number,name,'PASS',*cues.values(),'<',cut)
