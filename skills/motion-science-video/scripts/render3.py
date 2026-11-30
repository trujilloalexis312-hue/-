# 整段渲染：自动读时长，按整帧切成 N 块并行渲染，concat 拼接；可选直接配上音轨
# 用法：python3 render3.py mX.html out.mp4 [--jobs 2] [--audio mix.wav] [--from 0 --to 12.5]
import sys,os,subprocess,argparse,shutil
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('page');ap.add_argument('out');ap.add_argument('--jobs',type=int,default=2);ap.add_argument('--audio')
ap.add_argument('--chunk',nargs=2,type=int);ap.add_argument('--from',dest='fr',type=float);ap.add_argument('--to',type=float);ap.add_argument('--crf',default='17');a=ap.parse_args()
html='file://'+os.path.abspath(a.page)
def open_page(p):
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto(html);pg.wait_for_timeout(800);return b,pg
if a.chunk:  # 子进程：渲染 [f0,f1) 帧
    f0,f1=a.chunk;tmp=a.out+'.part.mp4'
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf',a.crf,'-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b,pg=open_page(p)
        for f in range(f0,f1):pg.evaluate(f'render({f/30},{f})');ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        b.close()
    ff.stdin.close();ff.wait()
    if ff.returncode==0:os.replace(tmp,a.out)
    sys.exit(ff.returncode)
with sync_playwright() as p:
    b,pg=open_page(p);dur=pg.evaluate('REPORT().dur');b.close()
F0=int(round((a.fr or 0)*30));F1=int(round((a.to if a.to else dur)*30))
n=max(1,a.jobs);cuts=[F0+(F1-F0)*i//n for i in range(n+1)];work=os.path.abspath(a.out)+'.work';os.makedirs(work,exist_ok=True)
parts=[os.path.join(work,f'p{i}.mp4') for i in range(n)]
procs=[subprocess.Popen([sys.executable,__file__,a.page,parts[i],'--chunk',str(cuts[i]),str(cuts[i+1]),'--crf',a.crf]) for i in range(n)]
if any(pr.wait() for pr in procs):sys.exit('渲染失败')
lst=os.path.join(work,'list.txt');open(lst,'w').write(''.join(f"file '{x}'\n" for x in parts))
tmp=a.out+'.tmp.mp4'
if a.audio:
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-ss',f'{F0/30:.3f}','-t',f'{(F1-F0)/30:.3f}','-i',a.audio,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp],check=True)
else:subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy','-movflags','+faststart',tmp],check=True)
os.replace(tmp,a.out);shutil.rmtree(work);print(f'完成 {a.out}  {(F1-F0)/30:.2f}s')
