const C=x=>Math.max(0,Math.min(1,x)),P=(t,a,b)=>C((t-a)/(b-a));
const E=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,O=x=>1-Math.pow(1-x,3),I=x=>x*x*x;const lerp=(a,b,u)=>a+(b-a)*u;
const $=id=>document.getElementById(id);
function put(el,x,y,{s=1,o=1,b=0,ax=.5,ay=.5,r=0,ex=''}={}){if(!el)return;const w=el.offsetWidth||+el.getAttribute('width'),h=el.offsetHeight||+el.getAttribute('height');
 el.style.transform=`translate(${x-w*ax}px,${y-h*ay}px) ${ex} rotate(${r}deg) scale(${s})`;el.style.transformOrigin=`${ax*100}% ${ay*100}%`;el.style.opacity=o;el.style.filter=b>0.05?`blur(${b}px)`:'none';}
function env(t,a,d){const i=O(P(t,a,a+d));return{o:i,b:10*(1-i),k:i}}
let seed=5;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const gc=$('grain').getContext('2d'),gimg=gc.createImageData(960,540);
function grain(sd){let s=sd*9301+49297;for(let i=0;i<gimg.data.length;i+=4){s=(s*9301+49297)%233280;const v=s/233280*255;gimg.data[i]=gimg.data[i+1]=gimg.data[i+2]=v;gimg.data[i+3]=255}gc.putImageData(gimg,0,0)}
const pend=[];function vf(im,lt,rate=1){const n=+im.dataset.n;let i=Math.min(n-1,Math.floor(Math.max(0,lt)*30*rate));const src=`c/${im.dataset.c}/${String(i+1).padStart(4,'0')}.jpg`;if(!im.src.endsWith(src)){im.src=src;pend.push(im.decode().catch(()=>{}));}}
const tag=(c,e,on='')=>`<div class="tg ${on}"><b></b><span class="c">${c}</span><span class="e">${e}</span></div>`;
const kvs=rows=>rows.map(r=>`<div class="kv"><span>${r[0]}</span><span style="color:${r[2]||'#f2f2f2'}">${r[1]}</span></div>`).join('');
const D=3.0;
const fx=[];let CUR=0;const add=(cn,en,build,run,cam=true)=>fx.push({cn,en,build,run,cam,no:CUR});
const ACC='#FFC83D';
/* ---------- 01 ---------- */
CUR=1;
add('逐字弹出','KINETIC TYPE · MASK RISE',el=>{const s='低脂，不等于没营养';el.innerHTML=`<div class="a mi" id="e1m">STATEMENT · 01</div><div class="a" id="e1t" style="display:flex;font-size:128px;font-weight:900">${[...s].map((c,i)=>`<span style="display:inline-block;overflow:hidden;height:1.18em"><span class="e1c" style="display:inline-block;${i>=3&&i<5?'color:'+ACC:''}">${c}</span></span>`).join('')}</div><div class="a" id="e1l" style="height:2px;background:${ACC}"></div><div class="a panel" id="e1p">${kvs([['FAT / 脂肪','12%',ACC],['PROTEIN / 蛋白','42%'],['MEAT / 鲜肉','80%']])}</div>`},
(t)=>{put($('e1t'),200,500,{ax:0});document.querySelectorAll('.e1c').forEach((c,i)=>{const u=E(P(t,0.25+i*0.06,0.75+i*0.06));c.style.transform=`translateY(${110*(1-u)}%)`});
 let e=env(t,.2,.4);put($('e1m'),204,390,{ax:0,o:e.o});const l=E(P(t,1.0,1.7));$('e1l').style.width=(1180*l)+'px';put($('e1l'),204,600,{ax:0});e=env(t,1.4,.5);put($('e1p'),204,700,{ax:0,ay:0,o:e.o,b:e.b})});
/* ---------- 02 ---------- */
CUR=2;
add('遮罩擦出 + 下划线','MASK WIPE · UNDERLINE',el=>{el.innerHTML=`<div class="a cond" id="e2v" style="font-size:520px;font-weight:800;color:transparent;-webkit-text-stroke:1.5px rgba(255,255,255,.18)">USA</div><div class="a" id="e2"><div class="mi" id="e2e" style="color:${ACC}">AMERICAN BRAND · SINCE 50+ YEARS</div><div class="big" id="e2b" style="font-size:210px;margin-top:18px">美国品牌</div><div style="display:flex;align-items:center;margin-top:26px"><div id="e2u" style="height:2px;background:#fff"></div><div style="width:14px;height:14px;background:${ACC}"></div></div></div><div class="a panel" id="e2p">${kvs([['ORIGIN','U.S.A.'],['HERITAGE','50+ YRS',ACC]])}</div>`},
(t)=>{put($('e2v'),1460,540,{o:.9});put($('e2'),200,540,{ax:0});const u=E(P(t,.3,1.1));$('e2b').style.clipPath=`inset(-30px ${100-100*u}% -30px 0)`;$('e2u').style.width=(820*E(P(t,1.0,1.6)))+'px';
 const e=O(P(t,.9,1.8));$('e2e').style.opacity=e;$('e2e').style.letterSpacing=(18-14*e)+'px';const p=env(t,1.5,.5);put($('e2p'),1440,800,{o:p.o,b:p.b})});
