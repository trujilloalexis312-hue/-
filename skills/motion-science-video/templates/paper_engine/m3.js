// 动效段 3：第二步实验室验证 → 第三步真猫打分 → 闭环 → 回到原生鲜肉粮 → 结语（承接 P12，全片结尾）
DUR=80.5;
const TT=150,CY=580,WW=1160; // 有阶段条时标题下移
// ---------- 阶段进度条（全局层） ----------
{const el=document.createElement('div');el.className='a';el.id='stage';el.innerHTML=`<div style="display:flex;align-items:center;gap:0">${[['01','电脑推演'],['02','实验室验证'],['03','真猫打分']].map((s,i)=>`${i?`<div class="ln" style="width:120px;height:4px;border-radius:2px;background:#E2DACA;position:relative;overflow:hidden"><div class="lnf" style="position:absolute;inset:0;background:${BLUE};transform-origin:0 50%;transform:scaleX(0)"></div></div>`:''}<div class="nd" style="display:flex;align-items:center;gap:12px;padding:8px 22px 8px 8px;border-radius:30px;background:#FBFAF6;box-shadow:0 2px 3px rgba(80,65,40,.08),0 8px 18px rgba(80,65,40,.10)"><b style="width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 22px BC;color:#fff;background:#CFC6B4">${s[0]}</b><span style="font-size:24px;font-weight:800;color:#9A9384">${s[1]}</span></div>`).join('')}</div>`;document.body.appendChild(el);
 GLOBAL.push(t=>{const e=env(t,.6,.6,53.4,.5);put(el,960,62,{o:e.o,b:e.b});const act=t<17.05?1:2;
  el.querySelectorAll('.nd').forEach((n,i)=>{const on=i<=act;const cur=i===act;n.querySelector('b').style.background=i<act?MINT:(cur?BLUE:'#CFC6B4');n.querySelector('b').textContent=i<act?'✓':['01','02','03'][i];n.querySelector('span').style.color=cur?INK:(on?GRAY:'#B5AD9E');n.style.transform=`scale(${cur?1.08:1})`});
  const f=el.querySelectorAll('.lnf');f[0].style.transform='scaleX(1)';f[1].style.transform=`scaleX(${E(P(t,16.6,17.4))})`;});}
const stepHTML=(n,txt,sub)=>`<div class="a stp" style="display:flex;flex-direction:column;gap:16px"><div class="mono">STEP ${n}</div><div class="num" style="font-size:200px;color:${BLUE}">${n}</div><div class="big" style="font-size:66px;line-height:1.15">${txt}</div>${sub?`<div style="font-size:30px;font-weight:700;color:#6E685C">${sub}</div>`:''}</div>`;
// A. P12 尾帧 → 卡片
imgScene({src:'a/ends/P12_last.png',iw:1280,ih:720,t0:0,t1:1.3,inT:'none',outT:'push',w:WW,cy:CY,fromFull:{at:0,d:.9},life:.5});
// B. 02 实验室验证 + V42；插入前面的仿生实验
imgScene({k:'V42',t0:1.3,t1:4.58,inT:'push',outT:'push',pair:{at:1.5,d:1.2,dir:'c'},reg:[60,40,1672,900],w:1040,cx:1330,cy:600,
 extra:stepHTML('02','在实验室里<span class="hl">验证</span>')+`<div class="card ins"><img src="a/ends/P08_last.png"></div>`+chipHTML('也就是前面说的体外仿生消化实验','=',CORAL,'ic'),
 after(t,S){const e=env(t,1.4,.6);put(S.q('.stp'),150,560-14*(1-e.k),{ax:0,o:e.o*(1-E(P(t,2.0,2.4))),b:e.b});
  const i=env(t,2.1,.6);card(S.q('.ins'),430,560+30*(1-i.k),560,315,[0,0,1280,720],{iw:1280,ih:720,o:i.o,b:i.b,life:.3});
  const c=env(t,2.5,.5);put(S.q('.ic'),430,780,{o:c.o,b:c.b,s:.86})}});
