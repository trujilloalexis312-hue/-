// 动效段 1：「比吃什么还重要」→ 白皮书观点（承接 P05，结尾接 P06）
DUR=18.0;
const END_IN=16.75;
// A. P05 尾帧满屏 → 缩成卡片；右侧引出问题
imgScene({src:'a/ends/P05_last.png',iw:1280,ih:720,t0:0,t1:3.32,inT:'none',outT:'push',w:820,cx:560,cy:560,fromFull:{at:0,d:1.0},life:.6,
 extra:`<div class="a q1" style="display:flex;flex-direction:column;gap:22px">
  <div class="mono">SO, FOR A CAT</div>
  <div style="font-size:46px;font-weight:700;color:#9A9384">对猫来说，有一件事</div>
  <div class="big" style="font-size:96px">比<span class="hc">「吃什么」</span></div>
  <div class="big" style="font-size:96px">还重要</div></div>`,
 after(t,S){const e=env(t,.9,.7);put(S.q('.q1'),1080,560-16*(1-e.k),{ax:0,o:e.o,b:e.b});}});
// B. V13：吃进去的，到底留下了多少
imgScene({k:'V13',t0:3.32,t1:7.26,inT:'push',outT:'sink',pair:{at:4.2,d:1.6,dir:'r'},reg:[0,40,1672,900],
 title:'吃进去的东西，到底有多少被身体<span class="hl">真的留下了</span>'});
// C. 白皮书 3D 亮相 + 观点引出
scene({t0:7.26,t1:12.95,inT:'rise',outT:'wipe',draw(t,S){
 const u=E(P(t,7.1,12.6));S.q('.bk').style.transform=`translate(1250px,550px) translate(-50%,-50%) translateZ(${lerp(-240,40,u)}px) rotateX(${lerp(8,2,u)}deg) rotateY(${lerp(34,-8,u)}deg)`;
 S.q('.shadow').style.transform=`translate(1250px,945px) translate(-50%,-50%) scaleX(${lerp(.75,1,u)})`;
 const a=env(t,7.5,.6),b=env(t,8.9,.7),c=env(t,11.4,.6);
 put(S.q('.t1'),150,350-12*(1-a.k),{ax:0,o:a.o,b:a.b});put(S.q('.t2'),150,470-12*(1-b.k),{ax:0,o:b.o,b:b.b});
 put(S.q('.t3'),150,610-12*(1-c.k),{ax:0,o:c.o,b:c.b});
 const qq=O(P(t,11.5,12.0));S.q('.qm').style.transform=`translate(150px,560px) scale(${lerp(.6,1,qq)})`;S.q('.qm').style.opacity=qq;
}},`<div class="l" style="inset:0;perspective:1700px;perspective-origin:64% 45%">
 <div class="l shadow" style="left:0;top:0;width:640px;height:70px;border-radius:50%;background:radial-gradient(ellipse,rgba(90,70,40,.30),transparent 70%)"></div>
 <div class="l bk" style="left:0;top:0;width:620px;height:862px;transform-style:preserve-3d"><img src="a/book.png" style="position:absolute;left:0;top:0;width:620px;height:862px;filter:drop-shadow(0 10px 18px rgba(80,65,40,.18))">
 <div style="position:absolute;left:8px;top:22px;width:44px;height:818px;background:linear-gradient(90deg,#d9d3c6,#efebe2 40%,#e3ddd1);transform-origin:0 50%;transform:rotateY(90deg)"></div></div></div>
 <div class="a t1" style="display:flex;flex-direction:column;gap:14px"><div class="mono">WHITE PAPER · 2026</div><div style="font-size:44px;font-weight:700;color:#6E685C">这也是我看麦富迪那份</div></div>
 <div class="a t2 big" style="font-size:60px;white-space:nowrap">《中国犬猫天性喂养<span class="hl">白皮书</span>》</div>
 <svg class="l qm" width="120" height="100" viewBox="0 0 120 100" style="left:0;top:0;opacity:0"><path d="M10 90 L10 55 Q10 15 48 8 L52 22 Q30 30 30 50 L50 50 L50 90 Z M66 90 L66 55 Q66 15 104 8 L108 22 Q86 30 86 50 L106 50 L106 90 Z" fill="#EE7A5B"/></svg>
 <div class="a t3" style="font-size:52px;font-weight:900;padding-left:150px">印象最深的一个<span class="hc">观点</span></div>`);
// D. 配料表加了多少 ≠ 身体吸收了多少
scene({t0:12.95,t1:END_IN,inT:'wipe',outT:'sink',draw(t,S){
 const e1=env(t,12.95,.6),e2=env(t,14.3,.6);
 card(S.q('.c1'),500,500+20*(1-e1.k),820,560,[180,120,1640,860],{o:e1.o,b:e1.b,tilt:1});
 pairMask(S.q('.c1 .i2'),P(t,13.2,14.3),'r');
 card(S.q('.c2'),1420,500+20*(1-e2.k),820,560,[0,120,1560,900],{o:e2.o,b:e2.b,tilt:1});
 const l1=env(t,13.4,.5),l2=env(t,14.6,.5);put(S.q('.l1'),500,845,{o:l1.o,b:l1.b});put(S.q('.l2'),1420,845,{o:l2.o,b:l2.b});
 const ne=O(P(t,15.0,15.5));put(S.q('.ne'),960,500,{o:ne,s:lerp(.4,1,ne),r:lerp(-30,0,ne)});
 const tt=env(t,15.3,.6);put(S.q('.tt'),960,130,{o:tt.o,b:tt.b});
}},`<div class="card c1"><img src="a/fr/V17-A1.jpg"><img class="i2" src="a/fr/V17-A2.jpg"></div><div class="card c2"><img src="a/fr/V18-A2.jpg"></div>
 <div class="a l1" style="display:flex;flex-direction:column;align-items:center;gap:6px"><div class="mono">ADDED</div><div style="font-size:40px;font-weight:900">配料表上 · <span style="color:#9A9384">加了多少</span></div></div>
 <div class="a l2" style="display:flex;flex-direction:column;align-items:center;gap:6px"><div class="mono">ABSORBED</div><div style="font-size:40px;font-weight:900">猫身体 · <span class="hl">吸收了多少</span></div></div>
 <div class="a ne num" style="font-size:200px;color:#EE7A5B;text-shadow:0 10px 24px rgba(200,90,60,.25)">≠</div>
 <div class="a tt big" style="font-size:64px">是<span class="hc">两回事</span></div>`);
// E. P06 首帧：卡片放大到满屏，接纸雕段
imgScene({src:'a/ends/P06_first.png',iw:1280,ih:720,t0:END_IN,t1:999,inT:'rise',outT:'none',w:1100,toFull:{at:END_IN+.35,d:.8},life:.5});
