// ===== 动效引擎：手工纸背景 + 场景容器 + 转场 + 纸卡片 =====
const C=x=>Math.max(0,Math.min(1,x)),P=(t,a,b)=>C((t-a)/(b-a));
const E=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2, O=x=>1-Math.pow(1-x,3), Q=x=>1-Math.pow(1-x,4);
const lerp=(a,b,u)=>a+(b-a)*u;const $=id=>document.getElementById(id);
const BLUE='#3D8FD6',CORAL='#EE7A5B',MINT='#6DBE9A',YEL='#E8B230',INK='#2B2A27',GRAY='#6E685C';
let T=0,DUR=60;const PEND=[];
function put(el,x,y,{s=1,o=1,b=0,ax=.5,ay=.5,r=0}={}){
 const w=el.offsetWidth||+el.getAttribute('width'),h=el.offsetHeight||+el.getAttribute('height');
 el.style.transform=`translate(${x-w*ax}px,${y-h*ay}px) rotate(${r}deg) scale(${s})`;el.style.transformOrigin=`${ax*100}% ${ay*100}%`;el.style.opacity=o;
 const f=(b>0.05?`blur(${b}px) `:'')+(o>0.003?(el.dataset.f||''):'');el.style.filter=f||'none';el.style.visibility=o<0.003?'hidden':'visible';}
function env(t,a,d,ex,exd=.45){const i=O(P(t,a,a+d)),x=ex?E(P(t,ex,ex+exd)):0;return{o:i*(1-x),b:12*(1-i)+10*x,k:i,x}}
// 纸卡片：reg=要显示的图像区域；life=呼吸感（推近/漂移/扫光）；tilt=轻微3D晃动；full=0..1 过渡到满屏无边
function card(el,cx,cy,w,h,reg,{o=1,b=0,R=26,ring=10,iw=1672,ih=941,life=1,tilt=0,full=0}={}){
 const sd=+(el.dataset.seed||(el.dataset.seed=String(Math.random()*6.28)));const L=life*(1-full);
 R=lerp(R,0,full);ring=lerp(ring,0,full);
 el.style.width=w+'px';el.style.height=h+'px';el.style.borderRadius=R+'px';
 const ry=tilt*L*2.6*Math.sin(T*.31+sd),rx=tilt*L*1.6*Math.cos(T*.27+sd);
 el.style.transform=`translate(${cx-w/2}px,${cy-h/2}px)`+(tilt&&L>0?` perspective(1600px) rotateY(${ry}deg) rotateX(${rx}deg)`:'');
 el.style.opacity=o;el.style.visibility=o<0.003?'hidden':'visible';
 el.style.boxShadow=`0 0 0 ${ring}px #FBFAF6, 0 ${4+ring}px ${8+ring}px rgba(80,65,40,${.10*(1-full)}), 0 ${18+ring*2}px ${40+ring*3}px rgba(80,65,40,${.16*(1-full)})`;
 el.style.filter=b>0.05?`blur(${b}px)`:'none';
 if(!el.querySelector('.sheen')){const d=document.createElement('div');d.className='sheen';d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.16) 50%,transparent 58%);background-size:320% 100%;mix-blend-mode:screen';el.appendChild(d)}
 const sh=el.querySelector('.sheen');sh.style.opacity=L;sh.style.backgroundPosition=`${(((T*0.11+sd)%1.6)/1.6)*-100+100}% 0`;
 const [x0,y0,x1,y1]=reg,s0=Math.max(w/(x1-x0),h/(y1-y0)),cxr=(x0+x1)/2,cyr=(y0+y1)/2;
 const s=s0*(1+L*(.035+.03*Math.sin(T*.21+sd))),dx=L*w*.012*Math.sin(T*.26+sd*2),dy=L*h*.012*Math.cos(T*.22+sd);
 el.querySelectorAll('img').forEach(im=>{im.style.width=iw*s+'px';im.style.height=ih*s+'px';im.style.transform=`translate(${w/2-cxr*s+dx}px,${h/2-cyr*s+dy}px)`});
 return {s,X:x=>cx+(x-cxr)*s+dx,Y:y=>cy+(y-cyr)*s+dy};}
