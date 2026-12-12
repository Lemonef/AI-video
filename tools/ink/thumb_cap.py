# preview-only: 3rd A/B thumb, Capone twist, eye-level, 2-word text
from PIL import Image, ImageDraw, ImageFont
exec(open('thumb_g.py').read().split('def make')[0])
def make(plate,sprites,out):
    bg=Image.open(ROOT+'ink60full/plates/'+plate).convert('RGB').resize((W,H),Image.LANCZOS)
    sh=Image.new('L',(W,H),0);sd=ImageDraw.Draw(sh)
    for y in range(int(H*0.45),H):
        for x in range(0,int(W*0.62),4): sd.line([(x,y),(x+3,y)],fill=int(170*(y-H*0.45)/(H*0.55)*max(0,1-x/(W*0.62))))
    bg.paste(Image.new('RGB',(W,H),BLACK),(0,0),sh)
    for name,mh,cx,top in sprites:
        sp=Image.open(ROOT+'ink60/cast/'+name).convert('RGBA');sp=sp.crop(sp.getbbox())
        h=int(H*mh);sp=sp.resize((int(sp.width*h/sp.height),h),Image.LANCZOS)
        bg.paste(sp,(int(W*cx-sp.width/2),int(H*top)),sp)
    d=ImageDraw.Draw(bg);y=int(H*0.54)
    for t,c,s_ in [('CONNED',WHITE,0.20),('CAPONE.',YELLOW,0.22)]:
        f,(l,tp,r,b)=fit(d,t,int(W*0.50),int(H*s_))
        d.text((PAD-l,y-tp),t,font=f,fill=c,stroke_width=f.size//12,stroke_fill=BLACK);y+=b-tp+16
    bg.save(out,quality=92);return bg
a=make('capone_office.png',[('capone_1.png',1.15,0.62,0.10),('lustig_counting_cash.png',1.25,0.86,0.06)],'newI.jpg')
b=make('capone_office.png',[('capone_warning_finger.png',1.15,0.62,0.10),('lustig_embarrassed.png',1.20,0.86,0.08)],'newJ.jpg')
s=Image.new('RGB',(640,725),(24,24,24));s.paste(a.resize((640,360)),(0,0));s.paste(b.resize((640,360)),(0,365));s.save('new_sheet5.jpg',quality=90)
print('ok')
