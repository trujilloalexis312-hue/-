import sys,asyncio,subprocess,os,json
from playwright.async_api import async_playwright
d=sys.argv[1]; out=sys.argv[2]; worker=int(sys.argv[3]); nw=int(sys.argv[4])
FPS=30
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        await pg.goto('file://'+d+'/anim.html'); await pg.wait_for_function('window.READY')
        scenes=await pg.evaluate('window.SCENES')
        order=sorted(range(len(scenes)),key=lambda i:-scenes[i]['dur'])
        mine=[i for k,i in enumerate(order) if k%nw==worker]
        if len(sys.argv)>5: mine=[int(x) for x in sys.argv[5].split(",")]
        for i in mine:
            name=scenes[i]['name']; final=f"{out}/{name}.mp4"; tmp=f"{out}/{name}.part.mp4"
            if os.path.exists(final): continue
            dur=await pg.evaluate(f'loadScene({i})'); await pg.wait_for_timeout(400)
            n=round(dur*FPS)
            ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',
                '-c:v','libx264','-preset','veryfast','-crf','17','-pix_fmt','yuv420p','-r',str(FPS),tmp],stdin=subprocess.PIPE)
            for f in range(n):
                await pg.evaluate(f'seek({f/FPS})')
                ff.stdin.write(await pg.screenshot(type='jpeg',quality=92))
            ff.stdin.close(); rc=ff.wait()
            if rc==0: os.rename(tmp,final); print('done',name,n,flush=True)
            else: print('FAIL',name,flush=True)
        await b.close()
asyncio.run(main())