// C. V44 胃段/小肠段
imgScene({k:'V44',t0:4.58,t1:7.58,inT:'push',outT:'wipe',pair:{at:4.8,d:1.1,dir:'c'},reg:[60,80,1672,900],w:WW,cy:CY,ttlY:TT,anchor:1,
 title:'胃里<span class="hc">分解得怎么样</span>，进小肠还能<span class="hl">分解多少</span>',chips:[['胃段','1',CORAL,628,780,5.6,1],['小肠段','2',YEL,1048,780,6.4,1]]});
imgScene({k:'V45',t0:7.58,t1:9.95,inT:'wipe',outT:'up',pair:{at:7.9,d:1.2,dir:'r'},reg:[0,80,1672,900],w:WW,cy:CY,ttlY:TT,title:'按每一段的结果，<span class="hl">筛选、调整配方</span>'});
imgScene({k:'V46',t0:9.95,t1:12.47,inT:'up',outT:'push',pair:{at:10.2,d:1.3,dir:'r'},reg:[0,40,1672,900],w:WW,cy:CY,ttlY:TT,title:'还能单独测<span class="hl">某一种原料</span>好不好消化'});
imgScene({k:'V48',t0:12.47,t1:17.05,inT:'push',outT:'sink',pair:{at:13.2,d:1.3,dir:'c'},reg:[0,60,1672,900],w:WW,cy:CY,ttlY:TT,
 title:'不用让真猫<span class="hc">长期只吃一种肉</span>',chips:[['体外单独测','✓',MINT,700,840,13.4],['真猫长期单一喂养','✕',CORAL,1240,840,14.9]]});
// G. 03 真猫打分 + V49
imgScene({k:'V49',t0:17.05,t1:18.95,inT:'rise',outT:'push',pair:{at:17.2,d:1.1,dir:'l'},reg:[0,40,1672,900],w:1040,cx:1330,cy:600,
 extra:stepHTML('03','让<span class="hl">真猫</span>来打分'),after(t,S){const e=env(t,17.1,.6);put(S.q('.stp'),150,560-14*(1-e.k),{ax:0,o:e.o,b:e.b})}});
// H. V50 + 500+
imgScene({k:'V50',t0:18.95,t1:21.47,inT:'push',outT:'wipe',pair:{at:19.1,d:1.1,dir:'c'},reg:[0,40,1672,900],w:1040,cx:640,cy:600,
 extra:`<div class="a cnt" style="display:flex;flex-direction:column;gap:10px"><div class="mono">CATS &amp; DOGS IN-HOUSE</div><div style="display:flex;align-items:baseline;gap:8px"><span class="num n" style="font-size:230px;color:${BLUE}">0</span><span class="num" style="font-size:150px;color:${BLUE}">+</span></div><div style="font-size:40px;font-weight:900">只犬猫 · 麦富迪自己养</div></div>`,
 after(t,S){const e=env(t,19.3,.6);put(S.q('.cnt'),1260,560-14*(1-e.k),{ax:0,o:e.o,b:e.b});S.q('.n').textContent=Math.round(500*O(P(t,19.4,20.8)))}});
imgScene({k:'V51',t0:21.47,t1:23.21,inT:'wipe',outT:'sink',pair:{at:21.6,d:1.0,dir:'r'},reg:[0,40,1672,900],w:WW,cy:CY,ttlY:TT,title:'参与<span class="hl">长期</span>的喂养观察'});
// J. V52 四类非侵入观察 → 验证消化率
imgScene({k:'V52',t0:23.21,t1:28.74,inT:'rise',outT:'fade',pair:{at:23.4,d:1.3,dir:'r'},reg:[0,40,1672,860],w:WW,cy:CY,ttlY:TT,anchor:1,
 title:'<span class="hl">非侵入式</span>采集与观察',chips:[['体重','1',CORAL,470,700,24.4,1],['毛发','2',YEL,720,700,24.8,1],['尿液','3',MINT,970,700,25.2,1],['粪便','4',BLUE,1215,700,25.6,1]],
 extra:chipHTML('验证喂养后的消化率','→',INK,'vv'),after(t,S){const e=env(t,27.0,.5);put(S.q('.vv'),960,860,{o:e.o,b:e.b,s:lerp(.9,1.05,e.k)})}});
