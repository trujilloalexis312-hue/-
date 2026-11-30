// ===== 动效引擎 v3：多背景 + 转场库 + 3D 机位 + 口播自动定时 =====
const C=x=>Math.max(0,Math.min(1,x)),P=(t,a,b)=>C((t-a)/(b-a));
const E=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,O=x=>1-Math.pow(1-x,3),Q=x=>1-Math.pow(1-x,4);
const lerp=(a,b,u)=>a+(b-a)*u,$=id=>document.getElementById(id),W=1920,H=1080;
let T=0,DUR=10,FR=0;const PEND=[];
// ---------- 主题：深色背景用 acc，浅色背景用 accL ----------
const THEME={acc:'#FFC83D',accL:'#C98A00',onacc:'#111111'};
function theme(o){Object.assign(THEME,o)}
const TL=window.TL||{};                       // tl.js（align_vo.py 生成）：{S01:{t0,t1,text},...}
// ---------- 通用 ----------
function put(el,x,y,{s=1,o=1,b=0,ax=.5,ay=.5,r=0,ry=0,rx=0}={}){if(!el)return;
 const w=el.offsetWidth||+el.getAttribute('width'),h=el.offsetHeight||+el.getAttribute('height'),z=+(el.dataset.z||0);
 el.style.transform=`translate(${x-w*ax}px,${y-h*ay}px)`+(z?` translateZ(${z}px)`:'')+(rx||ry?` rotateX(${rx}deg) rotateY(${ry}deg)`:'')+` rotate(${r}deg) scale(${s})`;
 el.style.transformOrigin=`${ax*100}% ${ay*100}%`;el.style.opacity=o;
 const f=(b>0.05?`blur(${b}px) `:'')+(o>0.003?(el.dataset.f||''):'');el.style.filter=f||'none';el.style.visibility=o<0.003?'hidden':'visible';}
function env(t,a,d=.6,ex,exd=.45){const i=O(P(t,a,a+d)),x=ex!=null?E(P(t,ex,ex+exd)):0;return{o:i*(1-x),b:10*(1-i)+8*x,k:i,x}}
function count(t,a,d,v,dec=0){return (v*O(P(t,a,a+d))).toFixed(dec)}
// 图片卡片：reg=显示原图区域；life=推近/漂移/扫光；tilt=轻微 3D 晃动
function card(el,cx,cy,w,h,reg,{o=1,b=0,R=26,iw=1672,ih=941,life=1,tilt=0}={}){
 const sd=+(el.dataset.seed||(el.dataset.seed=String((cx*7+cy*13)%6.28)));const L=life;
 el.style.width=w+'px';el.style.height=h+'px';el.style.borderRadius=R+'px';
 const ry=tilt*L*2.6*Math.sin(T*.31+sd),rx=tilt*L*1.6*Math.cos(T*.27+sd),z=+(el.dataset.z||0);
 el.style.transform=`translate(${cx-w/2}px,${cy-h/2}px)`+(z?` translateZ(${z}px)`:'')+(tilt?` rotateY(${ry}deg) rotateX(${rx}deg)`:'');
 el.style.opacity=o;el.style.visibility=o<0.003?'hidden':'visible';el.style.filter=b>0.05?`blur(${b}px)`:'none';
 if(!el.querySelector('.sheen')){const d=document.createElement('div');d.className='sheen';d.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 42%,rgba(255,255,255,.14) 50%,transparent 58%);background-size:320% 100%;mix-blend-mode:screen';el.appendChild(d)}
 const sh=el.querySelector('.sheen');sh.style.opacity=L;sh.style.backgroundPosition=`${(((T*0.11+sd)%1.6)/1.6)*-100+100}% 0`;
 const [x0,y0,x1,y1]=reg,s0=Math.max(w/(x1-x0),h/(y1-y0)),cxr=(x0+x1)/2,cyr=(y0+y1)/2;
 const s=s0*(1+L*(.035+.03*Math.sin(T*.21+sd))),dx=L*w*.012*Math.sin(T*.26+sd*2),dy=L*h*.012*Math.cos(T*.22+sd);
 el.querySelectorAll('img').forEach(im=>{im.style.width=iw*s+'px';im.style.height=ih*s+'px';im.style.transform=`translate(${w/2-cxr*s+dx}px,${h/2-cyr*s+dy}px)`});
 return {s,X:x=>cx+(x-cxr)*s+dx,Y:y=>cy+(y-cyr)*s+dy};}
