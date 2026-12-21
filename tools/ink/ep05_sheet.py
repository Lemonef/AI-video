"""Render sparse Ep05Full frames once and compose the three-column proof with PIL."""
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
from ep05_camera_check import minutes

rows = sum(minutes(), [])
targets = 'Treasure Heat Chart Far Same Balance Sandals Overflow Clock Quiz Unchecked Receipt Freeze Footnote Rewind Watching Aside Verdict Halter Cost'.split()
folder = Path('.build/ep05/v4-stills')
folder.mkdir(parents=True, exist_ok=True)
frames = []
for i, row in enumerate(rows):
    if row[1] in targets:
        frames.append([round(rows[j+1][0]*30)-1 for j in (i-1,i,i+1)])
assert len(frames) == 20
node = """
const {bundle}=require('@remotion/bundler');
const {openBrowser,selectComposition,renderStill}=require('@remotion/renderer');
(async()=>{
  const serveUrl=await bundle({entryPoint:require.resolve('./engine/ink/index.ts'),publicDir:require('path').resolve('.build/ep05/public')});
  const puppeteerInstance=await openBrowser('chrome');
  try {
    const opts={serveUrl,puppeteerInstance};
    const composition=await selectComposition({...opts,id:'Ep05Full'});
    const queue=JSON.parse(process.argv[1]);
    await Promise.all([1,2,3].map(async()=>{
      while(queue.length){
        const frame=queue.shift();
        await renderStill({...opts,composition,frame,scale:0.25,output:'.build/ep05/v4-stills/'+frame+'.png'});
      }
    }));
  } finally {await puppeteerInstance.close({silent:true})}
})().catch(e=>{console.error(e);process.exit(1)});
"""
subprocess.run(['node','-e',node,json.dumps(sorted(set(sum(frames, []))))],check=True)
sheet = Image.new('RGB',(1464,20*310),'#252933')
draw = ImageDraw.Draw(sheet)
font = ImageFont.truetype('arial.ttf',18)
for i, triplet in enumerate(frames):
    for col, frame in enumerate(triplet):
        x, y = 6+486*col, i*310
        label = ['Before',f'{i+1}  {targets[i]}','After'][col]
        draw.text((x+5,y+6),f'{label}    f{frame}',font=font,fill='#ffdb69' if col==1 else 'white')
        sheet.paste(Image.open(folder/f'{frame}.png'),(x,y+32))
out = Path('draft/previews/ep05_v4_cards_sheet.png')
sheet.save(out)
sheet.crop((492,0,972,6200)).save(folder/'middle.png')
print('PASS',len(frames),'triplets',out)