/* ---------- 03 ---------- */
CUR=3;
add('拆块重组','SLICE ASSEMBLE',el=>{let h='';for(let i=0;i<8;i++)h+=`<div class="e3s cond" style="position:absolute;inset:0;clip-path:inset(${i*12.5}% 0 ${100-(i+1)*12.5}% 0);font-size:470px;line-height:470px;font-weight:800;color:${ACC}">12%</div>`;
 let ax='';for(let v=0;v<=40;v+=5){const y=820-v*14;ax+=`<path d="M0 ${y} H${v%10?14:28}" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/>`+(v%10?'':`<text x="40" y="${y+6}" fill="#9d9ca3" font-family="JBM" font-size="16">${v}%</text>`)}
 el.innerHTML=`<div class="a" id="e3" style="width:900px;height:470px">${h}</div><div class="a mi" id="e3m">CRUDE FAT · 粗脂肪含量</div><svg class="a" id="e3ax" width="200" height="900" style="overflow:visible">${ax}<path d="M0 820 V260" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/><path id="e3mk" d="M-8 0 L-26 -10 L-26 10Z" fill="${ACC}"/></svg><div class="a tg on" id="e3t"><b></b><span class="c">素力高 12%</span></div>`},
(t)=>{put($('e3'),720,500);document.querySelectorAll('.e3s').forEach((s,i)=>{const u=E(P(t,.2+i*.06,.9+i*.06));s.style.transform=`translateX(${(i%2?1:-1)*900*(1-u)}px)`;s.style.opacity=u});
 let e=env(t,1.2,.5);put($('e3m'),280,800,{ax:0,o:e.o});put($('e3ax'),1420,0,{ax:0,ay:0,o:env(t,.4,.6).o});const my=820-12*14*E(P(t,1.0,1.8));$('e3mk').setAttribute('transform',`translate(0 ${my})`);e=env(t,1.6,.5);put($('e3t'),1480,my,{ax:0,o:e.o,b:e.b})});
/* ---------- 04 ---------- */
CUR=4;
add('3D 卡片翻转','3D CARD FLIP',el=>{const face=(a,b,c,rows,back)=>`<div style="position:absolute;inset:0;backface-visibility:hidden;${back?'transform:rotateY(180deg);border-color:'+ACC:''};border:1.5px solid ${back?ACC:'rgba(255,255,255,.22)'};background:${back?'#2f2c25':'#303034'};padding:46px 56px"><div class="mi" style="color:${back?ACC:'#9d9ca3'}">${a}</div><div class="big" style="font-size:86px;margin:18px 0 26px;color:${back?'#fff':'#8d8c93'}">${b}</div>${kvs(rows)}</div>`;
 el.innerHTML=`<div class="a" id="e4" style="width:780px;height:470px;transform-style:preserve-3d">${face('STANDARD FOOD','普通猫粮','',[['FAT','HIGH'],['PROTEIN','AVERAGE'],['FOR DAILY','—']])}${face('SOLID GOLD · LOW FAT','低脂高蛋白','',[['FAT','12%',ACC],['PROTEIN','42%',ACC],['FOR DAILY','YES',ACC]],1)}</div>`},
(t)=>{const u=E(P(t,1.0,1.9));put($('e4'),960,540,{ex:`rotateY(${180*u}deg) rotateX(${6*Math.sin(Math.PI*u)}deg)`,s:1-.05*Math.sin(Math.PI*u)})});
/* ---------- 05 ---------- */
CUR=5;
add('3D 倾斜 + 景深视差','PARALLAX DEPTH',el=>{el.innerHTML=`<div class="a" id="e5" style="width:1920px;height:1080px;transform-style:preserve-3d"><div class="a cond" id="e5a" style="font-size:420px;font-weight:800;color:transparent;-webkit-text-stroke:2px rgba(255,200,61,.35)">MUSCLE</div><img class="a" id="e5b" src="a/mid.png" style="height:640px;filter:grayscale(1) brightness(.9) drop-shadow(0 30px 40px rgba(0,0,0,.5))"><svg class="a" id="e5l" width="1920" height="1080" fill="none" stroke="${ACC}" stroke-width="1.5"><path d="M900 520 L1100 380 H1260"/><circle cx="900" cy="520" r="6" fill="${ACC}"/><path d="M820 760 L640 820 H520"/><circle cx="820" cy="760" r="6" fill="${ACC}"/></svg><div class="a" id="e5c">${tag('42% 高蛋白','HIGH PROTEIN','on')}</div><div class="a" id="e5d">${tag('保持肌肉','KEEP MUSCLE')}</div></div>`},
(t)=>{const u=E(P(t,0,D));$('e5').style.transform=`rotateY(${lerp(-18,12,u)}deg) rotateX(${lerp(7,-2,u)}deg)`;$('e5').style.transformStyle='preserve-3d';
 put($('e5a'),960,470,{ex:'translateZ(-500px)'});put($('e5b'),880,960,{ay:1,ex:'translateZ(0px)'});$('e5b').style.filter='grayscale(1) brightness(.9) drop-shadow(0 30px 40px rgba(0,0,0,.5))';
 const e=env(t,.8,.5),e2=env(t,1.2,.5);$('e5l').style.opacity=O(P(t,.6,1.2));put($('e5c'),1260,380,{ax:0,o:e.o,ex:'translateZ(160px)'});put($('e5d'),520,820,{ax:1,o:e2.o,ex:'translateZ(240px)'})},false);
