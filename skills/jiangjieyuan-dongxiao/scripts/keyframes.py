import sys,asyncio,json
from playwright.async_api import async_playwright
d=sys.argv[1]; picks=json.loads(sys.argv[2]); out=sys.argv[3]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto('file://'+d+'/anim.html'); await pg.wait_for_function('window.READY')
        for i,ts in picks:
            await pg.evaluate(f'loadScene({i})'); await pg.wait_for_timeout(300)
            for t in ts:
                await pg.evaluate(f'seek({t})'); await pg.screenshot(path=f'{out}/k{i:02d}_{t}.jpg',type='jpeg',quality=80)
        print('\n'.join(errs[:20]))
        await b.close()
asyncio.run(main())
