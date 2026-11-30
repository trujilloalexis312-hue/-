# 审美体检：转场不重复、3D ≥30%、背景轮换、底部字幕区、文字重叠、口播覆盖
# 用法：python3 lint3.py mX.html   （有 ERROR 就先改再渲染）
import sys,os,math
from playwright.sync_api import sync_playwright
FAM={'push':'move','cover':'move','shrink':'move','wipe':'mask','iris':'mask','slit':'mask','blinds':'mask','colorwipe':'pack','cube':'3d','flip':'3d','door':'3d','dolly':'3d','zoom':'soft','dissolve':'soft','cut':'cut'}
TR3D={'cube','flip','door','dolly'}
JS='''()=>{const out=[];const vis=e=>{let o=1,x=e;while(x&&x!==document.body){const cs=getComputedStyle(x);if(cs.display==='none'||cs.visibility==='hidden')return 0;o*=+cs.opacity;x=x.parentElement}return o};
 document.querySelectorAll('.sc').forEach((sc,si)=>{if(sc.style.display==='none')return;sc.querySelectorAll('.lay *').forEach(e=>{
  const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());if(!own&&e.tagName!=='text')return;const r=e.getBoundingClientRect();if(r.width<2)return;
  const o=vis(e);if(o<.15)return;if(r.right<0||r.left>1920||r.bottom<0||r.top>1080)return;out.push({s:si,t:e.textContent.trim().slice(0,16),x0:r.left,y0:r.top,x1:r.right,y1:r.bottom})})});return out}'''
errs,warns=[],[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1920,'height':1080})
    pe=[];pg.on('pageerror',lambda e:pe.append(str(e)));pg.goto('file://'+os.path.abspath(sys.argv[1]));pg.wait_for_timeout(800)
    R=pg.evaluate('REPORT()');S=R['scenes'];TL=pg.evaluate('window.TL||{}');dur=R['dur']
    hits=[]
    for s in S:
        for u in (.45,.75,.97):
            t=s['t0']+(s['t1']-s['t0'])*u-(.35 if u>.9 else 0)
            pg.evaluate(f'render({t},{int(t*30)})');hits+=[(t,h) for h in pg.evaluate(JS)]
    b.close()
if pe:errs.append('页面报错：'+pe[0][:120])
print(f"时长 {dur:.2f}s · {len(S)} 个镜头")
print(' #  t0     t1     背景         转场        机位    3D  口播')
for s in S:print(f"{s['i']+1:2d} {s['t0']:6.2f} {s['t1']:6.2f}  {s['bg']:<11} {s['tr']:<10} {s['cam']:<7} {'●' if s['is3D'] else '·'}  {s['cue']}")
# 1 转场
trs=[s['tr'] for s in S[1:]]
for i in range(1,len(trs)):
    if trs[i]==trs[i-1]:errs.append(f"镜头{i+2}：转场 {trs[i]} 和上一个相同")
    elif trs[i] in trs[max(0,i-3):i-1]:warns.append(f"镜头{i+2}：转场 {trs[i]} 在前 3 个里用过")
    elif FAM.get(trs[i])==FAM.get(trs[i-1]) and FAM.get(trs[i])!='3d':warns.append(f"镜头{i+2}：转场和上一个同一类（{FAM.get(trs[i])}）")
# 2 3D 比例（3D 镜头时长 + 非 3D 镜头上的 3D 转场时长）
d3=sum(s['t1']-s['t0'] for s in S if s['is3D'])+sum(s['trd'] for s in S if s['tr'] in TR3D and not s['is3D'])
r3=d3/max(dur,1e-6);print(f"3D 占比 {r3:.0%}")
if r3<.30:errs.append(f"3D 占比 {r3:.0%} < 30%：给更多镜头换 orbit/dolly/crane/roll 机位、3D 背景或 cube/flip/door/dolly 转场")
if r3>.6:warns.append(f"3D 占比 {r3:.0%} 偏高，可能显得花")
# 3 背景
bgs=[s['bg'] for s in S]
for i in range(2,len(bgs)):
    if bgs[i]==bgs[i-1]==bgs[i-2]:warns.append(f"镜头{i-1}–{i+1}：连续 3 个都是 {bgs[i]} 背景")
need=min(4,math.ceil(len(S)/2))
if len(set(bgs))<need:errs.append(f"只用了 {len(set(bgs))} 种背景，至少要 {need} 种")
# 4 底部字幕区 + 文字重叠
seen=set()
for t,h in hits:
    if h['y1']>902 and (h['s'],h['t']) not in seen:seen.add((h['s'],h['t']));errs.append(f"{t:.1f}s 文字「{h['t']}」压到底部字幕区（y={h['y1']:.0f}>900）")
by={}
for t,h in hits:by.setdefault(t,[]).append(h)
for t,hs in by.items():
    for i in range(len(hs)):
        for j in range(i+1,len(hs)):
            A,B=hs[i],hs[j];ix=max(0,min(A['x1'],B['x1'])-max(A['x0'],B['x0']));iy=max(0,min(A['y1'],B['y1'])-max(A['y0'],B['y0']))
            sm=min((A['x1']-A['x0'])*(A['y1']-A['y0']),(B['x1']-B['x0'])*(B['y1']-B['y0']))
            if sm>0 and ix*iy/sm>.2 and A['t'] not in B['t'] and B['t'] not in A['t']:
                k=(A['t'],B['t'])
                if k not in seen:seen.add(k);warns.append(f"{t:.1f}s 文字重叠：「{A['t']}」和「{B['t']}」")
# 5 口播
if TL:
    used={c for s in S for c in s['cue'].split(',') if c}
    miss=[k for k in TL if k not in used]
    if miss:warns.append('这些句子没有镜头：'+','.join(miss))
for s in S:
    if s['t1']-s['t0']<1.2:warns.append(f"镜头{s['i']+1} 只有 {s['t1']-s['t0']:.2f}s，太碎")
for e in errs:print('ERROR',e)
for w in warns:print('WARN ',w)
print('通过' if not errs else f'{len(errs)} 个 ERROR')
sys.exit(1 if errs else 0)