/* ---------- 06 ---------- */
CUR=6;
add('扫光 + 光晕呼吸','LIGHT SWEEP · GLOW',el=>{el.innerHTML=`<div class="a" id="e6g" style="width:1000px;height:1000px;border-radius:50%;background:radial-gradient(rgba(255,200,61,.22),transparent 60%)"></div><div class="a" id="e6" style="width:504px;height:760px"><img src="a/bag.png" style="width:504px;height:760px;display:block;filter:drop-shadow(0 40px 50px rgba(0,0,0,.55))"><div id="e6s" style="position:absolute;inset:0;-webkit-mask-image:url(a/bag.png);-webkit-mask-size:100% 100%;mix-blend-mode:screen"></div></div>
 <svg class="a" id="e6l" width="1920" height="1080" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="1.5"></svg><div id="e6t"></div>`},
(t)=>{put($('e6'),760,560);put($('e6g'),760,540,{o:.6+.4*Math.sin(Math.PI*P(t,.2,2.9))});const v=t<1.7?E(P(t,.5,1.5)):E(P(t,1.8,2.7));$('e6s').style.background=`linear-gradient(105deg,transparent ${-40+150*v}%,rgba(255,255,255,.6) ${-25+150*v}%,transparent ${-10+150*v}%)`;$('e6s').style.opacity=(t>.5&&t<1.55)||(t>1.8&&t<2.75)?1:0;
 const pts=[[560,500,'鲜鸡肉','FRESH CHICKEN',300],[780,520,'高蛋白','HIGH PROTEIN',520],[980,860,'全面营养','HOLISTIC',740]];let s='',h='';
 pts.forEach((p,i)=>{const u=E(P(t,.9+i*.25,1.5+i*.25));s+=`<path d="M${p[0]} ${p[1]} L${lerp(p[0],1150,u)} ${lerp(p[1],p[4],u)} H${lerp(1150,1200,u)}" opacity="${u>0?1:0}"/><circle cx="${p[0]}" cy="${p[1]}" r="${5*u}" fill="${ACC}" stroke="none"/>`});$('e6l').innerHTML=s;
 if(!$('e6t').innerHTML)$('e6t').innerHTML=pts.map((p,i)=>`<div class="a" id="e6t${i}">${tag(p[2],p[3])}</div>`).join('');pts.forEach((p,i)=>{const e=env(t,1.4+i*.25,.4);put($('e6t'+i),1210,p[4],{ax:0,o:e.o,b:e.b})})});
/* ---------- 07 ---------- */
CUR=7;
add('点阵波纹点亮','DOT FIELD RIPPLE',el=>{el.innerHTML=`<canvas class="a" id="e7" width="1920" height="1080"></canvas><svg class="a" id="e7x" width="1920" height="1080" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.5"></svg><div class="a panel" id="e7p"><div class="mi" style="color:${ACC}">ENERGY · 热量</div><div class="cond" id="e7v" style="font-size:96px;font-weight:800;margin-top:6px">-0%</div><div class="mi">VS. STANDARD DAILY</div></div>`},
(t)=>{const c=$('e7').getContext('2d');c.clearRect(0,0,1920,1080);const r=1500*E(P(t,.2,2.6));for(let y=32;y<1080;y+=64)for(let x=32;x<1920;x+=64){const d=Math.hypot(x-760,y-540);const w=Math.exp(-Math.pow((d-r)/60,2));const lit=d<r?.25:0;const a=Math.max(w,lit);c.fillStyle=`rgba(${Math.round(70+185*a)},${Math.round(69+131*a)},${Math.round(75-14*a)},1)`;c.beginPath();c.arc(x,y,2.6+4*w,0,7);c.fill()}
 $('e7x').innerHTML=`<circle cx="760" cy="540" r="${40+10*Math.sin(t*4)}"/><path d="M700 540 H820 M760 480 V600"/><circle cx="760" cy="540" r="4" fill="${ACC}" stroke="none"/>`;const e=env(t,.7,.5);put($('e7p'),1260,540,{ax:0,o:e.o,b:e.b});$('e7v').textContent='-'+Math.round(20*E(P(t,.9,2.2)))+'%'});
