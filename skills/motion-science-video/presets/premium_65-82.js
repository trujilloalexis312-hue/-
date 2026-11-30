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
const RC='border-radius:26px;overflow:hidden;border:1.5px solid rgba(255,255,255,.18);box-shadow:0 30px 60px rgba(0,0,0,.45)';
/* 65 区域描边高亮 */
CUR=65;
add('区域描边高亮','REGION OUTLINE · HATCH',el=>{el.innerHTML=`<div class="a" id="w65" style="width:1400px;height:788px;${RC}"><img id="i65" data-c="chick" data-n="180" style="width:100%;height:100%;object-fit:cover;filter:grayscale(1) brightness(.7) contrast(1.1)"><svg style="position:absolute;inset:0" width="1400" height="788"><defs><pattern id="h65" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="14" fill="rgba(255,200,61,.45)"/></pattern></defs><path id="p65" d="M380 240 L820 200 L900 470 L560 560 L330 470Z" fill="url(#h65)" stroke="${ACC}" stroke-width="3" stroke-dasharray="14 9"/><path id="q65" d="M860 330 L1080 260 H1240" stroke="${ACC}" stroke-width="1.5" fill="none"/><circle cx="860" cy="330" r="6" fill="${ACC}"/></svg></div><div class="a" id="t65">${tag('原切鸡胸肉处理区','RAW CUT ZONE','on')}</div><div class="a mi" id="m65">LAT 30.67°N · LNG 104.07°E · ZONE A-03</div>`},
(t)=>{put($('w65'),960,520,{s:1.04-.04*E(P(t,0,D))});vf($('i65'),t+2.5);const p=$('p65');p.setAttribute('pathLength',100);const u=E(P(t,.3,1.3));p.style.strokeDasharray=`${100*u} 100`;p.style.fillOpacity=E(P(t,1.1,1.6));$('q65').style.opacity=O(P(t,1.4,1.8));
 const e=env(t,1.6,.5);put($('t65'),960-700+1250,520-394+260,{ax:0,o:e.o,b:e.b});put($('m65'),260,960,{ax:0,o:env(t,.6,.5).o})});
/* 66 算式动画 */
CUR=66;
const EQ66=[['card','60','g / 天','DAILY'],['op','×'],['card','30','天','DAYS'],['op','='],['res','1.8','kg / 月','MONTHLY']];
add('算式动画','EQUATION BUILD',el=>{el.innerHTML=`<div class="a mi" id="m66">CALC · 一袋能吃多久（示意）</div><div class="a" id="w66" style="display:flex;align-items:center;gap:34px;white-space:nowrap">${EQ66.map((q,i)=>q[0]=='op'?`<span id="q66_${i}" class="cond" style="font-size:110px;font-weight:700;color:#9d9ca3">${q[1]}</span>`:`<div id="q66_${i}" style="padding:26px 40px;border-radius:999px;background:${q[0]=='res'?ACC:'#f2f2f2'};color:#1d1c20;display:flex;align-items:baseline;gap:10px"><span class="cond" style="font-size:110px;font-weight:800;line-height:1">${q[1]}</span><span style="font-size:32px;font-weight:800">${q[2]}</span></div>`).join('')}</div>`},
(t)=>{put($('w66'),960,520);put($('m66'),960,370,{o:env(t,.2,.5).o});EQ66.forEach((q,i)=>{const st=.2+i*.32,u=E(P(t,st,st+.45));const el=$('q66_'+i);el.style.opacity=u;el.style.transform=`translateY(${30*(1-u)}px) scale(${q[0]=='res'?(.7+.3*u+.06*Math.sin(Math.PI*P(t,st+.45,st+.8))):1})`})});
/* 67 文档荧光笔 */
CUR=67;
add('文档荧光笔高亮','DOCUMENT HIGHLIGHT',el=>{el.innerHTML=`<div class="a" id="w67" style="width:600px;height:844px;border-radius:12px;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5)"><img src="a/patent.png" style="width:100%;height:100%;object-fit:cover"><div id="h67" style="position:absolute;left:12%;top:30.2%;height:3.6%;background:rgba(255,200,61,.75);mix-blend-mode:multiply;width:0"></div></div><svg class="a" id="s67" width="1920" height="1080" fill="none" stroke="${ACC}" stroke-width="1.5"></svg><div class="a" id="t67">${tag('发明专利：一株粪肠球菌','PATENT · ZL2023','on')}</div>`},
(t)=>{const z=E(P(t,1.3,2.4));const s=lerp(1,1.9,z);$('w67').style.transformOrigin='45% 32%';put($('w67'),lerp(760,900,z),lerp(540,700,z),{s});$('h67').style.width=(76*E(P(t,.4,1.1)))+'%';
 $('s67').innerHTML=`<path d="M1060 330 L1200 260 H1300" opacity="${O(P(t,1.9,2.3))}"/>`;const e=env(t,2.0,.5);put($('t67'),1310,260,{ax:0,o:e.o,b:e.b})});