// K. 30 天结果
scene({t0:28.74,t1:33.47,inT:'fade',outT:'push',draw(t,S){
 card(S.q('.cat'),420,560,380,380,[300,140,820,660],{R:190,ring:12,tilt:0,o:env(t,28.8,.6).o});
 const d=O(P(t,29.0,30.6));S.q('.dn').textContent=Math.max(1,Math.round(30*d));const R=170,L=2*Math.PI*R;S.q('.arc').setAttribute('stroke-dasharray',`${L*d} ${L}`);
 put(S.q('.ring'),900,560,{o:env(t,28.9,.6).o});put(S.q('.hd'),960,TT,{o:env(t,28.9,.6).o});
 const r1=env(t,30.8,.5),r2=env(t,32.2,.5);put(S.q('.r1'),1180,480,{ax:0,o:r1.o,b:r1.b,s:lerp(.9,1,r1.k)});put(S.q('.r2'),1180,640,{ax:0,o:r2.o,b:r2.b,s:lerp(.9,1,r2.k)});
}},`<div class="a hd" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="mono">AFTER 30 DAYS</div><div class="big" style="font-size:56px">吃原生鲜肉粮 <span class="hl">30 天</span>后</div></div>
 <div class="card cat"><img src="a/fr/V50-A2.jpg"></div>
 <svg class="a ring" width="400" height="400" viewBox="0 0 400 400"><circle cx="200" cy="200" r="190" fill="#FBFAF6" style="filter:drop-shadow(0 16px 26px rgba(80,65,40,.15))"/><circle cx="200" cy="200" r="170" fill="none" stroke="#E9E2D3" stroke-width="22"/><circle class="arc" cx="200" cy="200" r="170" fill="none" stroke="${MINT}" stroke-width="22" stroke-linecap="round" stroke-dasharray="0 2000" transform="rotate(-90 200 200)"/><text x="200" y="232" text-anchor="middle" font-family="BC" font-weight="800" font-size="150" fill="${INK}"><tspan class="dn">1</tspan></text><text x="200" y="290" text-anchor="middle" font-size="34" font-weight="800" fill="#6E685C">天</text></svg>
 ${['确实长了腱子肉','便便也不臭了'].map((x,i)=>`<div class="a chip r${i+1}" style="height:96px;font-size:44px;padding-right:40px"><b style="background:${MINT};width:62px;height:62px">✓</b>${x}</div>`).join('')}`);
// L. 有营养 + 真的爱吃
scene({t0:33.47,t1:36.95,inT:'push',outT:'wipe',draw(t,S){
 put(S.q('.hd'),960,TT,{o:env(t,33.6,.6).o});
 [['.p1',600,33.8],['.p2',1320,35.2]].forEach(([c,x,at],i)=>{const e=env(t,at,.6);
  card(S.q(c+' .card'),0,0,520,330,i?[60,300,900,880]:[880,120,1500,640],{R:18,ring:0,life:.5});S.q(c+' .card').style.transform='none';put(S.q(c),x,600+30*(1-e.k),{o:e.o,b:e.b});});
 const pl=O(P(t,35.0,35.4));put(S.q('.plus'),960,600,{o:pl,s:lerp(.5,1,pl)});
}},`<div class="a hd big" style="font-size:56px">猫粮不仅要吃得有营养，也得它们<span class="hc">真的爱吃</span></div>
 ${[['01','吃得有营养','V18-A2',BLUE],['02','真的爱吃','V49-A2',CORAL]].map((p,i)=>`<div class="a p${i+1} pp" style="width:580px;padding:30px;display:flex;flex-direction:column;gap:20px"><div class="card" style="position:relative"><img src="a/fr/${p[2]}.jpg"></div><div style="display:flex;align-items:center;gap:18px"><span class="num" style="font-size:72px;color:${p[3]}">${p[0]}</span><span style="font-size:48px;font-weight:900">${p[1]}</span></div></div>`).join('')}
 <div class="a plus num" style="font-size:120px;color:#9A9384">+</div>`);