// 首尾帧A1→A2：沿机关方向的柔边揭示（l/r/u/d/c=双开门/fade）
function pairMask(im,u,dir){const p=lerp(-20,120,E(u));let m='';
 if(u<=0){im.style.opacity=0;return}im.style.opacity=1;if(u>=1){im.style.webkitMaskImage='';return}
 if(dir==='fade'){im.style.opacity=E(u);im.style.webkitMaskImage='';return}
 if(dir==='c'){const q=lerp(0,62,E(u));m=`linear-gradient(90deg,transparent ${50-q}%,#000 ${50-q+12}%,#000 ${50+q-12}%,transparent ${50+q}%)`}
 else{const ang={l:270,r:90,u:0,d:180}[dir];m=`linear-gradient(${ang}deg,#000 ${p-20}%,transparent ${p}%)`}
 im.style.webkitMaskImage=m;}
// ===== 场景 =====
const SCN=[];
function scene(cfg,html){const el=document.createElement('div');el.className='sc';el.innerHTML=html||'';$('view').appendChild(el);cfg.el=el;cfg.q=s=>el.querySelector(s);SCN.push(cfg);return cfg}
function chipHTML(text,badge,color,cls='ch'){return `<div class="a chip ${cls}"><b style="background:${color}">${badge}</b>${text}</div>`}
function imgScene(c){
 const src1=c.src||`a/fr/${c.k}-A1.jpg`,src2=c.k&&!c.src&&c.pair!==false?`a/fr/${c.k}-A2.jpg`:null;
 const html=`<div class="card"><img src="${src1}">${src2?`<img class="i2" src="${src2}">`:''}</div>${c.title?`<div class="a ttl">${c.title}</div>`:''}${c.sub?`<div class="a mono sub">${c.sub}</div>`:''}<svg class="a ov" width="1920" height="1080"></svg>`+
  (c.chips||[]).map(ch=>chipHTML(ch[0],ch[1],ch[2])).join('')+(c.extra||'');
 c.draw=function(t,S){
  const iw=c.iw||1672,ih=c.ih||941;
  let W=c.w||(c.title?1200:1300),H=c.h||W*941/1672,cx=c.cx||960,cy=c.cy||(c.title?575:520);
  let full=0;
  if(c.fromFull){const u=E(P(t,S.t0+(c.fromFull.at||0),S.t0+(c.fromFull.at||0)+c.fromFull.d));full=1-u;}
  if(c.toFull){const u=E(P(t,c.toFull.at,c.toFull.at+c.toFull.d));full=Math.max(full,u);}
  if(full>0){W=lerp(W,1920,full);H=lerp(H,1080,full);cx=lerp(cx,960,full);cy=lerp(cy,540,full)}
  const kb=P(t,S.t0,S.t1);
  const M=card(S.q('.card'),cx,cy,W*(1+.03*kb*(1-full)),H*(1+.03*kb*(1-full)),c.reg||[0,0,iw,ih],{iw,ih,full,tilt:c.tilt??((c.marks||c.anchor)?0:1),life:c.life??1});
  if(src2&&c.pair){const pr=c.pair;pairMask(S.q('.i2'),P(t,pr.at,pr.at+(pr.d||1.1)),pr.dir||'l')}else if(src2)S.q('.i2').style.opacity=0;
  if(c.title){const te=env(t,S.t0+(c.tAt||.15),.6);put(S.q('.ttl'),960,(c.ttlY||110)-10*(1-te.k),{o:te.o*(1-full),b:te.b})}
  if(c.sub){const te=env(t,S.t0+.4,.6);put(S.q('.sub'),960,(c.ttlY||110)+62,{o:te.o*(1-full)})}
  const chs=S.el.querySelectorAll('.ch');(c.chips||[]).forEach((ch,j)=>{let x=ch[3],y=ch[4];if(ch[6]){x=M.X(ch[3]);y=M.Y(ch[4])}const e=env(t,ch[5],.45);put(chs[j],x,y,{o:e.o*(1-full),b:e.b,s:lerp(.88,1,e.k)})});
  let ov='';(c.marks||[]).forEach(m=>{const u=O(P(t,m.at,m.at+.6));if(u<=0)return;const x0=M.X(m.x0),y0=M.Y(m.y0),x1=M.X(m.x1),y1=M.Y(m.y1);
   ov+=`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" rx="22" fill="none" stroke="${m.color}" stroke-width="5" pathLength="100" stroke-dasharray="${100*u} 100" opacity="${1-full}"/>`});
  S.q('.ov').innerHTML=ov;S.M=M;if(c.after)c.after(t,S,M);};
 return scene(c,html);}