// 纸雕首尾帧 A1→A2 柔边揭示（l/r/u/d/c/fade）
function pairMask(im,u,dir){const p=lerp(-20,120,E(u));let m='';
 if(u<=0){im.style.opacity=0;return}im.style.opacity=1;if(u>=1){im.style.webkitMaskImage='';return}
 if(dir==='fade'){im.style.opacity=E(u);im.style.webkitMaskImage='';return}
 if(dir==='c'){const q=lerp(0,62,E(u));m=`linear-gradient(90deg,transparent ${50-q}%,#000 ${50-q+12}%,#000 ${50+q-12}%,transparent ${50+q}%)`}
 else{const ang={l:270,r:90,u:0,d:180}[dir];m=`linear-gradient(${ang}deg,#000 ${p-20}%,transparent ${p}%)`}
 im.style.webkitMaskImage=m;}
const titleHTML=(kick,text,cls='h1',id='ttl')=>`<div class="a ${id}" style="display:flex;flex-direction:column;gap:18px">${kick?`<div class="kick">${kick}</div>`:''}<div class="${cls}">${text}</div></div>`;
const chipHTML=(text,badge,cls='ch')=>`<div class="a chip ${cls}"><b>${badge}</b>${text}</div>`;
const kvHTML=rows=>rows.map(r=>`<div class="kv"><span>${r[0]}</span><span${r[2]?' class="acc"':''}>${r[1]}</span></div>`).join('');
// ---------- 背景库 ----------
const GRAIN=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),d=g.createImageData(256,256);let s=7;for(let i=0;i<d.data.length;i+=4){s=(s*16807)%2147483647;const v=s%256;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0);return c.toDataURL()})();
const TOK={
 dark:{ink:'#F4F4F2',sub:'rgba(244,244,242,.56)',line:'rgba(255,255,255,.16)',card:'rgba(255,255,255,.05)',cardb:'rgba(255,255,255,.12)',shadow:'0 30px 60px rgba(0,0,0,.45)'},
 light:{ink:'#1D1D1F',sub:'#6E6E73',line:'rgba(0,0,0,.12)',card:'#FFFFFF',cardb:'rgba(0,0,0,.06)',shadow:'0 2px 4px rgba(0,0,0,.04),0 24px 48px rgba(0,0,0,.09)'},
 acc:{ink:'#111111',sub:'rgba(0,0,0,.55)',line:'rgba(0,0,0,.18)',card:'rgba(255,255,255,.9)',cardb:'rgba(0,0,0,.06)',shadow:'0 24px 48px rgba(0,0,0,.14)'}};