// M. 双盆测试（选择记录为示意）
scene({t0:36.95,t1:42.95,inT:'wipe',outT:'up',focus:[960,600],draw(t,S){
 put(S.q('.hd'),960,TT,{o:env(t,37.0,.6).o});
 card(S.q('.cat'),620,380,220,220,[300,140,820,660],{R:110,ring:10,o:env(t,37.2,.6).o,life:.4});
 const ba=env(t,37.6,.6),bb=env(t,37.9,.6);put(S.q('.ba'),400,760+20*(1-ba.k),{o:ba.o});put(S.q('.bb'),840,760+20*(1-bb.k),{o:bb.o});
 const pa=E(P(t,38.4,39.2)),pb=E(P(t,38.7,39.5));S.q('.pa').setAttribute('stroke-dasharray',`${pa*100} 100`);S.q('.pb').setAttribute('stroke-dasharray',`${pb*100} 100`);
 const pick=Math.floor(Math.max(0,t-40.4)/0.32);S.q('.hl1').setAttribute('opacity',t>40.4&&pick%2==0?.9:0);S.q('.hl2').setAttribute('opacity',t>40.4&&pick%2==1?.9:0);
 const tb=env(t,40.3,.6);put(S.q('.tally'),1400,560,{o:tb.o,b:tb.b});
 const na=Math.floor(C((t-40.6)/1.6)*7),nb=Math.floor(C((t-40.8)/1.6)*4);S.q('.ta').innerHTML='<i></i>'.repeat(na);S.q('.tb').innerHTML='<i></i>'.repeat(nb);
 const ad=env(t,41.6,.5);put(S.q('.ad'),1400,800,{o:ad.o,b:ad.b});
}},`<style>.ta i,.tb i{display:inline-block;width:10px;height:44px;border-radius:3px;margin-right:10px;background:${CORAL}}.tb i{background:${BLUE}}</style>
 <div class="a hd" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="mono">TWO-BOWL TEST</div><div class="big" style="font-size:56px">双盆测试：同时提供<span class="hl">两份食物</span></div></div>
 <svg class="a" width="1920" height="1080" style="pointer-events:none"><path class="pa" d="M600 480 Q480 560 420 690" pathLength="100" stroke="${CORAL}" stroke-width="5" stroke-dasharray="0 100" fill="none" stroke-linecap="round"/><path class="pb" d="M640 480 Q760 560 820 690" pathLength="100" stroke="${BLUE}" stroke-width="5" stroke-dasharray="0 100" fill="none" stroke-linecap="round"/>
  <ellipse class="hl1" cx="400" cy="770" rx="170" ry="70" fill="none" stroke="${CORAL}" stroke-width="6" opacity="0"/><ellipse class="hl2" cx="840" cy="770" rx="170" ry="70" fill="none" stroke="${BLUE}" stroke-width="6" opacity="0"/></svg>
 <div class="card cat"><img src="a/fr/V50-A2.jpg"></div>
 ${[['ba',CORAL,'A'],['bb',BLUE,'B']].map(b=>`<svg class="a ${b[0]}" width="300" height="170" viewBox="0 0 300 170"><ellipse cx="150" cy="58" rx="120" ry="30" fill="#8a5a3c"/>${[0,1,2,3,4,5,6,7,8].map(k=>`<circle cx="${80+k*17}" cy="${52+(k%3)*7}" r="11" fill="${['#9b6440','#7d4e31','#a8724a'][k%3]}"/>`).join('')}<path d="M30 58 Q40 150 150 150 Q260 150 270 58 Z" fill="${b[1]}"/><ellipse cx="150" cy="58" rx="120" ry="30" fill="none" stroke="#FBFAF6" stroke-width="8"/><text x="150" y="125" text-anchor="middle" font-family="BC" font-weight="800" font-size="46" fill="#fff">${b[2]}</text></svg>`).join('')}
 <div class="a tally pp" style="width:560px;padding:34px 40px;display:flex;flex-direction:column;gap:22px"><div class="mono">CHOICE LOG · 示意</div><div style="font-size:40px;font-weight:900">记录它们的选择</div><div style="display:flex;align-items:center;gap:20px"><b style="font:800 34px BC;color:${CORAL};width:30px">A</b><span class="ta"></span></div><div style="display:flex;align-items:center;gap:20px"><b style="font:800 34px BC;color:${BLUE};width:30px">B</b><span class="tb"></span></div></div>
 ${chipHTML('了解适口性','✓',MINT,'ad')}`);
