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
const BG3=[];
/* 36 流场粒子 */
CUR=36;
const FF=Array.from({length:900},()=>({x:rnd()*1920,y:rnd()*1080}));
add('流场粒子','FLOW FIELD',el=>{el.innerHTML=`<canvas class="a" id="c36" width="1920" height="1080"></canvas><div class="a" id="t36">${tag('营养流向肌肉','NUTRITION FLOW','on')}</div>`},
(t)=>{const c=$('c36').getContext('2d');c.clearRect(0,0,1920,1080);c.lineWidth=1.2;FF.forEach((p,i)=>{let x=p.x,y=p.y;c.beginPath();c.moveTo(x,y);const steps=Math.floor(10+40*P(t,0,1.5));for(let s=0;s<steps;s++){const a=Math.sin(x*.003+t*.6)*2+Math.cos(y*.004-t*.4)*2+(x-960)*.0004;x+=Math.cos(a)*6;y+=Math.sin(a)*6;c.lineTo(x,y)}
 c.strokeStyle=i%7==0?'rgba(255,200,61,.6)':'rgba(255,255,255,.13)';c.stroke()});const e=env(t,1.2,.5);put($('t36'),960,880,{o:e.o,b:e.b})});
/* 37 粒子星球 */
CUR=37;
let G37=null;
add('3D 粒子星球','PARTICLE SPHERE · 3D',el=>{el.innerHTML=`<canvas class="a" id="c37" width="1920" height="1080"></canvas><div class="a panel" id="p37">${kvs([['POINTS','6,000'],['RADIUS','2.4 U'],['MORPH','SPHERE → RING',ACC]])}</div>`},
(t)=>{if(!G37){const r=new THREE.WebGLRenderer({canvas:$('c37'),alpha:true,antialias:true,preserveDrawingBuffer:true});r.setSize(1920,1080,false);const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(35,1920/1080,.1,100);cam.position.z=9;
 const N=6000,g=new THREE.BufferGeometry(),A=new Float32Array(N*3),B=new Float32Array(N*3),pos=new Float32Array(N*3),col=new Float32Array(N*3);
 for(let i=0;i<N;i++){const u=rnd()*2-1,th=rnd()*6.283,s=Math.sqrt(1-u*u);A.set([2.4*s*Math.cos(th),2.4*u,2.4*s*Math.sin(th)],i*3);const a=rnd()*6.283,rr=3.2+(rnd()-.5)*.6;B.set([rr*Math.cos(a),(rnd()-.5)*.25,rr*Math.sin(a)],i*3);const y=rnd()<.25;col.set(y?[1,.78,.24]:[.85,.85,.88],i*3)}
 g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));const pts=new THREE.Points(g,new THREE.PointsMaterial({size:.035,vertexColors:true,transparent:true,opacity:.9}));sc.add(pts);G37={r,sc,cam,pts,A,B,pos,N}}
 const u=E(P(t,1.2,2.4));for(let i=0;i<G37.N*3;i++)G37.pos[i]=lerp(G37.A[i],G37.B[i],u);G37.pts.geometry.attributes.position.needsUpdate=true;G37.pts.rotation.set(.4+.2*u,t*.5,.1);G37.r.render(G37.sc,G37.cam);const e=env(t,.8,.5);put($('p37'),1420,820,{ax:0,o:e.o,b:e.b})});