/* 68 主题色满屏 + 结果胶囊 */
CUR=68;
add('色块满屏 + 结果胶囊','COLOR TAKEOVER · RESULT PILL',el=>{el.innerHTML=`<div class="a" id="c68" style="width:100px;height:100px;border-radius:50%;background:${ACC}"></div><div class="a" id="e68" style="text-align:center;white-space:nowrap;color:#1d1c20"><div class="mono" style="font-size:22px;letter-spacing:4px">DAILY ENERGY · 按品牌喂食标准</div><div class="cond" style="font-size:64px;font-weight:700;margin-top:10px">普通粮 × 0.8 =</div></div><div class="a" id="p68" style="padding:24px 54px;border-radius:999px;background:#1d1c20;color:#fff;display:flex;align-items:baseline;gap:14px;white-space:nowrap"><span class="cond" style="font-size:150px;font-weight:800;line-height:1;color:${ACC}">-20%</span><span style="font-size:40px;font-weight:800">热量 / 天</span></div>`},
(t)=>{const u=E(P(t,.1,.9));put($('c68'),960,540,{s:u*25});put($('e68'),960,380,{o:env(t,.8,.5).o});const v=P(t,1.2,1.7);put($('p68'),960,600,{s:v>0?(.6+.4*E(v)+.08*Math.sin(Math.PI*P(t,1.7,2.0))):0,o:v>0?1:0})});
/* 69 成分拆解三联 */
CUR=69;
const I69=[['M-60 10 H60 Q52 60 0 64 Q-52 60 -60 10Z M-38 6 C-36 -16 -14 -24 0 -12 C14 -24 36 -16 38 6','脂肪','12%'],['M-46 -40 H46 V50 H-46Z M-30 -10 H30 M-30 14 H18','蛋白质','42%'],['M0 54 C-30 30 -64 6 -64 -22 C-64 -48 -36 -60 -18 -50 C-8 -44 -2 -36 0 -30 C2 -36 8 -44 18 -50 C36 -60 64 -48 64 -22 C64 6 30 30 0 54Z','鲜肉','80%']];
add('成分拆解三联','BREAKDOWN TRIO',el=>{el.innerHTML=I69.map((c,i)=>`<div class="a" id="k69_${i}" style="width:300px;text-align:center"><div style="position:relative;width:240px;height:240px;margin:0 auto;border-radius:50%;border:1.5px solid rgba(255,255,255,.25);background:#302f34"><svg width="240" height="240" style="position:absolute;inset:0"><g transform="translate(120 120)"><path class="ic69" d="${c[0]}" stroke="#f2f2f2" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></svg><div id="b69_${i}" style="position:absolute;right:6px;top:6px;width:60px;height:60px;border-radius:50%;background:${ACC};color:#1d1c20;font-weight:900;font-size:30px;line-height:60px">✓</div></div><div style="font-size:34px;font-weight:800;margin-top:20px">${c[1]}</div><div id="v69_${i}" style="display:inline-block;margin-top:14px;padding:8px 26px;border-radius:999px;background:#1d1c20;border:1.5px solid rgba(255,255,255,.2)"><span class="cond" style="font-size:56px;font-weight:800;color:${ACC}">${c[2]}</span></div></div>`).join('')},
(t)=>{document.querySelectorAll('.ic69').forEach((p,i)=>{p.setAttribute('pathLength',100);p.style.strokeDasharray=100;p.style.strokeDashoffset=100*(1-E(P(t,.3+i*.2,1.1+i*.2)))});I69.forEach((_,i)=>{put($('k69_'+i),560+i*400,540,{o:env(t,.1+i*.15,.4).o});const b=P(t,1.1+i*.2,1.35+i*.2);$('b69_'+i).style.transform=`scale(${b>0?(.5+.5*E(b)+.15*Math.sin(Math.PI*b)):0})`;$('v69_'+i).style.opacity=O(P(t,1.4+i*.2,1.8+i*.2))})});
/* 70 海量阵列 */
CUR=70;
add('海量阵列铺满','MASSIVE ARRAY · ZOOM OUT',el=>{el.innerHTML=`<canvas class="a" id="c70" width="1920" height="1080"></canvas><div class="a panel" id="p70" style="padding:14px 24px"><div class="mi" style="color:${ACC}">KIBBLES · 颗粒数</div><div class="cond" id="v70" style="font-size:80px;font-weight:800">1</div></div>`},
(t)=>{const c=$('c70').getContext('2d');c.clearRect(0,0,1920,1080);const z=Math.pow(22,E(P(t,.3,2.6)));const cell=420/z,r=cell*.36;const n=Math.ceil(1100/cell/2)+1;
 for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const x=960+i*cell,y=540+j*cell;if(x<-20||x>1940||y<-20||y>1100)continue;c.fillStyle=(i==0&&j==0)?ACC:'rgba(168,120,60,.85)';c.beginPath();c.ellipse(x,y,r,r*.82,.4,0,7);c.fill();if(r>8){c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=r*.08;c.stroke()}}
 const cnt=Math.round(Math.pow(Math.min(z,22)*1920/420,2)*.56);$('v70').textContent=Math.max(1,cnt).toLocaleString();put($('p70'),200,860,{ax:0})});