// N. 样本送回实验室
scene({t0:42.95,t1:46.74,inT:'up',outT:'zoom',focus:[1400,600],draw(t,S){
 put(S.q('.hd'),960,TT,{o:env(t,43.0,.6).o});
 card(S.q('.c1'),440,600,600,420,[560,100,1360,700],{o:env(t,43.1,.6).o,tilt:1});card(S.q('.c2'),1400,600,760,440,[380,60,1672,880],{o:env(t,43.6,.6).o,tilt:1});
 const p=E(P(t,44.2,45.6));S.q('.pth').setAttribute('stroke-dasharray',`${p*100} 100`);
 const q=P(t,44.6,46.2);const pt=S.q('.pth').getPointAtLength(S.q('.pth').getTotalLength()*q);S.q('.dot').setAttribute('transform',`translate(${pt.x} ${pt.y})`);S.q('.dot').setAttribute('opacity',q>0&&q<1?1:0);
 put(S.q('.l1'),440,840,{o:env(t,43.4,.5).o,s:.9});put(S.q('.l2'),1400,840,{o:env(t,43.9,.5).o,s:.9});
}},`<div class="a hd" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="mono">BACK TO THE LAB</div><div class="big" style="font-size:56px">便便、毛发，<span class="hl">送回实验室</span>继续分析</div></div>
 <div class="card c1"><img src="a/fr/V52-A2.jpg"></div><div class="card c2"><img src="a/fr/V42-A2.jpg"></div>
 <svg class="a" width="1920" height="1080"><path class="pth" d="M750 600 Q880 470 1010 600" pathLength="100" stroke="${CORAL}" stroke-width="6" stroke-dasharray="0 100" fill="none" stroke-linecap="round"/><g class="dot" opacity="0"><circle r="16" fill="${CORAL}" stroke="#FBFAF6" stroke-width="5"/></g></svg>
 ${chipHTML('毛发 · 粪便样本','1',CORAL,'l1')}${chipHTML('实验室分析','2',BLUE,'l2')}`);
// O. 1.6 万坨
scene({t0:46.74,t1:49.58,inT:'zoomIn',outT:'fade',draw(t,S){
 const u=O(P(t,46.9,48.6));S.q('.n').textContent=Math.round(16000*u).toLocaleString('en-US');
 put(S.q('.box'),620,560,{o:env(t,46.8,.6).o});
 const ds=S.q('.dots').children,k=Math.floor(160*u);for(let i=0;i<160;i++)ds[i].style.opacity=i<k?1:.15;
 put(S.q('.dots'),1390,560,{o:env(t,46.9,.6).o});
}},`<div class="a box" style="display:flex;flex-direction:column;gap:12px"><div class="mono">SAMPLES ANALYZED PER YEAR</div><div class="big" style="font-size:44px;color:#6E685C">麦富迪一年要分析</div><div class="num n" style="font-size:260px;color:${CORAL}">0</div><div class="big" style="font-size:56px">坨<span class="hc">便便</span></div></div>
 <div class="a dots" style="display:grid;grid-template-columns:repeat(16,30px);gap:12px">${'<div style="width:30px;height:30px;border-radius:50%;background:#9b6440;box-shadow:0 3px 5px rgba(80,50,30,.2)"></div>'.repeat(160)}</div>`);