const L_=(css)=>`<div style="position:absolute;inset:0;${css}"></div>`;
const GR=(o,blend='overlay')=>`<div class="grain" style="position:absolute;inset:-64px;background:url(${GRAIN});opacity:${o};mix-blend-mode:${blend}"></div>`;
const VIG=a=>L_(`background:radial-gradient(ellipse 75% 70% at 50% 45%,transparent 55%,rgba(0,0,0,${a}) 100%)`);
const gridCSS=(c,c2,s=80)=>`background-image:linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px),linear-gradient(${c2} 1px,transparent 1px),linear-gradient(90deg,${c2} 1px,transparent 1px);background-size:${s}px ${s}px,${s}px ${s}px,${s*5}px ${s*5}px,${s*5}px ${s*5}px;background-position:-1px -1px`;
const floor3d=(c,base,lightMode)=>`<div style="position:absolute;inset:0;perspective:900px;perspective-origin:50% 28%"><div class="fl" style="position:absolute;left:-2040px;top:-1620px;width:6000px;height:2800px;transform-origin:50% 100%;transform:rotateX(76deg);${gridCSS(c,c,120)}"></div></div>`+L_(`background:linear-gradient(180deg,${base} 0%,${base} 22%,transparent 62%)`)+L_(`background:radial-gradient(ellipse 50% 30% at 50% 30%,${lightMode?'rgba(255,255,255,.9)':'rgba(255,255,255,.07)'},transparent 70%)`);
const BG={
 black:{m:'dark',base:'#050505',html:()=>L_('background:radial-gradient(ellipse 60% 55% at 50% 0%,rgba(255,255,255,.075),transparent 70%)')+VIG(.6)+GR(.06)},
 gray:{m:'dark',base:'#26262A',html:()=>L_('background:linear-gradient(180deg,#36363A,#1E1E21)')+L_('background:radial-gradient(ellipse 55% 45% at 50% 30%,rgba(255,255,255,.06),transparent 70%)')+VIG(.45)+GR(.06)},
 dots:{m:'dark',base:'#2a292d',html:()=>`<div class="drift" style="position:absolute;inset:-128px;background-image:radial-gradient(#3c3b41 2.6px,transparent 3.2px);background-size:64px 64px"></div>`+VIG(.55)+GR(.06)},
 grid:{m:'dark',base:'#0B0B0D',html:()=>`<div class="drift" style="position:absolute;inset:-400px;${gridCSS('rgba(255,255,255,.045)','rgba(255,255,255,.08)')};-webkit-mask-image:radial-gradient(ellipse 55% 60% at 50% 50%,#000 30%,transparent 100%)"></div>`+VIG(.5)+GR(.05)},
 gridL:{m:'light',base:'#F4F4F2',html:()=>`<div class="drift" style="position:absolute;inset:-400px;${gridCSS('rgba(0,0,0,.05)','rgba(0,0,0,.085)')};-webkit-mask-image:radial-gradient(ellipse 55% 60% at 50% 50%,#000 30%,transparent 100%)"></div>`+GR(.04,'multiply')},
 white:{m:'light',base:'#F6F6F4',html:()=>L_('background:linear-gradient(180deg,#FBFBF9 0%,#F4F4F1 60%,#E7E7E3 100%)')+L_('background:radial-gradient(ellipse 50% 40% at 50% 38%,#fff,transparent 70%)')+GR(.035,'multiply')},
 light:{m:'light',base:'#E5E5E1',html:()=>L_('background:linear-gradient(180deg,#ECECE8,#D9D9D4)')+L_('background:radial-gradient(ellipse 50% 45% at 50% 35%,rgba(255,255,255,.7),transparent 70%)')+GR(.04,'multiply')},
 paper:{m:'light',base:'#F5F2EA',html:()=>`<div class="drift" style="position:absolute;inset:-100px;background:url(a/paper.jpg)"></div><div class="drift" style="position:absolute;inset:-80px;background-image:radial-gradient(circle at 48% 48%,rgba(110,100,80,.20) 1.3px,transparent 1.9px);background-size:44px 44px;-webkit-mask-image:radial-gradient(ellipse 60% 62% at 50% 48%,#000 30%,transparent 100%)"></div>`+L_('background:linear-gradient(180deg,transparent 62%,rgba(90,80,60,.06) 100%)')},
 aurora:{m:'dark',base:'#06070B',html:()=>['b1','b2','b3'].map(k=>`<div class="${k}" style="position:absolute;left:0;top:0;width:1400px;height:1100px;border-radius:50%"></div>`).join('')+VIG(.5)+GR(.07)},
 accent:{m:'acc',base:'ACC',html:()=>L_('background:radial-gradient(ellipse 60% 55% at 50% 40%,rgba(255,255,255,.28),transparent 70%)')+VIG(.18)+GR(.05)},
 grid3d:{m:'dark',base:'#060608',d3:1,html:()=>floor3d('rgba(255,255,255,.10)','#060608',0)+VIG(.5)+GR(.06)},
 grid3dL:{m:'light',base:'#F3F3F0',d3:1,html:()=>floor3d('rgba(0,0,0,.09)','#F3F3F0',1)+GR(.035,'multiply')},
 wave3d:{m:'dark',base:'#060608',d3:1,html:()=>`<canvas class="cv" width="1920" height="1080" style="position:absolute;inset:0"></canvas>`+VIG(.45)+GR(.06)},
 particles3d:{m:'dark',base:'#050507',d3:1,html:()=>`<canvas class="cv" width="1920" height="1080" style="position:absolute;inset:0"></canvas>`+VIG(.5)+GR(.06)},
};
const BG3D=Object.keys(BG).filter(k=>BG[k].d3);
let PTS=null;
function bgTick(S,t){const b=S.bgEl,k=S.bg,u=(t-S.t0);
 b.querySelectorAll('.drift').forEach(d=>d.style.transform=`translate(${-12*u}px,${-4*u}px)`);
 b.querySelectorAll('.grain').forEach(g=>g.style.transform=`translate(${-(FR*37%64)}px,${-(FR*53%64)}px)`);
 if(k==='aurora'){const cs=[THEME.acc,'#3D5AFE','#14B8A6'];['b1','b2','b3'].forEach((c,i)=>{const e=b.querySelector('.'+c);e.style.background=`radial-gradient(closest-side,${cs[i]}${['2E','26','1A'][i]},transparent)`;
  e.style.transform=`translate(${[-200,700,200][i]+180*Math.sin(t*.13+i*2)}px,${[-300,-100,300][i]+120*Math.cos(t*.11+i)}px)`})}
 if(k==='grid3d'||k==='grid3dL'){b.querySelector('.fl').style.backgroundPosition=`-1px ${(t*60)%120}px`}
 if(k==='wave3d'){const g=b.querySelector('.cv').getContext('2d');g.clearRect(0,0,W,H);
  for(let j=0;j<46;j++){const z=46-j,dz=z*60+200;g.beginPath();
   for(let i=0;i<=96;i++){const x=(i/96-.5)*5200,y=90*Math.sin(i*.17+t*.6+j*.35)*Math.cos(j*.13-t*.2)+60*Math.sin(i*.05-t*.3);
    const px=960+x*900/dz,py=560+(220-y)*900/dz;i?g.lineTo(px,py):g.moveTo(px,py)}
   g.strokeStyle=`rgba(255,255,255,${.04+.22*(1-z/46)})`;g.lineWidth=1.2;g.stroke()}}
 if(k==='particles3d'){if(!PTS){PTS=[];let s=3;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<1400;i++)PTS.push([r()*2-1,r()*2-1,r()*2-1,r()])}
  const g=b.querySelector('.cv').getContext('2d');g.clearRect(0,0,W,H);const a=t*.08,ca=Math.cos(a),sa=Math.sin(a);
  for(const p of PTS){const x=p[0]*1400,y=p[1]*800,z=p[2]*1400,xr=x*ca-z*sa,zr=x*sa+z*ca+1900;const k2=900/zr,px=960+xr*k2,py=540+y*k2;
   g.fillStyle=p[3]<.06?THEME.acc:`rgba(255,255,255,${C(1.6-zr/2200)*.8})`;g.beginPath();g.arc(px,py,Math.max(.4,2.2*k2),0,6.283);g.fill()}}
}
function setBG(S){const d=BG[S.bg]||BG.black,tk=TOK[d.m],acc=d.m==='light'?THEME.accL:(d.m==='acc'?'#111111':THEME.acc);
 const st=S.el.style;st.setProperty('--base',d.base==='ACC'?THEME.acc:d.base);for(const k in tk)st.setProperty('--'+k,tk[k]);st.setProperty('--acc',acc);st.setProperty('--onacc',d.m==='acc'?'#FFFFFF':THEME.onacc);
 S.bgEl.innerHTML=d.html();S.mode=d.m;}