/* ---------- 08 ---------- */
CUR=8;
const N8=[['低脂','LOW FAT'],['高蛋白','PROTEIN'],['益生菌','PROBIOTIC'],['鱼油','FISH OIL'],['鲜肉','FRESH MEAT'],['美毛','COAT']];
add('线条连接节点','HUB · NETWORK',el=>{el.innerHTML=`<svg class="a" id="e8s" width="1920" height="1080" fill="none"></svg><div class="a" id="e8h" style="width:230px;height:230px;border-radius:50%;border:1.5px solid ${ACC};background:#302f34;overflow:hidden"><img src="a/bag.png" style="width:140px;margin:30px 0 0 45px"></div>${N8.map((n,i)=>`<div class="a" id="e8n${i}">${tag(n[0],n[1],i==0?'on':'')}</div>`).join('')}`},
(t)=>{put($('e8h'),960,540,{s:.9+.1*E(P(t,0,.6))});let s=`<circle cx="960" cy="540" r="350" stroke="rgba(255,255,255,.18)" stroke-width="1.5" stroke-dasharray="3 10" transform="rotate(${t*9} 960 540)"/><circle cx="960" cy="540" r="150" stroke="rgba(255,200,61,.4)" stroke-width="1.5"/>`;
 N8.forEach((n,i)=>{const a=-Math.PI/2+i/6*Math.PI*2,u=E(P(t,.4+i*.15,1.0+i*.15));const x=960+350*Math.cos(a)*u,y=540+350*Math.sin(a)*u;s+=`<path d="M${960+150*Math.cos(a)} ${540+150*Math.sin(a)} L${x} ${y}" stroke="${ACC}" stroke-width="1.5" opacity="${u}"/><circle cx="${x}" cy="${y}" r="5" fill="${ACC}" opacity="${u}"/>`;
  if(u>=1){const q=((t*.7+i*.17)%1);s+=`<circle cx="${960+(150+200*q)*Math.cos(a)}" cy="${540+(150+200*q)*Math.sin(a)}" r="3" fill="#fff"/>`}
  const e=env(t,.85+i*.15,.4);put($('e8n'+i),960+470*Math.cos(a),540+400*Math.sin(a),{o:e.o,b:e.b})});$('e8s').innerHTML=s});
/* ---------- 09 ---------- */
CUR=9;
add('圆环进度','RADIAL GAUGE',el=>{let tk='';for(let i=0;i<72;i++){const a=i/72*Math.PI*2;tk+=`<path d="M${960+330*Math.cos(a)} ${540+330*Math.sin(a)} L${960+(i%6?340:352)*Math.cos(a)} ${540+(i%6?340:352)*Math.sin(a)}" stroke="rgba(255,255,255,.3)" stroke-width="1.5"/>`}
 const ring=(r,c,id)=>`<circle cx="960" cy="540" r="${r}" stroke="rgba(255,255,255,.07)" stroke-width="12"/><circle id="${id}" cx="960" cy="540" r="${r}" stroke="${c}" stroke-width="12" stroke-linecap="round" transform="rotate(-90 960 540)" pathLength="100" stroke-dasharray="0 100"/>`;
 el.innerHTML=`<svg class="a" width="1920" height="1080" fill="none"><g id="e9tk">${tk}</g>${ring(290,ACC,'e9a')}${ring(250,'#e8e8ea','e9b')}${ring(210,'#77767c','e9c')}</svg><div class="a" id="e9n" style="text-align:center"><div class="cond" id="e9v" style="font-size:150px;font-weight:800">0%</div><div class="mi">PROTEIN · 蛋白质</div></div><div class="a panel" id="e9p">${kvs([['■ PROTEIN','42%',ACC],['■ FRESH MEAT','80%'],['■ CRUDE FAT','12%','#9d9ca3']])}</div>`},
(t)=>{const u=E(P(t,.3,1.9));$('e9a').setAttribute('stroke-dasharray',`${42*u} 100`);$('e9b').setAttribute('stroke-dasharray',`${80*E(P(t,.5,2.1))} 100`);$('e9c').setAttribute('stroke-dasharray',`${12*E(P(t,.7,2.0))} 100`);
 $('e9v').textContent=Math.round(42*u)+'%';put($('e9n'),960,540);$('e9tk').setAttribute('transform',`rotate(${t*5} 960 540)`);const e=env(t,1.0,.5);put($('e9p'),1380,540,{ax:0,o:e.o,b:e.b})});
