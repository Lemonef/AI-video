"""YouTube-feed mockup: thumb + title + channel line, dark theme. usage: feedmock.py out.jpg "thumb|title" ..."""
import sys, textwrap
from PIL import Image, ImageDraw, ImageFont
out, items = sys.argv[1], [a.split('|', 1) for a in sys.argv[2:]]
TW, TH, G = 560, 315, 24
ft = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 22); fc = ImageFont.truetype('C:/Windows/Fonts/arial.ttf', 17)
sheet = Image.new('RGB', (len(items) * (TW + G) + G, TH + 150), (15, 15, 15)); d = ImageDraw.Draw(sheet)
for i, (p, title) in enumerate(items):
    x = G + i * (TW + G)
    sheet.paste(Image.open(p).convert('RGB').resize((TW, TH)), (x, G))
    d.ellipse((x, TH + G + 14, x + 36, TH + G + 50), fill=(200, 60, 60))
    y = TH + G + 12
    for line in textwrap.wrap(title, 40)[:2]:
        d.text((x + 48, y), line, font=ft, fill=(241, 241, 241)); y += 28
    d.text((x + 48, y + 4), 'Pastly Life · 0 views · just now', font=fc, fill=(170, 170, 170))
sheet.save(out, quality=90)