/* 71 中英双层大字 */
CUR=71;
add('中英双层大字标题','BILINGUAL TITLE STACK',el=>{el.innerHTML=`<div class="a" id="y71" style="width:1000px;height:1080px;background:${ACC}"></div><div class="a" id="c71" style="font-size:300px;font-weight:900;line-height:.95;color:#1d1c20;white-space:nowrap">低脂<br>配方</div><img class="a" id="b71" src="a/bag.png" style="height:640px;filter:drop-shadow(0 40px 50px rgba(0,0,0,.5))"><div class="a cond" id="e71" style="font-size:150px;font-weight:800;color:#fff;white-space:nowrap;text-shadow:0 6px 30px rgba(0,0,0,.35)">Low Fat Formula</div>`},
(t)=>{put($('y71'),lerp(-500,500,E(P(t,0,.6))),540);put($('c71'),140,540,{ax:0,o:1});$('c71').style.clipPath=`inset(0 ${100-100*E(P(t,.3,.9))}% 0 0)`;put($('b71'),1080,560,{s:.85+.15*E(P(t,.7,1.4)),o:O(P(t,.7,1.1))});const e=E(P(t,1.1,1.7));put($('e71'),lerp(1700,1000,e),720,{o:e})});
/* 73 同心圆描线 + 关键词 */
CUR=73;
add('同心圆描线 + 关键词','CONCENTRIC TRACKS',el=>{el.innerHTML=`<div class="a" id="d73" style="width:520px;height:520px;border-radius:50%;overflow:hidden;border:2px solid rgba(255,255,255,.3)"><img id="i73" data-c="kib" data-n="92" style="width:100%;height:100%;object-fit:cover;filter:grayscale(.3)"></div><svg class="a" id="s73" width="1920" height="1080" fill="none"></svg><div class="a" id="k73a" style="font-size:200px;font-weight:900;color:${ACC}">鲜</div><div class="a" id="k73b" style="font-size:200px;font-weight:900;color:${ACC}">肉</div>`},
(t)=>{put($('d73'),960,540,{r:t*12});vf($('i73'),t);let s='';for(let i=0;i<9;i++){const r=150+i*16,u=E(P(t,.3+i*.08,1.2+i*.08));s+=`<circle cx="960" cy="540" r="${r}" stroke="rgba(255,200,61,${.35+.07*i})" stroke-width="2" pathLength="100" stroke-dasharray="${78*u} 100" transform="rotate(${-90+i*20+t*30} 960 540)"/>`}$('s73').innerHTML=s;
 const e=E(P(t,1.2,1.7));put($('k73a'),lerp(800,560,e),540,{o:e});put($('k73b'),lerp(1120,1360,e),540,{o:e})});