// P. 闭环：结果录回数据库，不断迭代
scene({t0:49.58,t1:54.0,inT:'fade',outT:'push',draw(t,S){
 put(S.q('.hd'),960,TT,{o:env(t,49.7,.6).o});
 const cx=960,cy=600,R=300;const nodes=S.el.querySelectorAll('.nd');
 [ -90,30,150].forEach((a,i)=>{const e=env(t,49.8+i*.2,.5);const r=a*Math.PI/180;put(nodes[i],cx+R*Math.cos(r),cy+R*Math.sin(r),{o:e.o,b:e.b,s:lerp(.8,1,e.k)})});
 put(S.q('.db'),cx,cy,{o:env(t,49.7,.6).o,s:1+.03*Math.sin(t*3)*(t>51?1:0)});
 const ar=E(P(t,50.0,51.2));S.q('.loop').setAttribute('stroke-dasharray',`${ar*100} 100`);
 const spin=t>51?((t-51)*0.35)%1:0;const L=S.q('.loop');const pt=L.getPointAtLength(L.getTotalLength()*spin);S.q('.run').setAttribute('transform',`translate(${pt.x} ${pt.y})`);S.q('.run').setAttribute('opacity',t>51?1:0);
 const rd=P(t,49.7,50.5);S.q('.res').setAttribute('transform',`translate(${lerp(cx,cx,rd)} ${lerp(cy+R,cy+40,E(rd))})`);S.q('.res').setAttribute('opacity',rd>0&&rd<1?1:0);
 put(S.q('.it'),1500,600,{o:env(t,51.2,.5).o});
}},`<div class="a hd" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="mono">ITERATION LOOP</div><div class="big" style="font-size:56px">结果再录回数据库，<span class="hl">重新走一遍</span></div></div>
 <svg class="a" width="1920" height="1080"><circle class="loop" cx="960" cy="600" r="300" pathLength="100" fill="none" stroke="${BLUE}" stroke-width="5" stroke-dasharray="0 100" transform="rotate(-90 960 600)"/><g class="run"><circle r="14" fill="${BLUE}" stroke="#FBFAF6" stroke-width="5"/></g><g class="res"><circle r="16" fill="${MINT}" stroke="#FBFAF6" stroke-width="5"/></g></svg>
 <div class="a db pp" style="width:300px;height:180px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:3px solid ${BLUE}"><div class="mono">DATABASE</div><div style="font-size:44px;font-weight:900;font-family:BC;letter-spacing:1px;color:${BLUE}">WarmData</div></div>
 ${[['01','电脑推演',BLUE],['02','实验室验证',CORAL],['03','真猫打分',MINT]].map(n=>`<div class="a nd chip" style="height:84px;font-size:36px"><b style="background:${n[2]};width:58px;height:58px;font-size:30px">${n[0]}</b>${n[1]}</div>`).join('')}
 ${chipHTML('不断迭代更新','↻',BLUE,'it')}`);
// Q. 流程图花字（用户要求）
scene({t0:54.0,t1:60.63,inT:'push',outT:'sink',draw(t,S){
 put(S.q('.hd'),960,TT+10,{o:env(t,54.1,.6).o});
 const N=S.el.querySelectorAll('.fn');[[360,54.4],[960,56.9],[1560,58.1]].forEach(([x,at],i)=>{const e=env(t,at,.55);put(N[i],x,560+30*(1-e.k),{o:e.o,b:e.b,s:lerp(.85,1,e.k),r:[-2,1.5,-1][i]*(1-e.k)})});
 const a1=E(P(t,56.5,57.1)),a2=E(P(t,57.7,58.3)),a3=E(P(t,58.9,59.9));
 S.q('.a1').setAttribute('stroke-dasharray',`${a1*100} 100`);S.q('.a2').setAttribute('stroke-dasharray',`${a2*100} 100`);S.q('.a3').setAttribute('stroke-dasharray',`${a3*100} 100`);
 S.q('.h1').setAttribute('opacity',a1>.95?1:0);S.q('.h2').setAttribute('opacity',a2>.95?1:0);S.q('.h3').setAttribute('opacity',a3>.95?1:0);
 put(S.q('.lp'),960,850,{o:env(t,59.5,.5).o});
}},`<div class="a hd" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="mono">FROM FEEDING TO LAB</div><div class="big" style="font-size:52px">一套<span class="hl">循环</span>的研发流程</div></div>
 <svg class="a" width="1920" height="1080"><path class="a1" d="M590 560 L730 560" pathLength="100" stroke="${INK}" stroke-width="7" stroke-dasharray="0 100" fill="none" stroke-linecap="round"/><path class="h1" d="M712 540 L734 560 L712 580" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
 <path class="a2" d="M1190 560 L1330 560" pathLength="100" stroke="${INK}" stroke-width="7" stroke-dasharray="0 100" fill="none" stroke-linecap="round"/><path class="h2" d="M1312 540 L1334 560 L1312 580" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
 <path class="a3" d="M1560 700 Q1560 800 960 800 Q360 800 360 710" pathLength="100" stroke="${BLUE}" stroke-width="5" stroke-dasharray="0 100" fill="none" stroke-linecap="round"/><path class="h3" d="M340 730 L360 706 L380 730" stroke="${BLUE}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/></svg>
 ${[['真实喂养','搜集数据',CORAL],['数据','帮助分析',BLUE],['实验','再去验证',MINT]].map(n=>`<div class="a fn" style="width:420px;height:270px;border-radius:34px;background:${n[2]};box-shadow:0 6px 0 rgba(0,0,0,.08),0 24px 40px rgba(80,65,40,.18);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;border:6px solid #FBFAF6"><div style="font-size:84px;font-weight:900;color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.10)">${n[0]}</div><div style="font-size:46px;font-weight:900;color:#fff;background:rgba(255,255,255,.22);padding:4px 22px;border-radius:14px">${n[1]}</div></div>`).join('')}
 ${chipHTML('循环迭代','↻',BLUE,'lp')}`);