// ---------- 场景 ----------
const SCN=[];
function scene(c,html=''){const el=document.createElement('div');el.className='sc';
 el.innerHTML=`<div class="bgl"></div><div class="cam"><div class="lay">${html}</div></div>`;$('view').appendChild(el);
 c.el=el;c.bgEl=el.querySelector('.bgl');c.camEl=el.querySelector('.cam');c.q=s=>el.querySelector(s);c.qa=s=>el.querySelectorAll(s);
 c.bg=c.bg||'black';c.cam=c.cam||'drift';
 el.querySelectorAll('[data-z]').forEach(e=>e.style.transform=`translateZ(${e.dataset.z}px)`);
 c.kt=(w,f=0)=>kwTime(c,w,f);SCN.push(c);return c}
// 关键词在口播里出现的时刻（相对本镜头起点）
function cueList(c){return c.cue?(Array.isArray(c.cue)?c.cue:[c.cue]):[]}
function kwTime(c,w,f){const cs=cueList(c).filter(k=>TL[k]);
 for(const k of cs){const e=TL[k],i=e.text.indexOf(w);if(i>=0){const n=e.text.length;return e.t0+(e.t1-e.t0)*((i+f*w.length)/n)-c.t0}}
 return (c.t1-c.t0)*.3;}
const CAM3D=['orbit','dolly','crane','roll'];
function camTf(S,t){const u=E(P(t,S.t0,S.t1)),k=S.cam;
 if(k==='none')return '';if(k==='drift')return `scale(${1+.03*u})`;
 if(k==='tilt')return `perspective(1800px) rotateX(${lerp(2.5,-1,u)}deg) rotateY(${lerp(-2.5,2.5,u)}deg) scale(${1+.035*u})`;
 if(k==='orbit')return `perspective(1800px) translateZ(${lerp(-140,0,u)}px) rotateX(${lerp(7,2,u)}deg) rotateY(${lerp(-16,10,u)}deg)`;
 if(k==='dolly')return `perspective(1800px) translateZ(${lerp(-520,0,O(P(t,S.t0,S.t0+Math.min(2.4,S.t1-S.t0))))}px) rotateX(${lerp(5,0,u)}deg)`;
 if(k==='crane')return `perspective(1800px) translateY(${lerp(90,0,u)}px) translateZ(${lerp(-220,0,u)}px) rotateX(${lerp(26,5,u)}deg)`;
 if(k==='roll')return `perspective(1800px) rotateZ(${lerp(-3,0,u)}deg) rotateY(${lerp(10,-5,u)}deg) translateZ(${lerp(-160,0,u)}px)`;
 return '';}
