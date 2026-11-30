# 按画面自动配音效：读页面的 EVENTS()（转场 + 每镜主角音），合成 sfx.wav；给了配音就自动混音（人声压低音效）
# 用法：python3 sfx_auto.py mX.html out/sfx.wav [--vo vo.wav --mix out/mix.wav]
import sys,os,argparse,subprocess,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sfx_engine import *
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('page');ap.add_argument('out');ap.add_argument('--vo');ap.add_argument('--mix');ap.add_argument('--sfx_db',type=float,default=-13);a=ap.parse_args()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1920,'height':1080});pg.goto('file://'+os.path.abspath(a.page));pg.wait_for_timeout(600)
    ev=pg.evaluate('EVENTS()');dur=pg.evaluate('REPORT().dur');b.close()
M=Mix(dur);note=[0]
def nx():note[0]=(note[0]+2)%7;return note[0]      # 带音高的音按五声音阶依次上行
for e in ev:
    t=e['t'];k=e['kind'];d=e.get('d',.7);land=t+d/2;pan=.7 if e.get('dir','l')=='l' else -.7
    if k in('tr:push','tr:cover','tr:shrink'):M.add(land-.24,whoosh(.62,300,3200,.18,.38),pan=pan,pan2=-pan,send=.25)
    elif k in('tr:wipe','tr:slit','tr:blinds'):M.add(land-.16,swish(.13),pan=-.4,pan2=.4)
    elif k=='tr:iris':M.add(land-.36,reverse_swell(.38,.11),send=.4);M.add(land+.02,chime(nx(),.045),send=.5)
    elif k in('tr:zoom','tr:dolly'):M.add(land-.42,whoosh(.8,140,1500,.17,.5),send=.3);M.add(land+.02,hit(.22))
    elif k in('tr:cube','tr:flip','tr:door'):M.add(land-.36,whoosh(.72,260,2400,.16,.45),pan=pan*.6,pan2=-pan*.6);M.add(t+d-.06,clack(.1))
    elif k=='tr:colorwipe':M.add(t+d*.22-.1,swish(.14),pan=-.6,pan2=.2);M.add(t+d*.72-.1,swish(.12),pan=.2,pan2=.6)
    elif k=='tr:dissolve':M.add(t-.2,air(.9,.03,400,3000))
    elif k=='tr:cut':M.add(t,tick(.07))
    elif k=='hit':M.add(t,hit(.42));M.add(t-.3,reverse_swell(.3,.08),send=.4)
    elif k=='hitbig':M.add(t-1.2,riser(1.2,.08,110,330));M.add(t,hit(.55,True))
    elif k=='chime':M.add(t,chime(e['note'] if e.get('note') is not None else nx(),.12),send=.4)
    elif k=='pop':M.add(t,pop(e['note'] if e.get('note') is not None else nx(),.15))
    elif k=='tick':M.add(t,tick(.08))
    elif k=='blip':M.add(t,blip(nx(),.06))
    elif k=='sonar':M.add(t,sonar(.1))
    elif k=='shimmer':M.add(t,shimmer(1.0,.06))
    elif k=='riser':M.add(t-1.3,riser(1.3,.1,110,440))
    elif k=='count':[M.add(t+s,tick(.03+.03*s/1.2),pan=np.sin(s*9)*.3) for s in np.arange(0,1.2,.07)];M.add(t+1.25,chime(nx(),.1))
    elif k=='marker':M.add(t,marker(.8,.06))
y=M.render();tmp=a.out+'.raw.wav';write(tmp,y)
subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','48000',a.out],check=True);os.remove(tmp)
print('音效事件',len(ev),'→',a.out)
if a.vo and a.mix:
    fc=(f"[0:a]aresample=48000,loudnorm=I=-16:TP=-1.5:LRA=11,asplit=2[vo][key];"
        f"[1:a]volume={a.sfx_db}dB[s];[s][key]sidechaincompress=threshold=0.03:ratio=5:attack=8:release=280[sd];"
        f"[vo][sd]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95")
    subprocess.run(['ffmpeg','-v','error','-y','-i',a.vo,'-i',a.out,'-filter_complex',fc,'-ar','48000',a.mix],check=True);print('混音 →',a.mix)