// ===== 转场：先出后进，不叠半透明 =====
const LEAD=.3,IN_D=.75,OUT_D=.6;
function pose(S,t){
 let tx=0,ty=0,s=1,ox=960,oy=540,a=1,b=0,ry=0,mask='',clip='';
 const soft=['fade','rise','zoomIn','none'].includes(S.inT),softO=['fade','sink','zoom','none'].includes(S.outT);
 const ui=S.inT==='none'?1:(soft?P(t,S.t0-.02,S.t0+.62):P(t,S.t0-LEAD,S.t0-LEAD+IN_D)),uo=softO?P(t,S.t1-.36,S.t1+(S.outT=='zoom'?.12:.02)):P(t,S.t1-LEAD,S.t1-LEAD+OUT_D);
 if(ui<1){const u=E(ui),o=Q(ui);switch(S.inT){
  case 'fade':a=o;s=lerp(.965,1,o);b=8*(1-o);break;
  case 'push':tx=1920*(1-u);break;
  case 'pushL':tx=-1920*(1-u);break;
  case 'up':ty=1080*(1-u);break;
  case 'rise':ty=120*(1-o);a=o;b=10*(1-o);break;
  case 'zoomIn':s=lerp(.8,1,o);a=C(ui*1.8);b=10*(1-o);break;
  case 'wipe':{const p=lerp(-15,115,u);mask=`linear-gradient(100deg,#000 ${p-15}%,transparent ${p}%)`;break}
  case 'iris':{const [fx,fy]=S.focus||[960,540];clip=`circle(${lerp(0,2300,Math.pow(ui,1.6))}px at ${fx}px ${fy}px)`;break}
  case 'flip':{const v=P(t,S.t0-LEAD+.3,S.t0-LEAD+.75);ry=-90*(1-E(v));a=v>0?1:0;s=lerp(.9,1,E(v));break}}}
 if(uo>0&&S.outT!=='none'){const u=E(uo);switch(S.outT){
  case 'fade':a*=1-u;s*=lerp(1,1.03,u);b+=8*u;break;
  case 'push':tx-=1920*u;break;
  case 'pushL':tx+=1920*u;break;
  case 'up':ty-=1080*u;break;
  case 'sink':s*=lerp(1,.9,u);a*=1-u;b+=10*u;break;
  case 'zoom':{const [fx,fy]=S.focus||[960,540];ox=fx;oy=fy;s*=lerp(1,3.4,Math.pow(uo,1.6));a*=1-P(uo,.45,1);b+=8*P(uo,.3,1);break}
  case 'wipe':{const v=P(t,S.t1-LEAD,S.t1-LEAD+IN_D);const p=lerp(-15,115,E(v));mask=`linear-gradient(100deg,transparent ${p-15}%,#000 ${p}%)`;if(v>=1)a=0;break}
  case 'iris':{const [fx,fy]=S.focusOut||S.focus||[960,540];const v=P(t,S.t1-LEAD,S.t1-LEAD+.45);clip=`circle(${lerp(2300,0,Math.pow(v,.7))}px at ${fx}px ${fy}px)`;s*=lerp(1,1.05,v);if(v>=1)a=0;break}
  case 'flip':{const v=P(t,S.t1-LEAD,S.t1-LEAD+.3);ry=90*E(v);s*=lerp(1,.9,E(v));if(v>=1)a=0;break}}}
 return {tx,ty,s,ox,oy,a,b,ry,mask,clip};}
const GLOBAL=[];// 每帧都执行的全局层（如阶段进度条）
window.render=async function(t,f){T=t;PEND.length=0;
 const p=t/DUR;
 $('paper').style.transform=`translate(${-30*p}px,${-10*p}px)`;
 $('dots').style.transform=$('dotsH').style.transform=`translate(${-40*p}px,${-14*p}px)`;
 $('key').style.transform=`translate(${-260+420*p}px,${-120+40*Math.sin(t*.3)}px)`;
 for(const S of SCN){
  const vis=t>=S.t0-LEAD-.01&&t<=S.t1-LEAD+Math.max(OUT_D,IN_D)+.02;
  if(!vis){S.el.style.display='none';continue}
  const q=pose(S,t);if(q.a<=0.002){S.el.style.display='none';continue}
  S.el.style.display='block';S.el.style.transformOrigin=`${q.ox}px ${q.oy}px`;
  S.el.style.transform=`translate(${q.tx}px,${q.ty}px)`+(q.ry?` perspective(1800px) rotateY(${q.ry}deg)`:'')+` scale(${q.s})`;
  S.el.style.opacity=q.a<1?q.a:'';S.el.style.filter=q.b>.1?`blur(${q.b}px)`:'';
  S.el.style.webkitMaskImage=q.mask||'';S.el.style.clipPath=q.clip||'';
  S.draw(t,S);
 }
 GLOBAL.forEach(g=>g(t));
 await Promise.all(PEND);
};