/* 75 剖面示意图 + 粒子流动 */
CUR=75;
const PT75=Array.from({length:40},()=>({o:rnd(),y:(rnd()-.5)*70,s:.6+rnd()*.8}));
add('剖面示意图 + 粒子流动','CROSS-SECTION · FLOW',el=>{el.innerHTML=`<svg class="a" id="s75" width="1920" height="1080" fill="none"></svg><div class="a" id="l75a">${tag('益生菌','PROBIOTICS','on')}</div><div class="a" id="l75b">${tag('肠道屏障','GUT LINING')}</div><div class="a mi" id="m75">SCHEMATIC · 示意图</div>`},
(t)=>{const d=E(P(t,0,.9));let s=`<path d="M260 380 C600 330 1300 430 1660 380" stroke="#e8e8ea" stroke-width="3" pathLength="100" stroke-dasharray="${100*d} 100"/><path d="M260 700 C600 650 1300 750 1660 700" stroke="#e8e8ea" stroke-width="3" pathLength="100" stroke-dasharray="${100*d} 100"/>`;
 for(let x=300;x<1660;x+=60){const y=lerp(380,700,0)+0;s+=`<path d="M${x} ${383+Math.sin(x*.004)*20} q15 -40 30 0" stroke="rgba(255,255,255,${.35*d})" stroke-width="2"/><path d="M${x} ${697+Math.sin(x*.004)*20} q15 40 30 0" stroke="rgba(255,255,255,${.35*d})" stroke-width="2"/>`}
 s+=`<rect x="260" y="400" width="1400" height="280" fill="rgba(255,200,61,${.05*d})"/>`;PT75.forEach(p=>{const u=((t*.35*p.s+p.o)%1);const x=260+1400*u,y=540+p.y+Math.sin(u*12+p.o*6)*18;s+=`<circle cx="${x}" cy="${y}" r="${7*p.s}" fill="${ACC}" opacity="${C((t-.6)*2)}"/>`});$('s75').innerHTML=s;
 put($('l75a'),620,470,{o:env(t,1.0,.5).o});put($('l75b'),1300,320,{o:env(t,1.2,.5).o});put($('m75'),260,800,{ax:0,o:env(t,.4,.5).o})});
/* 76 曲线位移对比 */
CUR=76;
add('曲线位移对比','CURVE SHIFT',el=>{el.innerHTML=`<svg class="a" id="s76" width="1920" height="1080" fill="none"></svg><div class="a" id="l76a">${tag('普通粮','STANDARD')}</div><div class="a" id="l76b">${tag('低脂粮','LOW FAT','on')}</div><div class="a mi" id="m76">FAT INTAKE → WEIGHT · 示意</div>`},
(t)=>{const cv=(dx,dy)=>{let d='';for(let x=0;x<=1000;x+=10){const y=700-480/(1+Math.exp(-(x-380-dx)/70))+dy;d+=(x?'L':'M')+(460+x)+' '+y.toFixed(1)}return d};const sh=E(P(t,1.0,2.0));
 let s=`<path d="M460 720 H1480 M460 720 V200" stroke="rgba(255,255,255,.4)" stroke-width="1.5"/>`;for(let i=0;i<=10;i++)s+=`<path d="M${460+i*100} 720 V730" stroke="rgba(255,255,255,.4)"/>`;
 const u=E(P(t,.2,1.0));s+=`<path d="${cv(0,0)}" stroke="#9d9ca3" stroke-width="2.5" pathLength="100" stroke-dasharray="${100*u} 100"/><path d="${cv(220*sh,60*sh)}" stroke="${ACC}" stroke-width="3.5" opacity="${sh>0?1:0}"/><path d="M1060 200 V720" stroke="rgba(255,122,69,.7)" stroke-width="1.5" stroke-dasharray="6 8"/>`;
 if(sh>0)s+=`<path d="M${840} 420 H${840+200*sh}" stroke="${ACC}" stroke-width="2"/><path d="M${840+200*sh-12} 412 L${840+200*sh} 420 L${840+200*sh-12} 428" stroke="${ACC}" stroke-width="2"/>`;$('s76').innerHTML=s;
 put($('l76a'),760,300,{ax:0,o:env(t,.6,.4).o});put($('l76b'),1120,560,{ax:0,o:env(t,1.6,.4).o});put($('m76'),460,780,{ax:0})});
