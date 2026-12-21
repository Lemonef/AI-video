import sys,pathlib,re
src=pathlib.Path('.tmp/voicefix/i38.py').read_text(encoding='utf8').split('T.gemini_backend=backend')[0]
exec(src)
V=pathlib.Path('videos/pastly-life/05-alexander-ink/assets/vo'); B=dict(b for _,a in T.parse_acts_numbered((V/'script_vo.md').read_text(encoding='utf8')) for b in a)
SAY={'Coenus':'Seenus'}   # spoken the usual English way
DIR=json.loads(pathlib.Path('.tmp/voicefix/dirE.json').read_text(encoding='utf8'))
content=[]; seen=[]
for span,style in DIR:
    a,z=map(int,span.split('-')); seen+=range(a,z+1)
    t=' '.join(B[f'b{i}'] for i in range(a,z+1))
    for k,v in SAY.items(): t=t.replace(k,v)
    content.append({'type':'text','text':t,'annotations':[{'type':'speech_metadata','style':style}]})
assert seen==list(range(1,89))
def backend(_,voice):
    def f(text):
        body={'model':'gemini-3.8-flash-tts','input':[{'type':'user_input','content':content}],'response_format':{'type':'audio'},'generation_config':{'speech_config':[{'voice':voice}]}}
        r=urllib.request.Request('https://generativelanguage.googleapis.com/v1beta/interactions',json.dumps(body).encode(),{'Content-Type':'application/json','x-goog-api-key':KEY})
        d=json.loads(urllib.request.urlopen(r,timeout=580).read()); a=find(d)
        if not a: raise RuntimeError(str(d)[:400])
        return base64.b64decode(a)
    return f
T.gemini_backend=backend
names=sys.argv[1:]
for n in names: (O/f'{n}.txt').write_bytes((O/'whole.txt').read_bytes())
with cf.ThreadPoolExecutor(2) as ex:
    for f in cf.as_completed([ex.submit(go,n) for n in names]): print(str(f.result())[:1500],flush=True)