/* ---------- 10 ---------- */
CUR=10;
add('图标描边动画','ICON LINE DRAW',el=>{const box=(x,n,cn,en,path,c)=>`<g transform="translate(${x} 470)"><path d="M-130 -100 V-130 H-100 M100 -130 H130 V-100 M130 100 V130 H100 M-100 130 H-130 V100" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/><text x="-120" y="-145" fill="#9d9ca3" font-family="JBM" font-size="15">${n}</text>${path.map(d=>`<path class="e10" d="${d}" stroke="${c}" stroke-width="4"/>`).join('')}</g>`;
 el.innerHTML=`<svg class="a" width="1920" height="1080" fill="none" stroke-linecap="round" stroke-linejoin="round">${box(560,'01',0,0,['M0 55 C-30 30 -85 0 -85 -38 C-85 -73 -46 -88 -23 -77 C-12 -71 -4 -62 0 -54 C4 -62 12 -71 23 -77 C46 -88 85 -73 85 -38 C85 0 30 30 0 55Z'],ACC)}${box(960,'02',0,0,['M0 -92 L77 -62 V0 C77 46 38 77 0 92 C-38 77 -77 46 -77 0 V-62 Z','M-35 0 L-8 27 L38 -23'],'#fff')}${box(1360,'03',0,0,['M0 -92 C31 -46 69 -8 69 31 C69 69 38 92 0 92 C-38 92 -69 69 -69 31 C-69 -8 -31 -46 0 -92Z','M-31 38 C-31 58 -15 69 4 69'],'#fff')}</svg>
 ${[['特别爱吃','PALATABLE'],['专利益生菌','PROBIOTICS'],['添加鱼油','FISH OIL']].map((l,i)=>`<div class="a" id="e10l${i}" style="text-align:center;white-space:nowrap"><div style="font-size:34px;font-weight:800">${l[0]}</div><div class="mi" style="margin-top:6px">${l[1]}</div></div>`).join('')}`},
(t)=>{document.querySelectorAll('.e10').forEach((p,i)=>{const st=[.3,.6,.75,.9,1.05][i];if(!p.getAttribute('pathLength')){p.setAttribute('pathLength',100);p.style.strokeDasharray=100}p.style.strokeDashoffset=100*(1-E(P(t,st,st+1.0)))});
 [560,960,1360].forEach((x,i)=>{const e=env(t,1.3+i*.25,.5);put($('e10l'+i),x,690,{o:e.o,b:e.b})})});
/* ---------- 18 ---------- */
CUR=18;
const full18='Body Condition Score',key18=[0,5,15];
add('缩写色块展开','ACRONYM EXPAND',el=>{el.innerHTML=`<div class="a" id="e18b" style="height:160px;background:${ACC}"></div><div class="a cond" id="e18" style="font-size:150px;font-weight:700;white-space:nowrap">${[...full18].map((c,i)=>`<span id="e18_${i}" style="display:inline-block;white-space:pre;${key18.includes(i)?'color:'+ACC:''}">${c}</span>`).join('')}</div><div class="a mi" id="e18m" style="font-size:18px">猫咪体况评分 · SCALE 1–9 · IDEAL 5</div>`},
(t)=>{put($('e18'),960,520);const sp=[...full18].map((_,i)=>$('e18_'+i));const ws=sp.map(s=>s.offsetWidth),xs=sp.map(s=>s.offsetLeft);const tot=key18.reduce((a,i)=>a+ws[i],0);let acc=0;const fw=$('e18').offsetWidth;const ex=E(P(t,1.5,2.4));
 key18.forEach(i=>{const cx=fw/2-tot/2+acc;acc+=ws[i];sp[i].style.transform=`translateX(${(cx-xs[i])*(1-ex)}px)`;sp[i].style.opacity=t>.85?1:0});sp.forEach((s,i)=>{if(!key18.includes(i)){const u=O(P(t,1.7+i*.02,2.2+i*.02));s.style.opacity=u}});
 const g=E(P(t,.2,.7)),sh=E(P(t,.85,1.25)),bw=tot+90;const b=$('e18b');b.style.width=Math.max(0,bw*g*(1-sh))+'px';b.style.transform=`translate(${960-bw/2+bw*sh}px,440px)`;b.style.opacity=bw*g*(1-sh)>1?1:0;const e=env(t,2.2,.5);put($('e18m'),960,680,{o:e.o})});
/* ---------- 19 world arcs ---------- */
CUR=19;
const W=GEO.world,HUBW=W.cities[0];
add('飞线网络','GLOBAL ARC NETWORK',el=>{el.innerHTML=`<svg class="a" width="1920" height="1080" fill="none"><path d="${W.sphere}" stroke="rgba(255,255,255,.18)" stroke-width="1.5"/><path d="${W.grat}" stroke="rgba(255,255,255,.06)" stroke-width="1"/><path d="${W.land}" fill="#36353b"/><path d="${W.borders}" stroke="rgba(255,255,255,.14)" stroke-width=".8"/><path d="${W.china}" fill="rgba(255,200,61,.14)" stroke="rgba(255,200,61,.6)" stroke-width="1.2"/><g id="e19"></g></svg><div id="e19l"></div><div class="a" id="e19t">${tag('全球供应网络','SUPPLY NETWORK · DEMO','on')}</div>`},
(t)=>{const tg=[...W.hubs.map(h=>[h[1],h[2],h[0]]),...W.cities.slice(1).map(c=>[c[1],c[2],''])];let s='';tg.forEach((p,i)=>{const st=.2+(i%11)*.11,u=E(P(t,st,st+.9));const mx=(HUBW[1]+p[0])/2,my=Math.min(HUBW[2],p[1])-Math.hypot(p[0]-HUBW[1],p[1]-HUBW[2])*.35;
  s+=`<path d="M${HUBW[1]} ${HUBW[2]} Q${mx} ${my} ${p[0]} ${p[1]}" stroke="rgba(255,200,61,${p[2]?.75:.4})" stroke-width="${p[2]?1.8:1}" pathLength="100" stroke-dasharray="${100*u} 100"/>`;
  if(u>=1){const q=((t-st)*.5)%1,a=(1-q)*(1-q),b=2*(1-q)*q,c=q*q;s+=`<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]?5:3}" fill="${ACC}"/><circle cx="${a*HUBW[1]+b*mx+c*p[0]}" cy="${a*HUBW[2]+b*my+c*p[1]}" r="2.5" fill="#fff"/>`}});
 s+=`<circle cx="${HUBW[1]}" cy="${HUBW[2]}" r="6" fill="#fff"/><circle cx="${HUBW[1]}" cy="${HUBW[2]}" r="${10+40*((t*.8)%1)}" stroke="${ACC}" opacity="${1-((t*.8)%1)}"/>`;$('e19').innerHTML=s;
 if(!$('e19l').innerHTML)$('e19l').innerHTML=W.hubs.map((h,i)=>`<div class="a mi" id="e19h${i}" style="color:#e8e8ea;font-size:14px">${h[0]}</div>`).join('');W.hubs.forEach((h,i)=>{put($('e19h'+i),h[1]+14,h[2]-16,{ax:0,o:O(P(t,1.0+(i%11)*.11,1.4+(i%11)*.11))})});const e=env(t,1.5,.5);put($('e19t'),200,880,{ax:0,o:e.o,b:e.b})});