/* 77 柱体细分 */
CUR=77;
add('柱体细分','BAR SUBDIVIDE',el=>{el.innerHTML=`<div id="w77"></div><div class="a mi" id="m77">ONE BAG · 一袋分成多少份（示意）</div>`},
(t)=>{const levels=[1,2,4,8];const st=Math.min(3,Math.floor(P(t,.3,2.4)*4));const fr=(P(t,.3,2.4)*4)%1;let h='';levels.forEach((n,i)=>{const x=480+i*330,on=i<=st,grow=i<st?1:E(Math.min(1,fr*1.5));if(!on)return;for(let k=0;k<n;k++){const hh=520/n-6;h+=`<div style="position:absolute;left:${x-80}px;top:${260+k*(520/n)+(520/n)*(1-grow)}px;width:160px;height:${hh*grow}px;border-radius:8px;background:${i==3?ACC:`rgba(255,200,61,${.25+i*.15})`};opacity:${grow}"></div>`}
  h+=`<div class="cond" style="position:absolute;left:${x-80}px;width:160px;text-align:center;top:800px;font-size:48px;font-weight:800;color:${i==3?ACC:'#fff'};opacity:${grow}">×${n}</div>`});$('w77').innerHTML=h;put($('m77'),480-80,200,{ax:0})});
