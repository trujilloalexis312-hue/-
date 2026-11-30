# 预览网格：python3 preview3.py mX.html grid.jpg [时间点…]；不给时间点 = 每个镜头取 3 帧（入场后、中段、出场前）+ 每个转场中点
import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
pg_path,out=sys.argv[1],sys.argv[2];ts=[float(x) for x in sys.argv[3:]]
W,H=480,270
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+os.path.abspath(pg_path));pg.wait_for_timeout(800)
    if not ts:
        R=pg.evaluate('REPORT()')
        for s in R['scenes']:
            d=s['t1']-s['t0'];ts+=[s['t0']+min(1.0,d*.3),s['t0']+d*.6,s['t1']-.45]
            if s['i']>0 and s['trd']>0:ts.append(s['t0']-.0)
        ts=sorted(ts)
    ims=[]
    for t in ts:pg.evaluate(f'render({t},{int(t*30)})');ims.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90))).resize((W,H),Image.LANCZOS))
    b.close()
cols=4;sh=Image.new('RGB',(W*cols,H*((len(ims)+cols-1)//cols)),'white');d=ImageDraw.Draw(sh)
for i,(t,im) in enumerate(zip(ts,ims)):
    x,y=(i%cols)*W,(i//cols)*H;sh.paste(im,(x,y));d.line((x,y+H*900/1080,x+W,y+H*900/1080),fill=(255,0,0),width=1);d.text((x+6,y+4),f'{t:.2f}s',fill=(255,60,60))
sh.save(out,quality=88);print(out,len(ts),'frames')