/* ---------- 20 ---------- */
CUR=20;
const N20=[['D1','开始换粮','25% NEW',360,540],['D3','新粮 50%','HALF',760,380],['D5','新粮 75%','MOSTLY',1160,540],['D7','完全换新','100% NEW',1560,380]];
add('流程节点生长','FLOW · NODE GRAPH',el=>{el.innerHTML=`<svg class="a" id="e20s" width="1920" height="1080" fill="none"></svg>${N20.map((n,i)=>`<div class="a panel" id="e20n${i}" style="${i==3?'border-color:'+ACC:''};padding:14px 20px"><div class="mi" style="color:${ACC}">${n[0]} · ${n[2]}</div><div style="font-size:30px;font-weight:800;margin-top:6px">${n[1]}</div></div>`).join('')}<div class="a mi" id="e20m">7-DAY TRANSITION · 循序换粮（示意）</div>`},
(t)=>{let s=`<path d="M200 760 H1720" stroke="rgba(255,255,255,.15)" stroke-width="1.5"/>`;for(let d=1;d<=7;d++){const x=200+(d-1)*253;s+=`<path d="M${x} 750 V770" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/><text x="${x}" y="800" fill="#9d9ca3" font-family="JBM" font-size="15" text-anchor="middle">D${d}</text>`}
 const pu=E(P(t,.3,2.5));s+=`<path d="M200 760 H${200+1520*pu}" stroke="${ACC}" stroke-width="3"/>`;
 for(let i=0;i<3;i++){const A=N20[i],B=N20[i+1];const u=E(P(t,.5+i*.5,1.0+i*.5));const mx=(A[3]+B[3])/2;s+=`<path d="M${A[3]+110} ${A[4]} C${mx} ${A[4]} ${mx} ${B[4]} ${B[3]-110} ${B[4]}" stroke="${i==2?ACC:'rgba(255,255,255,.5)'}" stroke-width="1.5" pathLength="100" stroke-dasharray="${100*u} 100"/>`;if(u>=1)s+=`<path d="M${B[3]-122} ${B[4]-7} L${B[3]-110} ${B[4]} L${B[3]-122} ${B[4]+7}" stroke="${ACC}" stroke-width="1.5"/>`}
 $('e20s').innerHTML=s;N20.forEach((n,i)=>{const e=env(t,.3+i*.5,.45);put($('e20n'+i),n[3],n[4],{o:e.o,b:e.b})});put($('e20m'),200,860,{ax:0,o:env(t,.4,.5).o})});