/* 40 3D 卡片阵列 */
CUR=40;
const IMG40=['a/fat.png','a/slim.png','a/mid.png','a/bag.png','a/lie.png','a/fat.png','a/bag.png','a/slim.png','a/mid.png','a/lie.png','a/bag.png','a/fat.png'];
add('3D 卡片阵列','3D CARD WALL',el=>{el.innerHTML=`<div class="a" id="w40" style="width:1920px;height:1080px;transform-style:preserve-3d">${IMG40.map((s,i)=>`<div class="a" id="k40_${i}" style="width:300px;height:380px;border-radius:22px;background:#303034;border:1.5px solid rgba(255,255,255,.18);overflow:hidden"><img src="${s}" style="width:100%;height:100%;object-fit:contain;padding:20px;filter:${i==3?'none':'grayscale(1) brightness(.8)'}"></div>`).join('')}</div>`},
(t)=>{const u=E(P(t,0,D));$('w40').style.transform=`perspective(1600px) rotateY(${lerp(-25,-12,u)}deg) rotateX(${lerp(12,8,u)}deg) translateZ(${lerp(-300,0,u)}px)`;$('w40').style.transformStyle='preserve-3d';
 IMG40.forEach((_,i)=>{const c=i%4,r=Math.floor(i/4);const st=.1+i*.07,e=E(P(t,st,st+.8));put($('k40_'+i),450+c*340,240+r*410,{o:e,ex:`translateZ(${(1-e)*-900+(i==3?120*E(P(t,1.6,2.4)):0)}px)`})})},false);
/* 42 扫描线显字 */
CUR=42;
add('扫描线显字','SCANLINE REVEAL',el=>{el.innerHTML=`<div class="a" id="t42" style="white-space:nowrap"><div class="big" id="t42b" style="font-size:190px">鲜肉 80%</div></div><div class="a" id="l42" style="height:2px;width:1300px;background:${ACC};box-shadow:0 0 22px 6px rgba(255,200,61,.6)"></div><div class="a mi" id="m42"></div>`},
(t)=>{put($('t42'),960,520);const u=E(P(t,.2,1.6));const top=520-110,bot=520+110;const y=lerp(top-20,bot+20,u);$('t42b').style.clipPath=`inset(0 0 ${100-100*u}% 0)`;put($('l42'),960,y,{o:t<1.7?1:1-P(t,1.7,2)});
 $('t42b').style.textShadow=u<1?`${-6*(1-u)}px 0 rgba(255,60,60,.5),${6*(1-u)}px 0 rgba(60,200,255,.5)`:'none';$('m42').textContent='SCAN '+Math.round(100*u)+'% · LINE '+Math.round(y);put($('m42'),960,700)});
