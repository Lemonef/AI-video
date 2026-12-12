# preview-only: tower main focus + red SOLD stamp (thumbA layout), man at eye level (bust, no giant feet)
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
ROOT='D:/AI-video/videos/pastly-life/01-eiffel-ink/assets/'
W,H,PAD=1280,720,40
FONT='C:/Windows/Fonts/ariblk.ttf'
WHITE,YELLOW,BLACK,RED=(255,255,255),(255,200,0),(0,0,0),(215,25,30)
def fit(d,t,mw,mh):
    s=mh
    while s>10:
        f=ImageFont.truetype(FONT,s);bb=d.textbbox((0,0),t,font=f,stroke_width=s//12)
        if bb[2]-bb[0]<=mw and bb[3]-bb[1]<=mh: return f,bb
        s-=2
def stamp(word,h):
    f=ImageFont.truetype(FONT,h);tmp=ImageDraw.Draw(Image.new('L',(1,1)))
    l,t,r,b=tmp.textbbox((0,0),word,font=f);bw=h//10;m=h//4
    im=Image.new('RGBA',(r-l+2*m,b-t+2*m),(0,0,0,0));d=ImageDraw.Draw(im)
    d.rectangle([bw//2,bw//2,im.width-bw//2,im.height-bw//2],outline=RED+(235,),width=bw)
    d.text((m-l,m-t),word,font=f,fill=RED+(235,))
    return im.rotate(12,expand=True,resample=Image.BICUBIC)
def make(sprite,out,man_h=1.25,man_x=0.80,crop_y=0.0):
    bg=Image.open(ROOT+'ink60full/plates/tower_low_angle_up.png').convert('RGB').resize((W,H),Image.LANCZOS)
    st=stamp('SOLD',int(H*0.17));bg.paste(st,(int(W*0.36-st.width/2),int(H*0.30-st.height/2)),st)
    sh=Image.new('L',(W,H),0);sd=ImageDraw.Draw(sh)
    for y in range(int(H*0.45),H):
        for x in range(0,int(W*0.62),4): sd.line([(x,y),(x+3,y)],fill=int(160*(y-H*0.45)/(H*0.55)*max(0,1-x/(W*0.62))))
    bg.paste(Image.new('RGB',(W,H),BLACK),(0,0),sh)
    sp=Image.open(ROOT+'ink60/cast/'+sprite).convert('RGBA');sp=sp.crop(sp.getbbox())
    h=int(H*man_h);sp=sp.resize((int(sp.width*h/sp.height),h),Image.LANCZOS)
    bg.paste(sp,(int(W*man_x-sp.width/2),int(H*0.08)),sp)   # head near top, legs run off bottom edge
    d=ImageDraw.Draw(bg);y=int(H*0.54)
    for t,c,sh_ in [('SOLD.',WHITE,0.20),('TWICE.',YELLOW,0.22)]:
        f,(l,tp,r,b)=fit(d,t,int(W*0.52),int(H*sh_))
        d.text((PAD-l,y-tp),t,font=f,fill=c,stroke_width=f.size//12,stroke_fill=BLACK);y+=b-tp+16
    bg.save(out,quality=92);return bg
g=make('lustig_counting_cash.png','newG.jpg')
h=make('lustig_point_viewer.png','newH.jpg')
s=Image.new('RGB',(640,725),(24,24,24));s.paste(g.resize((640,360)),(0,0));s.paste(h.resize((640,360)),(0,365));s.save('new_sheet4.jpg',quality=90)
print('ok')