// ---------- 转场库（相邻不重复；3D 类计入 3D 比例） ----------
const TRD={cut:0,push:.7,cover:.75,wipe:.7,iris:.75,zoom:.7,cube:.9,flip:.8,door:.85,dolly:.85,blinds:.8,colorwipe:.9,slit:.7,dissolve:.45,shrink:.85};
const TR3D=['cube','flip','door','dolly'];
const TRFAM={push:'move',cover:'move',shrink:'move',wipe:'mask',iris:'mask',slit:'mask',blinds:'mask',colorwipe:'pack',cube:'3d',flip:'3d',door:'3d',dolly:'3d',zoom:'soft',dissolve:'soft',cut:'cut'};
const TRAUTO=['push','cube','iris','colorwipe','zoom','door','wipe','blinds','flip','cover','slit','dolly','shrink','dissolve'];
let RES=false;
function resolve(){if(RES)return;RES=true;const L=0.12;
 SCN.forEach(S=>{const cs=cueList(S).filter(k=>TL[k]);if(S.t0==null&&cs.length)S.t0=Math.max(0,TL[cs[0]].t0-L);if(cs.length)S.cueEnd=TL[cs[cs.length-1]].t1});
 SCN.forEach((S,i)=>{if(S.t0==null)S.t0=i?SCN[i-1].t0+(SCN[i-1].d||4):0});
 SCN.sort((a,b)=>a.t0-b.t0);if(SCN.length&&SCN[0].t0<.8)SCN[0].t0=0;
 SCN.forEach((S,i)=>{const n=SCN[i+1];if(S.t1==null)S.t1=n?n.t0:(S.cueEnd!=null?S.cueEnd+1.2:S.t0+(S.d||4));
  S.el.style.zIndex=i+1;setBG(S);});
 const used=[];SCN.forEach((S,i)=>{if(i===0){S.tr='none';return}
  if(!S.tr){S.tr=TRAUTO.find(k=>!used.slice(-4).includes(k)&&TRFAM[k]!==TRFAM[used[used.length-1]])||'push'}
  used.push(S.tr);S.trd=S.trd??TRD[S.tr]??.7;
  if(S.tr==='colorwipe'){const a=document.createElement('div'),b=document.createElement('div');a.style.cssText=`position:absolute;top:0;height:1080px;background:${THEME.acc}`;b.style.cssText='position:absolute;top:0;height:1080px;background:#0A0A0A';$('ovl').append(b,a);S.cw=[a,b]}});
 SCN.forEach(S=>S.is3D=!!(S.is3D||CAM3D.includes(S.cam)||BG[S.bg]?.d3));
 DUR=SCN.length?SCN[SCN.length-1].t1:DUR;}
