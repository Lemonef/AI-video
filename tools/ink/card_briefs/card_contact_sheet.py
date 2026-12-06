import json, subprocess, sys, pathlib
from PIL import Image, ImageDraw
root = pathlib.Path('D:/AI-video'); out = pathlib.Path(sys.argv[1]); out.mkdir(exist_ok=True)
shots = json.load(open(root/'engine/ink/parts/shots_ep03full/full.json'))['shots']
cards = [(i, s) for i, s in enumerate(shots) if s.get('fmt')]
FPS, W, H, COLS, PER = 30, 384, 216, 6, 36
tiles = []
for i, s in cards:
    f = out/f'c{i:03d}.png'
    t = max(s['f0'], s['f1'] - 8) / FPS
    if not f.exists():
        subprocess.run(['ffmpeg','-v','error','-y','-ss',f'{t:.3f}','-i',str(root/'draft/previews/ep03_v3_1080p.mp4'),'-frames:v','1','-s',f'{W}x{H}',str(f)], check=True)
    im = Image.open(f).convert('RGB'); d = ImageDraw.Draw(im)
    d.rectangle([0,0,150,18], fill='black'); d.text((3,3), f"{i} {s['fmt']}", fill='yellow'); tiles.append(im)
for n in range(0, len(tiles), PER):
    chunk = tiles[n:n+PER]; rows = -(-len(chunk)//COLS)
    sheet = Image.new('RGB', (COLS*W, rows*H), 'gray')
    for k, im in enumerate(chunk): sheet.paste(im, ((k % COLS)*W, (k//COLS)*H))
    p = root/f'draft/previews/cards_sheet_{n//PER+1}.jpg'; sheet.save(p, quality=85); print(p)
