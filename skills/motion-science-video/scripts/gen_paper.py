import sys,numpy as np
from PIL import Image,ImageDraw,ImageFilter
W,H=2120,1280;rng=np.random.default_rng(7)
def noise(sc):
    n=rng.random((H//sc+2,W//sc+2)).astype(np.float32)
    return np.asarray(Image.fromarray((n*255).astype(np.uint8)).resize((W,H),Image.BICUBIC),np.float32)/255-.5
lum=245+6*noise(160)+4*noise(40)+3*rng.normal(0,1,(H,W))
img=np.stack([lum,lum-3,lum-11],-1)
fib=Image.new('L',(W,H),0);d=ImageDraw.Draw(fib)
for _ in range(2600):
    x,y=rng.random()*W,rng.random()*H;a=rng.random()*np.pi;l=8+rng.random()*40
    pts=[(x,y)]
    for k in range(4):
        a+=rng.normal(0,.35);x+=np.cos(a)*l/4;y+=np.sin(a)*l/4;pts.append((x,y))
    d.line(pts,fill=int(40+rng.random()*80),width=1)
fib=np.asarray(fib.filter(ImageFilter.GaussianBlur(.6)),np.float32)/255
img=img-fib[...,None]*np.array([10,11,13])+(np.roll(fib,1,0)*4)[...,None]
Image.fromarray(np.clip(img,0,255).astype(np.uint8)).save(sys.argv[1] if len(sys.argv)>1 else 'paper.jpg',quality=90)