function trStyle(kind,u,role,S){const st={};const e=E(u),fx=(S.focus||[960,540]);
 const sw=role==='in';switch(kind){
 case 'push':{const d=S.dir||'l',v={l:[1,0],r:[-1,0],u:[0,1],d:[0,-1]}[d],k=sw?1-e:-e,s=1-.04*Math.sin(Math.PI*u);st.tf=`translate(${v[0]*W*k}px,${v[1]*H*k}px) scale(${s})`;break}
 case 'cover':if(sw){st.tf=`translateX(${W*(1-e)}px)`;st.sh='-30px 0 80px rgba(0,0,0,.45)'}else{st.tf=`translateX(${-W*.3*e}px)`;st.f=`brightness(${1-.45*e})`}break;
 case 'wipe':if(sw){const p=lerp(-20,120,e);st.mask=`linear-gradient(100deg,#000 ${p-18}%,transparent ${p}%)`}break;
 case 'iris':if(sw)st.clip=`circle(${lerp(0,2300,Math.pow(e,1.15))}px at ${fx[0]}px ${fx[1]}px)`;else st.tf=`scale(${1+.06*e})`;break;
 case 'slit':if(sw){const q=50*(1-e);st.clip=`inset(${q}% 0 ${q}% 0)`}else{st.tf=`scale(${1-.05*e})`;st.f=`brightness(${1-.4*e})`}break;
 case 'zoom':if(sw){const v=O(P(u,.45,1));st.tf=`scale(${lerp(.86,1,v)})`;st.o=P(u,.5,.68);const bb=8*(1-P(u,.5,.8));if(bb>.1)st.f=`blur(${bb}px)`}
  else{st.org=`${fx[0]}px ${fx[1]}px`;st.tf=`scale(${lerp(1,2.6,Math.pow(u,1.7))})`;st.o=1-P(u,.42,.62);const bb=10*P(u,.3,.62);if(bb>.1)st.f=`blur(${bb}px)`}break;
 case 'dissolve':if(sw){st.o=e;if(u<1)st.f=`blur(${6*(1-e)}px)`}break;
 case 'cube':{st.org='960px 540px -960px';st.bf=1;const s=1-.12*Math.sin(Math.PI*u);st.tf=`scale(${s}) rotateY(${sw?90*(1-e):-90*e}deg)`;st.f=`brightness(${sw?.55+.45*e:1-.45*e})`;break}
 case 'flip':{st.bf=1;const s=1-.1*Math.sin(Math.PI*u);if(sw){const v=E(C(u*2-1));st.tf=`scale(${s}) rotateY(${90*(1-v)}deg)`;if(u<.5)st.o=0}else{const v=E(C(u*2));st.tf=`scale(${s}) rotateY(${-90*v}deg)`;if(u>=.5)st.o=0}break}
 case 'door':if(sw){st.org='0px 540px';st.tf=`rotateY(${80*(1-e)}deg)`;st.f=`brightness(${.6+.4*e})`}else{st.tf=`scale(${1-.06*e})`;st.f=`brightness(${1-.5*e})`}break;
 case 'dolly':if(sw){st.tf=`translateZ(${700*(1-O(u))}px)`;st.o=P(u,.35,.6)}else{st.tf=`translateZ(${-1100*e}px) rotateX(${6*u}deg)`;st.o=1-P(u,.55,.8)}break;
 case 'blinds':if(sw){const n=8,bw=W/n;let im=[],sz=[],ps=[];for(let i=0;i<n;i++){const h=E(C(u*1.7-i*.09));im.push('linear-gradient(#000,#000)');sz.push(`${bw+1}px ${H*h}px`);ps.push(`${i*bw}px 0px`)}
  st.mask=im.join(',');st.msz=sz.join(',');st.mps=ps.join(',')}break;
 case 'colorwipe':if(sw&&u<.5)st.o=0;break;
 case 'shrink':if(sw){st.tf=`scale(${lerp(1.08,1,e)})`;st.f=`brightness(${.6+.4*e})`}else{const a=E(P(u,0,.55)),b=Math.pow(P(u,.35,1),2);st.tf=`translateX(${-1300*b}px) scale(${lerp(1,.62,a)})`;st.rad=40*a;st.sh='0 40px 90px rgba(0,0,0,.5)';st.z=1}break;
 }return st}