/* ---------- 21 ---------- */
CUR=21;
add('大字压底 + 主体让位','HERO RETREAT',el=>{el.innerHTML=`<div class="a cond" id="e21w" style="font-size:380px;font-weight:800;font-style:italic;color:rgba(255,200,61,.32);white-space:nowrap">LOW FAT</div><img class="a" id="e21b" src="a/bag.png" style="height:660px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.55))">${[['12%','CRUDE FAT · 粗脂肪'],['42%','PROTEIN · 蛋白质'],['80%','FRESH MEAT · 鲜肉']].map((c,i)=>`<div class="a panel" id="e21c${i}" style="width:420px"><div class="cond" style="font-size:80px;font-weight:800;color:${i==0?ACC:'#fff'}">${c[0]}</div><div class="mi">${c[1]}</div></div>`).join('')}`},
(t)=>{const u=E(P(t,1.1,1.9));put($('e21w'),960,lerp(520,300,u),{s:lerp(1,.78,u)});put($('e21b'),960,lerp(560,320,u),{s:lerp(1,.52,u)});[0,1,2].forEach(i=>{const e=env(t,1.5+i*.15,.5);put($('e21c'+i),500+i*460,lerp(830,760,e.k),{o:e.o,b:e.b})})});
/* ---------- 24 China route ---------- */
CUR=24;
const CN=GEO.cn,cc=n=>CN.cities.find(c=>c[0]==n);const R24=['成都','西安','郑州','北京'].map(cc);
add('路径追踪','ROUTE TRACKING · MAP',el=>{el.innerHTML=`<svg class="a" id="e24m" width="1920" height="1080" fill="none"><path d="${CN.grat}" stroke="rgba(255,255,255,.06)"/><path d="${CN.land}" fill="#34333a"/><path d="${CN.borders}" stroke="rgba(255,255,255,.15)" stroke-width="1"/><path d="${CN.china}" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>${CN.cities.map(c=>`<circle cx="${c[1]}" cy="${c[2]}" r="3" fill="rgba(255,255,255,.4)"/>`).join('')}<g id="e24r"></g></svg><div class="a" id="e24i" style="width:0;height:0;border-top:12px solid transparent;border-bottom:12px solid transparent;border-left:30px solid #fff"></div><div id="e24w"></div>
 <div class="a panel" id="e24p" style="width:330px"><div class="mi" style="color:${ACC};margin-bottom:8px">COLD CHAIN · 冷链示意</div><div id="e24k"></div></div>`},
(t)=>{const pd='M'+R24.map(c=>c[1].toFixed(1)+' '+c[2].toFixed(1)).join(' L');const u=E(P(t,.3,2.6));const g=$('e24r');g.innerHTML=`<path id="e24p0" d="${pd}" stroke="rgba(255,255,255,.25)" stroke-width="2" stroke-dasharray="6 8"/><path d="${pd}" stroke="${ACC}" stroke-width="3" pathLength="100" stroke-dasharray="${100*u} 100"/>`;
 const p0=$('e24p0'),L=p0.getTotalLength(),q=p0.getPointAtLength(L*u),q2=p0.getPointAtLength(Math.min(L,L*u+2));put($('e24i'),q.x,q.y,{r:Math.atan2(q2.y-q.y,q2.x-q.x)*57.3});
 if(!$('e24w').innerHTML)$('e24w').innerHTML=R24.map((c,i)=>`<div class="a mi" id="e24w${i}" style="color:#fff;font-size:16px">${c[0]} · ${['CTU','XIY','CGO','PEK'][i]}</div>`).join('');
 const segL=[0,.33,.62,1];R24.forEach((c,i)=>{put($('e24w'+i),c[1]+14,c[2]-22,{ax:0,o:u>=segL[i]-.02?O(P(t,.3+2.3*segL[i],.6+2.3*segL[i])):.0})});
 $('e24k').innerHTML=kvs([['DIST',Math.round(1520*u)+' KM'],['TEMP','0–4 °C',ACC],['ETA',(18-18*u).toFixed(1)+' H']]);put($('e24p'),160,780,{ax:0})});
/* ---------- 26 flip board ---------- */
CUR=26;
const R26=[['粗脂肪 FAT','HIGH','12%'],['蛋白质 PROTEIN','AVG','42%'],['鲜肉 MEAT','LOW','80%'],['长期吃 DAILY','—','YES']];
add('翻牌屏刷新','SPLIT-FLAP BOARD',el=>{el.innerHTML=`<div class="a panel" id="e26" style="padding:30px 36px"><div style="display:flex;gap:20px;margin-bottom:16px" class="mi"><span style="width:300px;color:${ACC}">ITEM / 项目</span><span style="width:240px">STANDARD</span><span style="width:240px;color:${ACC}">SOLID GOLD</span><span>STATUS</span></div>
 ${R26.map((r,i)=>`<div style="display:flex;gap:20px;align-items:center;margin-top:10px"><span style="width:300px;font-size:28px;font-weight:700">${r[0]}</span>${['o','n','s'].map((k,j)=>`<span id="e26${k}${i}" class="mono" style="display:inline-block;width:${j==2?140:240}px;height:62px;line-height:62px;text-align:center;background:#1b1b1e;border:1px solid rgba(255,255,255,.08);font-size:30px;font-weight:700;color:${j==0?'#8d8c93':'#e8e8ea'};position:relative">${j==0?r[1]:j==1?'——':'···'}</span>`).join('')}</div>`).join('')}</div>`},
(t)=>{put($('e26'),960,540);R26.forEach((r,i)=>{[['n',r[2],.5],['s','OK',.7]].forEach(([k,v,d])=>{const el=$('e26'+k+i),u=P(t,d+i*.3,d+i*.3+.3);if(t<.4){el.textContent=k=='n'?'——':'···';el.style.background='#1b1b1e';el.style.color='#e8e8ea';el.style.transform='none'}
  if(u>0){const a=u<.5?-90*u/.5:90*(1-(u-.5)/.5);el.style.transform=`perspective(300px) rotateX(${a}deg)`;if(u>=.5){el.textContent=v;if(k=='s'){el.style.background=ACC;el.style.color='#1d1c20'}else el.style.color=ACC}}})})});