// R. 回到原生鲜肉粮（3D）：原料/工艺/检验 → 包装成分
scene({t0:60.63,t1:67.74,inT:'rise',outT:'fade',draw(t,S){
 const u=E(P(t,60.4,67.9));S.q('.st').style.transform=`translateZ(${lerp(-60,60,u)}px) rotateY(${lerp(12,-8,u)}deg) rotateX(${lerp(5,1,u)}deg)`;
 const zz0=E(P(t,66.1,66.9));const hd=env(t,60.7,.6);S.q('.hd').style.opacity=hd.o*(1-zz0);S.q('.hd').style.transform=`translate(150px,${150+12*(1-hd.k)}px) translateZ(40px)`;
 const zz=E(P(t,66.1,66.9));
 S.el.querySelectorAll('.ly').forEach((l,i)=>{const e=env(t,[60.9,62.85,64.6][i],.6);l.style.opacity=e.o*(1-zz);l.style.transform=`translate(150px,${330+i*190+30*(1-e.k)}px) translateZ(${20+i*30}px)`});
 const bg=env(t,61.0,.9);const bx=lerp(1360,760,zz),bs=lerp(1,1.45,zz);
 S.q('.bag').style.opacity=bg.o;S.q('.bag').style.transformOrigin='85% 60%';S.q('.bag').style.transform=`translate(${bx}px,${lerp(250+40*(1-bg.k),184,zz)}px) translateZ(${lerp(140,0,zz)}px) rotateY(${lerp(-8,0,zz)}deg) scale(${bs})`;
 const ce=env(t,66.6,.5);S.q('.cf').style.opacity=ce.o;S.q('.cf').style.transform=`translate(560px,${780+14*(1-ce.k)}px) translateZ(60px)`;
}},`<div class="l" style="inset:0;perspective:1500px;perspective-origin:50% 48%"><div class="l st" style="inset:0;transform-style:preserve-3d">
 <div class="l hd" style="left:0;top:0;display:flex;flex-direction:column;gap:10px"><div class="mono">BACK TO THE FOOD</div><div class="big" style="font-size:64px">回到<span class="hl">原生鲜肉粮</span></div></div>
 ${[['原料','鲜肉',CORAL],['工艺','保鲜 · 微米乳化',BLUE],['检验','实验 · 真实喂养',MINT]].map(l=>`<div class="l ly pp" style="left:0;top:0;width:760px;height:150px;display:flex;align-items:center;gap:30px;padding:0 36px;border-left:16px solid ${l[2]}"><span style="font-size:34px;font-weight:800;color:${l[2]};width:90px">${l[0]}</span><span style="width:3px;height:60px;background:#E2DACA"></span><span style="font-size:48px;font-weight:900">${l[1]}</span></div>`).join('')}
 <img class="l bag" src="a/bag_new.png" style="left:0;top:0;height:560px;filter:drop-shadow(0 30px 34px rgba(120,40,30,.28))">
 <div class="l cf chip" style="left:0;top:0;height:84px;font-size:38px"><b style="background:#9A9384;width:56px;height:56px">≡</b>包装上写的是<span class="hc">成分</span></div>
</div></div>`);
// S. 研发追问的三个问题 → 汇向一颗粮 → 结语
scene({t0:67.74,t1:999,inT:'fade',outT:'none',draw(t,S){
 const hd=env(t,67.8,.6,73.4);put(S.q('.hd'),960,TT,{o:hd.o,b:hd.b});
 const conv=E(P(t,73.6,74.8));
 S.el.querySelectorAll('.qc').forEach((q,i)=>{const e=env(t,[67.95,70.15,71.6][i],.6);const x=lerp(380+i*580,960,conv),y=lerp(580,560,conv);
  card(q.querySelector('.card'),0,0,440,260,[[300,140,1300,700],[560,140,1500,760],[200,180,820,720]][i],{R:16,ring:0,life:.5});q.querySelector('.card').style.transform='none';put(q,x,y+30*(1-e.k),{o:e.o*(1-P(t,74.4,74.9)),b:e.b,s:lerp(1,.25,conv)});});
 const kb=O(P(t,74.4,75.2));put(S.q('.kib'),960,450,{o:kb,s:lerp(.3,1.3,kb)*(1+.02*Math.sin(t*2))});
 const sl=env(t,75.3,.8),sm=env(t,75.9,.6);put(S.q('.slo'),960,730-16*(1-sl.k),{o:sl.o,b:sl.b});put(S.q('.sm'),960,815,{o:sm.o});
 const ring=O(P(t,74.6,76.0));S.q('.rg').setAttribute('cy',450);S.q('.rg').setAttribute('r',lerp(120,300,ring));S.q('.rg').setAttribute('opacity',ring>0&&ring<1?(1-ring)*.8:0);
 const bg=env(t,76.2,.8);put(S.q('.bag2'),1620,600+30*(1-bg.k),{o:bg.o,b:bg.b,s:.9});
}},`<div class="a hd" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div class="mono">WHAT R&amp;D ASKS</div><div class="big" style="font-size:56px">研发要<span class="hl">追问</span>的是</div></div>
 ${[['猫爱不爱吃？','V49-A2',CORAL],['蛋白质好不好消化？','V44-A2',BLUE],['长期吃下来，身体怎么样？','V50-A2',MINT]].map((q,i)=>`<div class="a qc pp" style="width:500px;padding:30px;display:flex;flex-direction:column;gap:20px;border-top:12px solid ${q[2]}"><div class="card" style="position:relative"><img src="a/fr/${q[1]}.jpg"></div><div style="font-size:${i==2?36:42}px;font-weight:900;white-space:normal">${q[0]}</div></div>`).join('')}
 <svg class="a" width="1920" height="1080"><circle class="rg" cx="960" cy="560" r="120" fill="none" stroke="${BLUE}" stroke-width="4" opacity="0"/></svg>
 <svg class="a kib" width="240" height="240" viewBox="0 0 240 240"><defs><radialGradient id="kg" cx="38%" cy="32%"><stop offset="0" stop-color="#c58a5c"/><stop offset=".6" stop-color="#9b6440"/><stop offset="1" stop-color="#6f4429"/></radialGradient></defs><ellipse cx="120" cy="200" rx="80" ry="16" fill="rgba(80,50,30,.18)"/><path d="M120 22 C180 22 214 64 210 118 C206 170 166 196 118 194 C66 192 30 162 30 112 C30 60 64 22 120 22 Z" fill="url(#kg)"/><circle cx="92" cy="86" r="7" fill="#7d4e31"/><circle cx="140" cy="120" r="6" fill="#7d4e31"/><circle cx="110" cy="150" r="5" fill="#7d4e31"/><path d="M78 60 Q110 40 150 52" stroke="rgba(255,240,220,.5)" stroke-width="8" fill="none" stroke-linecap="round"/></svg>
 <div class="a slo big" style="font-size:96px">解码天性，<span class="hl">更懂犬猫</span></div>
 <div class="a sm mono" style="font-size:20px">DECODE THEIR NATURE · KNOW CATS &amp; DOGS BETTER</div>
 <img class="a bag2" src="a/bag_new.png" style="height:420px" data-f="drop-shadow(0 24px 30px rgba(120,40,30,.25))">`);
