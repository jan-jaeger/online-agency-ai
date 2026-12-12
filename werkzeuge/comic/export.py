import numpy as np, os
from PIL import Image
OUT='../../public/img/comic'; os.makedirs(OUT,exist_ok=True)
ink=Image.open('ink-full.png').getchannel('A'); ton=Image.open('ton-full.png').getchannel('A')
CROPS={'titel':((0,0,1136,928),1600),'titel-klein':((0,0,1136,928),900),'laptop':((430,560,860,840),900),'links':((420,320,700,600),700),'rechts':((690,320,990,620),700),'fenster':((900,30,1136,520),600),'tisch':((150,300,1136,928),1200),'koepfe':((440,250,920,730),320)}
for name,(box,w) in CROPS.items():
    b=tuple(v*2 for v in box)
    for layer,im in (('tusche',ink),('ton',ton)):
        c=im.crop(b); h=round(c.height*w/c.width); c=c.resize((w,h),Image.LANCZOS)
        a=np.asarray(c); a=np.where(a>110,255,0).astype(np.uint8)  # wieder hart: Druckraster
        p=Image.new('P',(w,h)); p.putpalette([17,17,17,0,0,0]); p.putdata(list((a==0).astype(np.uint8).ravel()))
        p.info['transparency']=1
        p.save(f'{OUT}/{name}-{layer}.png',optimize=True,transparency=1)
    print(name,w,h,os.path.getsize(f'{OUT}/{name}-tusche.png')//1024,'KB',os.path.getsize(f'{OUT}/{name}-ton.png')//1024,'KB')