/* ---------- 32 ---------- */
CUR=32;
const T32=[['00:00:01.2','咔嚓咔嚓'],['00:00:02.6','每一口都是鲜肉香']];
add('声波波形','AUDIO WAVEFORM',el=>{el.innerHTML=`<canvas class="a" id="e32" width="1920" height="1080"></canvas>${T32.map((x,i)=>`<div class="a panel" id="e32t${i}" style="padding:10px 20px"><div class="mi" style="color:${ACC};font-size:13px">${x[0]}</div><div style="font-size:36px;font-weight:700;margin-top:4px">${x[1]}</div></div>`).join('')}`},
(t)=>{const c=$('e32').getContext('2d');c.clearRect(0,0,1920,1080);const N=200;const pr=P(t,.3,2.7);for(let i=0;i<N;i++){const x=360+i*6;const en=Math.sin(Math.PI*i/N);const a=(.15+.85*Math.abs(Math.sin(i*.7+t*9)*Math.cos(i*.23-t*5)))*en*(t>.3?1:0)*(.4+.6*Math.abs(Math.sin(t*2.2)));c.fillStyle=i/N<pr?ACC:'rgba(255,255,255,.22)';const h=4+240*a;c.fillRect(x,560-h/2,2.5,h)}
 c.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<=12;i++){c.fillRect(360+i*100,720,1.5,i%2?8:16)}c.fillStyle=ACC;c.fillRect(360+1200*pr,380,2,360);T32.forEach((x,i)=>{const e=env(t,.6+i*.9,.45);put($('e32t'+i),i?1300:540,i?360:300,{o:e.o,b:e.b})})});
/* ================= framework ================= */
const stage=$('stage');fx.forEach((f,i)=>{const d=document.createElement('div');d.className='fx';d.id='fx'+i;stage.appendChild(d);f.build(d)});
// chrome
(function(){let s='';const m=40;[[m,m,1,1],[1920-m,m,-1,1],[m,1080-m,1,-1],[1920-m,1080-m,-1,-1]].forEach(([x,y,a,b])=>s+=`<path d="M${x} ${y+b*26} V${y} H${x+a*26}" stroke="rgba(255,255,255,.35)" stroke-width="1.5" fill="none"/>`);
 for(let y=200;y<=880;y+=20)s+=`<path d="M${m} ${y} H${m+(y%100?6:14)}" stroke="rgba(255,255,255,.22)" stroke-width="1"/>`;for(let x=600;x<=1320;x+=20)s+=`<path d="M${x} ${1080-m} V${1080-m-(x%100?6:12)}" stroke="rgba(255,255,255,.18)" stroke-width="1"/>`;$('chrome').innerHTML=s})();
$('tr').innerHTML='SOLID GOLD · MOTION LIBRARY<br><span style="color:#FFC83D">V3.0 · PREMIUM PRESETS</span>';
const TT=[0,1,2,3];
window.render=async function(t,f){
 pend.length=0;grain(f%12);$('bg').style.transform=`translate(${-14*t/102}px,${-4*t/102}px)`;
 const k=Math.min(fx.length-1,Math.floor(t/D)),lt=t-k*D;
 fx.forEach((_,i)=>{if(i!==k){const d=$('fx'+i);d.style.visibility='hidden'}});
 const el=$('fx'+k);el.style.visibility='visible';
 const tt=k%4,fin=E(P(lt,0,.5)),fout=E(P(lt,D-.3,D));
 let tf='',clip='none',op=1-fout,bl=8*fout;
 const u=lt/D,cam=fx[k].cam?`rotateX(${lerp(3,-1.5,u)}deg) rotateY(${lerp(-3,3,u)}deg) scale(${1+.035*u})`:'';
 if(tt==0){tf=`scale(${1.06-.06*fin})`;op*=fin;bl+=12*(1-fin)}
 if(tt==1){tf=`translateX(${180*(1-fin)}px)`;op*=fin;bl+=10*(1-fin)}
 if(tt==2){clip=`inset(0 ${100-100*fin}% 0 0)`}
 if(tt==3){clip=`circle(${(1200*fin).toFixed(0)}px at 50% 50%)`}
 el.style.transform=tf+' '+cam;el.style.clipPath=fin<1?clip:'none';el.style.opacity=op;el.style.filter=bl>.05?`blur(${bl}px)`:'none';
 fx[k].run(lt);
 // header
 const h=E(P(lt,.1,.6));$('hdi').textContent=`FX-${String(fx[k].no).padStart(2,'0')} · PREMIUM`;$('hdt').textContent=fx[k].cn;$('hde').textContent=fx[k].en;put($('hd'),80,70,{ax:0,ay:0});$('hd').style.clipPath=`inset(0 ${100-100*h}% 0 0)`;
 put($('tr'),1840,70,{ax:1,ay:0});const fr=Math.floor(t*30);$('tc').textContent=`TC ${String(Math.floor(t/60)).padStart(2,'0')}:${String(Math.floor(t%60)).padStart(2,'0')}:${String(fr%30).padStart(2,'0')}  ●`;put($('tc'),80,1010,{ax:0,ay:1});
 $('br').textContent=`FRAME ${String(fr).padStart(4,'0')} · 1920×1080 · 30P`;put($('br'),1840,1010,{ax:1,ay:1});
 await Promise.all(pend);
};