function cwPanels(S,u){const [a,b]=S.cw;const seg=(v)=>v<.5?[0,W*E(v/.5)]:[W*E((v-.5)/.5),W];
 const A=seg(C(u)),B=seg(C(u+.07));
 const on=u>0&&u<1;[[a,A],[b,B]].forEach(([el,[x0,x1]])=>{el.style.display=on?'block':'none';el.style.left=x0+'px';el.style.width=Math.max(0,x1-x0)+'px'})}
// ---------- 渲染 ----------
window.render=async function(t,f){resolve();T=t;FR=f??Math.round(t*30);PEND.length=0;
 for(let i=0;i<SCN.length;i++){const S=SCN[i],nx=SCN[i+1];
  const a=S.t0-(S.trd||0)/2,b=nx?nx.t0+(nx.trd||0)/2:S.t1+1;
  if(S.cw)cwPanels(S,(t-(S.t0-S.trd/2))/S.trd);
  if(t<a||t>=b){S.el.style.display='none';continue}
  let st={};
  if(i>0&&S.trd>0&&t<S.t0+S.trd/2)st=trStyle(S.tr,C((t-a)/S.trd),'in',S);
  else if(nx&&nx.trd>0&&t>=nx.t0-nx.trd/2)st=trStyle(nx.tr,C((t-(nx.t0-nx.trd/2))/nx.trd),'out',nx);
  if(i>0&&S.tr==='cut'&&t<S.t0){S.el.style.display='none';continue}
  const es=S.el.style;es.display='block';es.transformOrigin=st.org||'960px 540px';es.transform=st.tf||'';es.opacity=st.o??'';es.filter=st.f||'';
  es.webkitMaskImage=st.mask||'';es.webkitMaskSize=st.msz||'';es.webkitMaskPosition=st.mps||'';es.webkitMaskRepeat=st.msz?'no-repeat':'';
  es.clipPath=st.clip||'';es.borderRadius=st.rad?st.rad+'px':'';es.boxShadow=st.sh||'';es.backfaceVisibility=st.bf?'hidden':'';es.zIndex=st.z?SCN.length+5:i+1;
  if(es.opacity==='0'){continue}
  bgTick(S,t);S.camEl.style.transform=camTf(S,t);
  if(S.draw)S.draw(t-S.t0,S);
 }
 await Promise.all(PEND);};
// ---------- 给脚本用的报告：时间轴 / 音效事件 ----------
window.REPORT=()=>{resolve();return{dur:DUR,scenes:SCN.map((S,i)=>({i,id:S.id||('#'+(i+1)),t0:+S.t0.toFixed(3),t1:+S.t1.toFixed(3),bg:S.bg,tr:S.tr,trd:S.trd||0,cam:S.cam,is3D:S.is3D,cue:cueList(S).join(',')}))}};
window.EVENTS=()=>{resolve();const ev=[];
 SCN.forEach((S,i)=>{if(i>0&&S.tr!=='none')ev.push({t:S.t0-(S.trd||0)/2,kind:'tr:'+S.tr,d:S.trd||0,dir:S.dir||'l'});
  (S.hero?(Array.isArray(S.hero[0])?S.hero:[S.hero]):[]).forEach(h=>{const at=typeof h[0]==='string'?S.kt(h[0]):h[0];ev.push({t:S.t0+at,kind:h[1],note:h[2]??null})})});
 return ev.sort((a,b)=>a.t-b.t)};