/* 45 数字滚轮 */
CUR=45;
add('数字滚轮','ODOMETER ROLL',el=>{const col=(id)=>`<div style="height:240px;overflow:hidden;display:inline-block"><div id="${id}" class="cond" style="font-size:240px;line-height:240px;font-weight:800">${[...Array(20).keys()].map(i=>`<div>${i%10}</div>`).join('')}</div></div>`;
 el.innerHTML=`<div class="a" id="o45" style="white-space:nowrap;display:flex;align-items:flex-end;color:${ACC}">${col('d45a')}${col('d45b')}${col('d45c')}<span class="cond" style="font-size:150px;font-weight:800;margin-left:10px;line-height:200px">亿</span></div><div class="a mi" id="m45">PROBIOTICS · CFU / 益生菌数量</div><div class="a" style="height:1.5px;width:900px;background:rgba(255,255,255,.3)" id="l45"></div>`},
(t)=>{put($('o45'),960,500);const target=[9,0,0];['d45a','d45b','d45c'].forEach((id,i)=>{const u=E(P(t,.3+i*.15,1.9+i*.15));const v=target[i]+10*(i<2?1:1)-10+10;const pos=u*(10+target[i]);$(id).style.transform=`translateY(${-pos*240}px)`;$(id).style.filter=u<1&&u>0?`blur(${3*Math.sin(Math.PI*u)}px)`:'none'});put($('l45'),960,650);put($('m45'),960,690,{o:env(t,1,.5).o})});
/* 46 条形图排序 */
CUR=46;
const D46=[['素力高','42',1],['A 品牌','34',0],['B 品牌','31',0],['C 品牌','28',0],['D 品牌','26',0]];
add('条形图生长','BAR CHART',el=>{el.innerHTML=`<div class="a mi" id="m46">PROTEIN · 蛋白质含量对比（示意）</div>${D46.map((d,i)=>`<div class="a" id="r46_${i}" style="display:flex;align-items:center;gap:24px;white-space:nowrap"><span style="width:160px;font-size:30px;font-weight:700;text-align:right;color:${d[2]?ACC:'#cfcfd4'}">${d[0]}</span><div style="width:1000px;height:44px;position:relative"><div id="b46_${i}" style="height:44px;border-radius:0 8px 8px 0;background:${d[2]?ACC:'#55545a'}"></div></div><span class="cond" id="v46_${i}" style="font-size:44px;font-weight:700;color:${d[2]?ACC:'#cfcfd4'}">0%</span></div>`).join('')}`},
(t)=>{put($('m46'),400,250,{ax:0});const order=t<1.7?[3,1,4,0,2]:[0,1,2,3,4];const sw=E(P(t,1.7,2.3));D46.forEach((d,i)=>{const pi=[3,1,4,0,2][i],y=lerp(330+pi*110,330+i*110,sw);put($('r46_'+i),300,y,{ax:0,o:env(t,.1+i*.08,.4).o});const u=E(P(t,.3+i*.1,1.4+i*.1));$('b46_'+i).style.width=(+d[1]/45*1000*u)+'px';$('v46_'+i).textContent=Math.round(+d[1]*u)+'%'})});
/* 47 环形图 */
CUR=47;
const D47=[['蛋白质',42,ACC],['脂肪',12,'#e8e8ea'],['碳水等',34,'#77767c'],['水分灰分',12,'#4a4950']];
add('环形图展开','DONUT CHART',el=>{el.innerHTML=`<svg class="a" width="1920" height="1080" fill="none" id="s47"></svg><div class="a" id="c47" style="text-align:center"><div class="cond" style="font-size:96px;font-weight:800">100%</div><div class="mi">COMPOSITION · 示意</div></div>${D47.map((d,i)=>`<div class="a" id="l47_${i}" style="display:flex;align-items:center;gap:14px;white-space:nowrap"><b style="width:16px;height:16px;background:${d[2]}"></b><span style="font-size:30px;font-weight:700">${d[0]}</span><span class="cond" style="font-size:38px;font-weight:700;color:${d[2]==ACC?ACC:'#fff'}">${d[1]}%</span></div>`).join('')}`},
(t)=>{let s='',acc=0;const u=E(P(t,.2,1.8));D47.forEach((d,i)=>{const len=d[1]*u;const r=i==0?250+12*E(P(t,1.8,2.2)):250;s+=`<circle cx="760" cy="540" r="${r}" stroke="${d[2]}" stroke-width="${i==0?70:60}" pathLength="100" stroke-dasharray="${Math.max(0,len-.6)} 100" stroke-dashoffset="${-acc*u}" transform="rotate(-90 760 540)"/>`;acc+=d[1]});$('s47').innerHTML=s;put($('c47'),760,540,{o:env(t,1,.5).o});D47.forEach((d,i)=>{const e=env(t,1.0+i*.15,.4);put($('l47_'+i),1180,400+i*90,{ax:0,o:e.o,b:e.b})})});
/* 48 雷达图 */
CUR=48;
const AX48=['蛋白质','鲜肉','低脂','益生菌','适口性','毛发'],V48a=[.9,.85,.9,.8,.85,.75],V48b=[.55,.4,.45,.3,.6,.5];
add('雷达图','RADAR CHART',el=>{el.innerHTML=`<svg class="a" width="1920" height="1080" fill="none" id="s48"></svg>${AX48.map((a,i)=>`<div class="a" id="a48_${i}" style="font-size:28px;font-weight:700;white-space:nowrap">${a}</div>`).join('')}<div class="a panel" id="p48"><div class="kv"><span style="color:${ACC}">■ 素力高</span></div><div class="kv"><span>■ 普通猫粮（示意）</span></div></div>`},
(t)=>{const cx=860,cy=540,R=320;const pt=(i,v)=>{const a=-Math.PI/2+i/6*Math.PI*2;return[cx+R*v*Math.cos(a),cy+R*v*Math.sin(a)]};let s='';[.25,.5,.75,1].forEach(l=>{s+=`<path d="M${AX48.map((_,i)=>pt(i,l).join(' ')).join(' L')}Z" stroke="rgba(255,255,255,.15)" stroke-width="1.5"/>`});AX48.forEach((_,i)=>{const p=pt(i,1);s+=`<path d="M${cx} ${cy} L${p[0]} ${p[1]}" stroke="rgba(255,255,255,.15)" stroke-width="1.5"/>`});
 const ub=E(P(t,.3,1.3)),ua=E(P(t,.9,2.0));s+=`<path d="M${V48b.map((v,i)=>pt(i,v*ub).join(' ')).join(' L')}Z" fill="rgba(160,160,170,.18)" stroke="#9d9ca3" stroke-width="2"/><path d="M${V48a.map((v,i)=>pt(i,v*ua).join(' ')).join(' L')}Z" fill="rgba(255,200,61,.2)" stroke="${ACC}" stroke-width="3"/>`;V48a.forEach((v,i)=>{const p=pt(i,v*ua);s+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" fill="${ACC}"/>`});$('s48').innerHTML=s;
 AX48.forEach((_,i)=>{const p=pt(i,1.18);put($('a48_'+i),p[0],p[1],{o:env(t,.2+i*.06,.4).o})});put($('p48'),1400,540,{ax:0,o:env(t,1.4,.5).o})});
/* 49 横向时间轴 */
CUR=49;
const M49=[['1974','品牌创立','FOUNDED'],['1980s','金素系列','CLASSIC LINE'],['2000s','全球市场','GLOBAL'],['2020s','高蛋白线','HIGH PROTEIN'],['NOW','体态管理','WEIGHT CARE']];
add('横向时间轴','HORIZONTAL TIMELINE',el=>{el.innerHTML=`<div class="a" id="w49" style="width:3200px;height:600px"><div style="position:absolute;left:0;top:300px;height:1.5px;width:3200px;background:rgba(255,255,255,.3)"></div><div id="p49" style="position:absolute;left:0;top:299px;height:3px;background:${ACC}"></div>${M49.map((m,i)=>`<div style="position:absolute;left:${300+i*640}px;top:300px"><div id="d49_${i}" style="position:absolute;left:-9px;top:-9px;width:18px;height:18px;border-radius:50%;border:2px solid ${ACC};background:#2a292d"></div><div style="position:absolute;left:-200px;width:400px;text-align:center;top:${i%2?40:-170}px"><div class="cond" style="font-size:72px;font-weight:800;color:${ACC}">${m[0]}</div><div style="font-size:30px;font-weight:700">${m[1]}</div><div class="mi" style="margin-top:4px">${m[2]}</div></div></div>`).join('')}</div><div class="a mi" id="m49">TIMELINE · 品牌历程（示意，以官方为准）</div>`},
(t)=>{const u=E(P(t,.2,2.8));put($('w49'),1600-1700*u,540,{ax:.5});$('p49').style.width=(300+2560*u)+'px';M49.forEach((_,i)=>{const on=300+2560*u>=300+i*640;$('d49_'+i).style.background=on?ACC:'#2a292d'});put($('m49'),200,900,{ax:0})});
/* 50 等距方块 */
CUR=50;
add('等距 3D 方块','ISOMETRIC BLOCKS',el=>{el.innerHTML=`<svg class="a" id="s50" width="1920" height="1080"></svg><div class="a mi" id="m50">ISOMETRIC · 每日营养构成（示意）</div>`},
(t)=>{const iso=(x,y,z)=>[960+(x-y)*60,620+(x+y)*34-z*68];let s='';const H=[[1,2,3,2],[2,4,5,3],[1,3,6,4],[1,2,3,2]];
 for(let x=0;x<4;x++)for(let y=0;y<4;y++){const st=.1+(x+y)*.12,h=H[x][y]*E(P(t,st,st+.8));const hi=x==2&&y==2;const top=[iso(x,y,h),iso(x+1,y,h),iso(x+1,y+1,h),iso(x,y+1,h)],l=[iso(x,y+1,0),iso(x+1,y+1,0),iso(x+1,y+1,h),iso(x,y+1,h)],r=[iso(x+1,y,0),iso(x+1,y+1,0),iso(x+1,y+1,h),iso(x+1,y,h)];
  const f=p=>'M'+p.map(q=>q.join(' ')).join(' L')+'Z';s+=`<path d="${f(l)}" fill="${hi?'#b88a1e':'#3a393f'}" stroke="rgba(255,255,255,.12)"/><path d="${f(r)}" fill="${hi?'#d9a32a':'#46454b'}" stroke="rgba(255,255,255,.12)"/><path d="${f(top)}" fill="${hi?ACC:'#56555b'}" stroke="rgba(255,255,255,.2)"/>`}
 $('s50').innerHTML=s;put($('m50'),200,900,{ax:0,o:env(t,.6,.5).o})});
/* 51 山脊波线 */
CUR=51;
add('山脊波线','RIDGELINES',el=>{el.innerHTML=`<svg class="a" id="s51" width="1920" height="1080" fill="none"></svg><div class="a" id="t51">${tag('每一口都均衡','BALANCED','on')}</div>`},
(t)=>{let s='';for(let r=0;r<34;r++){const y0=200+r*20;let d='';for(let x=260;x<=1660;x+=10){const c=Math.exp(-Math.pow((x-960)/260,2));const n=Math.sin(x*.02+r*.7+t*2)*Math.sin(x*.007-t+r*.3);const h=(c*90*(.6+.4*n)+6*n)*E(P(t,r*.03,r*.03+1));d+=(x==260?'M':'L')+x+' '+(y0-h).toFixed(1)}
  s+=`<path d="${d} L1660 ${y0+30} L260 ${y0+30}Z" fill="#2a292d"/><path d="${d}" stroke="${r==17?ACC:'rgba(255,255,255,.55)'}" stroke-width="${r==17?2.5:1.3}"/>`}$('s51').innerHTML=s;put($('t51'),1480,180,{o:env(t,1.4,.5).o})});
/* 52 点阵比例图 */
CUR=52;
add('百点比例图','UNIT CHART · 100 DOTS',el=>{let h='';for(let i=0;i<100;i++)h+=`<div class="u52" style="position:absolute;width:44px;height:44px;border-radius:50%;left:${(i%10)*62}px;top:${Math.floor(i/10)*62}px;background:#3a393f"></div>`;el.innerHTML=`<div class="a" id="g52" style="width:600px;height:600px">${h}</div><div class="a" id="t52"><div class="cond" style="font-size:180px;font-weight:800;color:${ACC}" id="v52">0</div><div class="mi">/ 100 · FRESH MEAT 鲜肉</div></div>`},
(t)=>{put($('g52'),720,540);const n=Math.round(80*E(P(t,.3,2.0)));document.querySelectorAll('.u52').forEach((d,i)=>{const on=i<n;d.style.background=on?ACC:'#3a393f';d.style.transform=`scale(${on&&i>=n-3?1.15:1})`});$('v52').textContent=n;put($('t52'),1180,540,{ax:0})});
/* 54 穿越字母 */
CUR=54;
add('穿越文字转场','ZOOM THROUGH TYPE',el=>{el.innerHTML=`<img class="a" id="i54" src="a/slim.png" style="height:600px"><div class="a cond" id="t54" style="font-size:420px;font-weight:800;color:#f2f2f2;white-space:nowrap">GO<span id="o54" style="color:${ACC}">O</span>D</div>`},
(t)=>{const T=$('t54');T.style.transform='none';const o=$('o54');const ox=o.offsetLeft+o.offsetWidth/2,oy=o.offsetTop+o.offsetHeight*.52;const z=Math.pow(1+P(t,.8,2.2)*6,2.4);T.style.transformOrigin=`${ox}px ${oy}px`;T.style.transform=`translate(${960-ox}px,${540-oy}px) scale(${z})`;T.style.opacity=1-P(t,1.7,2.1);put($('i54'),960,560,{o:E(P(t,1.4,2.2)),s:.85+.15*E(P(t,1.4,2.6))})});
/* 55 对比滑块 */
CUR=55;
add('前后对比滑块','BEFORE / AFTER SLIDER',el=>{el.innerHTML=`<div class="a" id="w55" style="width:1200px;height:680px;border-radius:26px;overflow:hidden;border:1.5px solid rgba(255,255,255,.2);background:#303034"><img src="a/fat.png" style="position:absolute;height:600px;left:300px;top:60px;filter:grayscale(1) brightness(.75)"><div id="a55" style="position:absolute;inset:0;background:#38363a"><img src="a/slim.png" style="position:absolute;height:620px;left:390px;top:40px"></div><div class="mi" style="position:absolute;left:30px;top:24px">BEFORE · 绝育后</div><div class="mi" style="position:absolute;right:30px;top:24px;color:${ACC}">AFTER · 换粮后</div></div><div class="a" id="h55" style="width:4px;height:680px;background:#fff"><div style="position:absolute;left:-26px;top:314px;width:56px;height:56px;border-radius:50%;background:#fff;color:#1d1c20;font-size:26px;font-weight:900;text-align:center;line-height:56px">⇆</div></div>`},
(t)=>{put($('w55'),960,540);const x=lerp(1100,500,E(P(t,.3,1.4)))+(t>1.4?120*Math.sin((t-1.4)*2):0);$('a55').style.clipPath=`inset(0 0 0 ${x}px)`;put($('h55'),360+x,540)});
/* 56 卡片堆叠 */
CUR=56;
const C56=[['低脂','LOW FAT · 12%'],['高蛋白','PROTEIN · 42%'],['鲜肉','MEAT · 80%'],['益生菌','PROBIOTICS']];
add('卡片堆叠切换','CARD STACK',el=>{el.innerHTML=C56.map((c,i)=>`<div class="a" id="c56_${i}" style="width:640px;height:400px;border-radius:26px;background:${i==0?'#3a3427':'#323136'};border:1.5px solid ${i==0?ACC:'rgba(255,255,255,.18)'};padding:44px 52px;box-shadow:0 30px 60px rgba(0,0,0,.4)"><div class="mi" style="color:${ACC}">0${i+1} / 04</div><div class="big" style="font-size:110px;margin:24px 0 18px">${c[0]}</div><div class="mi">${c[1]}</div></div>`).join('')},
(t)=>{const step=Math.min(3,Math.floor(P(t,.3,2.6)*4));const fr=P(t,.3,2.6)*4-step;C56.forEach((_,i)=>{let d=i-step;let x=960,y=540+d*34,s=1-d*.06,o=d<0?0:1-d*.25,r=0;if(d==0&&step<3){const u=E(Math.min(1,fr*1.6));x=960-900*u;r=-14*u;o=1-u}if(d<0){o=0}put($('c56_'+i),x,y,{s,o:Math.max(0,o),r});$('c56_'+i).style.zIndex=10-d})});
/* 57 环绕文字 */
CUR=57;
add('环绕文字','TEXT ON CIRCLE',el=>{el.innerHTML=`<svg class="a" width="1920" height="1080"><defs><path id="cp57" d="M960 540 m-360 0 a360 360 0 1 1 720 0 a360 360 0 1 1 -720 0"/></defs><g id="g57"><text font-family="JBM" font-size="30" letter-spacing="10" fill="#e8e8ea"><textPath href="#cp57">LOW FAT · HIGH PROTEIN · FRESH MEAT · PROBIOTICS · SOLID GOLD · LOW FAT · HIGH PROTEIN · </textPath></text></g><circle cx="960" cy="540" r="320" fill="none" stroke="rgba(255,200,61,.5)" stroke-width="1.5" stroke-dasharray="3 9"/></svg><img class="a" id="b57" src="a/bag.png" style="height:520px">`},
(t)=>{$('g57').setAttribute('transform',`rotate(${t*25} 960 540)`);put($('b57'),960,540,{s:.94+.06*E(P(t,0,1)),o:env(t,0,.6).o})});
/* 59 网格扭曲 */
CUR=59;
add('网格波动','GRID WARP',el=>{el.innerHTML=`<svg class="a" id="s59" width="1920" height="1080" fill="none"></svg><div class="a" id="t59" style="text-align:center;white-space:nowrap"><div class="big" style="font-size:120px">饱腹感</div><div class="mi" style="margin-top:12px">SATIETY · 吃得饱</div></div>`},
(t)=>{const W=(x,y)=>{const d=Math.hypot(x-960,y-540),a=Math.sin(d*.02-t*4)*30*Math.exp(-d/700)*E(P(t,0,1));return[x+(x-960)/(d+1)*a,y+(y-540)/(d+1)*a]};let s='';for(let y=80;y<=1000;y+=40){let d='';for(let x=60;x<=1860;x+=30){const p=W(x,y);d+=(x==60?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)}s+=`<path d="${d}" stroke="rgba(255,255,255,.18)"/>`}
 for(let x=60;x<=1860;x+=40){let d='';for(let y=80;y<=1000;y+=30){const p=W(x,y);d+=(y==80?'M':'L')+p[0].toFixed(1)+' '+p[1].toFixed(1)}s+=`<path d="${d}" stroke="rgba(255,255,255,.18)"/>`}$('s59').innerHTML=s;put($('t59'),960,540,{o:env(t,.6,.6).o})});
/* 61 3D 翻页钟 */
CUR=61;
add('3D 翻页时钟','FLIP CLOCK 3D',el=>{const card=(i)=>`<div style="position:relative;width:220px;height:300px;margin:0 10px;perspective:900px"><div style="position:absolute;inset:0;border-radius:18px;background:#1d1c20;border:1.5px solid rgba(255,255,255,.12)"></div><div class="cond f61" id="f61_${i}" style="position:absolute;inset:0;font-size:260px;font-weight:800;line-height:300px;text-align:center;color:#f2f2f2"></div><div style="position:absolute;left:0;right:0;top:149px;height:2px;background:#2a292d"></div><div id="fl61_${i}" style="position:absolute;left:0;right:0;top:0;height:150px;border-radius:18px 18px 0 0;background:#232226;transform-origin:50% 100%;overflow:hidden"><div class="cond" id="ft61_${i}" style="font-size:260px;font-weight:800;line-height:300px;text-align:center;color:#f2f2f2"></div></div></div>`;
 el.innerHTML=`<div class="a" id="w61" style="display:flex;align-items:center">${card(0)}${card(1)}<div class="mi" style="margin-left:30px;font-size:22px">DAYS<br><span style="color:${ACC}">换粮天数</span></div></div>`},
(t)=>{put($('w61'),960,540);const v=Math.min(7,1+Math.floor(P(t,.3,2.4)*7));const fr=(P(t,.3,2.4)*7)%1;const s=String(v).padStart(2,'0'),p=String(Math.max(1,v-1)).padStart(2,'0');[0,1].forEach(i=>{$('f61_'+i).textContent=s[i];const changing=s[i]!==p[i]&&fr<.5&&v>1;$('fl61_'+i).style.transform=`rotateX(${changing?-180*fr*2:0}deg)`;$('ft61_'+i).textContent=changing?p[i]:s[i];$('fl61_'+i).style.opacity=changing?1:0})});
/* 62 热力图 */
CUR=62;
add('热力图','HEATMAP',el=>{el.innerHTML=`<div class="a" id="g62" style="display:grid;grid-template-columns:repeat(14,64px);gap:6px">${Array.from({length:98},(_,i)=>`<div class="h62" style="width:64px;height:64px;border-radius:8px;background:#333238"></div>`).join('')}</div><div class="a mi" id="m62">WEIGHT GAIN RISK · 7 周 × 14 天（示意）</div><div class="a" id="l62" style="display:flex;gap:4px;align-items:center"><span class="mi">LOW</span>${['#3a393f','#6b5a2c','#a3801f','#d9a32a',ACC].map(c=>`<b style="width:40px;height:12px;background:${c}"></b>`).join('')}<span class="mi">HIGH</span></div>`},
(t)=>{put($('g62'),960,500);document.querySelectorAll('.h62').forEach((d,i)=>{const r=Math.floor(i/14),c=i%14;const v=C(.25+.75*Math.exp(-Math.pow((r-1)/2.5,2))*Math.exp(-Math.pow((c-3)/5,2))+.15*Math.sin(i*1.7));const st=.2+(r+c)*.05,u=E(P(t,st,st+.5));const lv=v*u;d.style.background=`rgb(${Math.round(51+204*lv)},${Math.round(50+150*lv)},${Math.round(56+5*lv)})`;d.style.transform=`scale(${.8+.2*u})`});put($('m62'),400,170,{ax:0});put($('l62'),1520,860,{ax:1})});
/* 64 镜面倒影 */
CUR=64;
add('镜面地面倒影','REFLECTIVE FLOOR',el=>{el.innerHTML=`<div class="a" id="sp64" style="width:1100px;height:1100px;border-radius:50%;background:radial-gradient(rgba(255,240,200,.18),transparent 60%)"></div><div class="a" id="fl64" style="width:1920px;height:400px;background:linear-gradient(#232226,#18171a)"></div><img class="a" id="b64" src="a/bag.png" style="height:600px"><img class="a" id="r64" src="a/bag.png" style="height:600px;transform-origin:50% 0;-webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.35),transparent 55%)"><div class="a" id="t64">${tag('素力高 · 金素','SOLID GOLD CLASSIC','on')}</div>`},
(t)=>{put($('fl64'),960,880);put($('sp64'),960,440,{o:E(P(t,0,1))});const y=lerp(700,0,E(P(t,0,1.2)));put($('b64'),960,380+0*y,{s:1,ex:`translateY(${-y*.0}px)`});const ry=lerp(.4,1,E(P(t,0,1.2)));put($('b64'),960,430,{o:env(t,0,.8).o});
 const r=$('r64');r.style.transform=`translate(${960-r.offsetWidth/2}px,1330px) scaleY(-1)`;r.style.opacity=env(t,.3,.8).o;put($('t64'),1320,300,{ax:0,o:env(t,1.2,.5).o})});
/* ================= framework ================= */
const stage=$('stage');fx.forEach((f,i)=>{const d=document.createElement('div');d.className='fx';d.id='fx'+i;stage.appendChild(d);f.build(d)});
// chrome
(function(){let s='';const m=40;[[m,m,1,1],[1920-m,m,-1,1],[m,1080-m,1,-1],[1920-m,1080-m,-1,-1]].forEach(([x,y,a,b])=>s+=`<path d="M${x} ${y+b*26} V${y} H${x+a*26}" stroke="rgba(255,255,255,.35)" stroke-width="1.5" fill="none"/>`);
 for(let y=200;y<=880;y+=20)s+=`<path d="M${m} ${y} H${m+(y%100?6:14)}" stroke="rgba(255,255,255,.22)" stroke-width="1"/>`;for(let x=600;x<=1320;x+=20)s+=`<path d="M${x} ${1080-m} V${1080-m-(x%100?6:12)}" stroke="rgba(255,255,255,.18)" stroke-width="1"/>`;$('chrome').innerHTML=s})();
$('tr').innerHTML='SOLID GOLD · MOTION LIBRARY<br><span style="color:#FFC83D">V3.0 · PREMIUM PRESETS</span>';
const TT=[0,1,2,3];
window.render=async function(t,f){
 pend.length=0;grain(f%12);$('bg').style.transform=`translate(${-14*t/90}px,${-4*t/90}px)`;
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
