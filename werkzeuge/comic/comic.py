# Comic-Behandlung: Tusche (schwarz) + Rasterpunkte (schwarz) + Druckfarben-Raster (Maske, Farbe per CSS)
import numpy as np
from PIL import Image, ImageFilter
S=2
src=Image.open(__import__('sys').argv[1] if len(__import__('sys').argv)>1 else '../../public/img/team/team-b.png').convert('L')
W,H=src.size[0]*S,src.size[1]*S
g=np.asarray(src.resize((W,H),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.2)),dtype=np.float32)/255
loc=np.asarray(Image.fromarray((g*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(9)),dtype=np.float32)/255
# Tusche: Konturen (lokal dunkler) + sehr dunkle Flächen
lines=(g<loc-0.085)&(g<0.6)
solid=g<0.16
ink=lines|solid
# Rasterpunkte auf 45° gedrehtem Gitter
P=9.0
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
u=(xx+yy)/np.sqrt(2); v=(xx-yy)/np.sqrt(2)
du=(u%P)-P/2; dv=(v%P)-P/2
d=np.sqrt(du*du+dv*dv)
# schwarze Punkte im Schatten (0.16–0.5)
dark=np.clip((0.47-g)/0.33,0,1)
r_dark=np.sqrt(dark)*P*0.46
dots_k=(d<r_dark)&(g>=0.16)
# Druckfarbe im Mittelton (0.45–0.86), Punkte versetzt
du2=((u+P/2)%P)-P/2; dv2=((v+P/2)%P)-P/2
d2=np.sqrt(du2*du2+dv2*dv2)
mid=np.clip(1-np.abs(g-0.62)/0.2,0,1)
r_acc=np.sqrt(mid)*P*0.5
acc=(d2<r_acc)&~ink&~dots_k
K=ink|dots_k
# kleine Inseln entfernen
ka=Image.fromarray((K*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3))
K=np.asarray(ka)>127
k=np.zeros((H,W,4),np.uint8); k[...,3]=(K*255).astype(np.uint8); k[...,:3]=17
Image.fromarray(k,'RGBA').save('ink-full.png',optimize=True)
a=np.zeros((H,W,4),np.uint8); a[...,3]=(acc*255).astype(np.uint8)
Image.fromarray(a,'RGBA').save('ton-full.png',optimize=True)
# Vorschau mit Gelb
prev=np.full((H,W,3),(246,243,236),np.uint8)
prev[acc]=(255,230,0); prev[K]=(17,17,17)
Image.fromarray(prev).save('preview.png')
Image.fromarray(prev).resize((W//2,H//2),Image.LANCZOS).save('preview-small.png')
print(W,H,K.mean(),acc.mean())