/* 80 左右分屏 */
CUR=80;
add('左右分屏对照','SPLIT SCREEN',el=>{el.innerHTML=`<div class="a" id="L80" style="width:960px;height:1080px;background:#252428;overflow:hidden"><img src="a/fat.png" style="position:absolute;height:600px;left:180px;top:300px;filter:grayscale(1) brightness(.7)"><div style="position:absolute;left:120px;top:190px"><div class="mi">BEFORE</div><div style="font-size:64px;font-weight:900;color:#9d9ca3">普通粮</div></div></div><div class="a" id="R80" style="width:960px;height:1080px;background:${ACC};overflow:hidden"><img src="a/slim.png" style="position:absolute;height:620px;left:270px;top:290px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.35))"><div style="position:absolute;left:120px;top:190px;color:#1d1c20"><div class="mono" style="font-size:15px;letter-spacing:3px">AFTER</div><div style="font-size:64px;font-weight:900">低脂高蛋白</div></div></div><div class="a" id="d80" style="width:6px;height:1080px;background:#fff"></div>`},
(t)=>{const u=E(P(t,.2,.9));put($('L80'),480-960*(1-u),540);put($('R80'),1440+960*(1-u),540);put($('d80'),960,540,{o:O(P(t,.8,1.1))})});
/* 81 散点 + 标签 */
CUR=81;
const SC81=Array.from({length:46},()=>({x:240+rnd()*1440,y:260+rnd()*560,w:(5+rnd()*7).toFixed(1)}));
add('散点分布 + 标签','SCATTER · LABELS',el=>{el.innerHTML=`<svg class="a" id="s81" width="1920" height="1080"></svg><div class="a panel" id="p81" style="padding:14px 24px"><div class="mi" style="color:#FF7A45">OVER 10 斤 · 超重</div><div class="cond" id="v81" style="font-size:72px;font-weight:800;color:#FF7A45">0</div></div><div class="a mi" id="m81">SAMPLE · 绝育猫体重分布（示意）</div>`},
(t)=>{let s='',over=0;SC81.forEach((p,i)=>{const st=.1+i*.025,u=E(P(t,st,st+.4));const w=+p.w*(1+.5*E(P(t,1.3,2.2))*((i%3)==0?1:.2));const hot=w>=10;if(hot&&u>0)over++;const col=hot?'#FF7A45':'rgba(255,255,255,.75)';s+=`<circle cx="${p.x}" cy="${p.y}" r="${7*u}" fill="${col}"/>`;if(u>.9)s+=`<text x="${p.x+12}" y="${p.y+5}" font-family="JBM" font-size="14" fill="${hot?'#FF7A45':'#9d9ca3'}">${w.toFixed(1)}</text>`});$('s81').innerHTML=s;$('v81').textContent=over;put($('p81'),1500,880,{ax:0});put($('m81'),240,880,{ax:0})});
/* 82 尺寸标注 */
CUR=82;
add('尺寸标注括号','DIMENSION CALLOUTS',el=>{el.innerHTML=`<img class="a" id="b82" src="a/bag.png" style="height:640px;filter:drop-shadow(0 30px 40px rgba(0,0,0,.5))"><svg class="a" id="s82" width="1920" height="1080" fill="none" stroke="${ACC}" stroke-width="2"></svg><div class="a" id="t82a">${tag('1.5 kg','NET WEIGHT','on')}</div><div class="a" id="t82b">${tag('约 25 天用量','≈ 60 G / DAY（示意）')}</div>`},
(t)=>{put($('b82'),860,560);const u=E(P(t,.4,1.2)),v=E(P(t,.8,1.6));const x1=700,x2=1030,y1=240,y2=880;
 $('s82').innerHTML=`<path d="M${x2+60} ${lerp(560,y1,u)} V${lerp(560,y2,u)} M${x2+48} ${y1} H${x2+72} M${x2+48} ${y2} H${x2+72}" opacity="${u>0?1:0}"/><path d="M${lerp(865,x1,v)} ${y2+50} H${lerp(865,x2,v)} M${x1} ${y2+38} V${y2+62} M${x2} ${y2+38} V${y2+62}" opacity="${v>0?1:0}"/>`;
 put($('t82a'),x2+90,560,{ax:0,o:env(t,1.2,.4).o});put($('t82b'),865,y2+110,{o:env(t,1.6,.4).o})});
/* ================= framework ================= */
const stage=$('stage');fx.forEach((f,i)=>{const d=document.createElement('div');d.className='fx';d.id='fx'+i;stage.appendChild(d);f.build(d)});
// chrome
(function(){let s='';const m=40;[[m,m,1,1],[1920-m,m,-1,1],[m,1080-m,1,-1],[1920-m,1080-m,-1,-1]].forEach(([x,y,a,b])=>s+=`<path d="M${x} ${y+b*26} V${y} H${x+a*26}" stroke="rgba(255,255,255,.35)" stroke-width="1.5" fill="none"/>`);
 for(let y=200;y<=880;y+=20)s+=`<path d="M${m} ${y} H${m+(y%100?6:14)}" stroke="rgba(255,255,255,.22)" stroke-width="1"/>`;for(let x=600;x<=1320;x+=20)s+=`<path d="M${x} ${1080-m} V${1080-m-(x%100?6:12)}" stroke="rgba(255,255,255,.18)" stroke-width="1"/>`;$('chrome').innerHTML=s})();
$('tr').innerHTML='SOLID GOLD · MOTION LIBRARY<br><span style="color:#FFC83D">V3.0 · PREMIUM PRESETS</span>';
const TT=[0,1,2,3];
window.render=async function(t,f){
 pend.length=0;grain(f%12);$('bg').style.transform=`translate(${-14*t/54}px,${-4*t/54}px)`;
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
