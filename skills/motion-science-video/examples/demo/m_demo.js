// 演示：低脂 ≠ 没营养（8 镜，按口播自动定时）
theme({acc:'#FFC83D',accL:'#C98A00'});
// 1 黑底 + dolly 推镜：问题
scene({cue:'S01',bg:'black',cam:'dolly',hero:['低在哪','chime'],draw(lt,S){
 const a=env(lt,.15,.7),b=env(lt,S.kt('到底'),.6);
 put(S.q('.ttl'),180,330-14*(1-a.k),{ax:0,ay:0,o:a.o,b:a.b});put(S.q('.q'),180,610-14*(1-b.k),{ax:0,ay:0,o:b.o,b:b.b});
 S.q('.hair').style.width=1100*E(P(lt,.5,1.6))+'px';put(S.q('.hair'),182,580,{ax:0,ay:0});
 const m=env(lt,.8,.6);put(S.q('.idx'),1740,330,{ax:1,ay:0,o:m.o});
}},titleHTML('LOW FAT · DECODED','猫粮上写的<span class="acc">低脂</span>','h0')+`<div class="a hair"></div><div class="a q h1">到底低在哪？</div><div class="a idx kick">01 / 05</div>`);
// 2 浅网格 + 横推：普通猫粮 18%
scene({cue:'S02',bg:'gridL',tr:'push',hero:['脂肪','count'],draw(lt,S){
 const k=S.kt('脂肪'),a=env(lt,.1,.6),n=env(lt,k-.1,.5);
 put(S.q('.ttl'),180,250,{ax:0,ay:0,o:a.o,b:a.b});
 S.q('.v').textContent=count(lt,k,1.2,18);put(S.q('.big'),180,420,{ax:0,ay:0,o:n.o,b:n.b});
 const g=E(P(lt,k,k+1.2));S.q('.fill').style.width=760*.6*g+'px';put(S.q('.bar'),1000,560,{ax:0,ay:.5,o:a.o});
 put(S.q('.tk'),1000,620,{ax:0,ay:0,o:a.o});
}},titleHTML('ORDINARY FOOD · FAT','普通猫粮的脂肪','h2')+
 `<div class="a big" style="display:flex;align-items:baseline"><span class="num v" style="font-size:300px">0</span><span class="num" style="font-size:150px">%</span></div>
  <div class="a bar" style="width:760px;height:14px;border-radius:7px;background:rgba(0,0,0,.07)"><div class="fill" style="height:14px;border-radius:7px;background:var(--ink)"></div></div>
  <div class="a tk kick" style="width:760px;display:flex;justify-content:space-between"><span>0</span><span>10</span><span>20</span><span>30%</span></div>`);
// 3 3D 地面网格 + 立方体转场 + 升降机位：降到 12%
scene({cue:'S03',bg:'grid3d',tr:'cube',cam:'crane',hero:['十二','hit'],draw(lt,S){
 const k=S.kt('十二'),p=env(lt,.1,.8),o=env(lt,S.kt('百分'),.5),n=env(lt,k-.15,.5);
 put(S.q('.bag'),560,470,{o:p.o,b:p.b,s:lerp(.92,1,p.k)});put(S.q('.sh'),560,790,{o:p.o*.9});
 put(S.q('.old'),1120,230,{ax:0,ay:0,o:o.o});S.q('.strike').style.width=230*E(P(lt,k-.3,k+.2))+'px';
 put(S.q('.new'),1110,380,{ax:0,ay:0,o:n.o,b:n.b,s:lerp(1.08,1,n.k)});put(S.q('.lab'),1120,700,{ax:0,ay:0,o:n.o});
}},`<div class="a sh" style="width:520px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.6),transparent 70%)" data-z="0"></div>
 <img class="a bag" src="a/bag.png" style="height:600px" data-z="40" data-f="drop-shadow(0 30px 40px rgba(0,0,0,.5))">
 <div class="a old" style="position:absolute"><span class="num" style="font-size:110px;color:var(--sub)">18%</span><div class="strike" style="position:absolute;left:0;top:52px;height:4px;background:var(--acc)"></div></div>
 <div class="a new num acc" style="font-size:320px" data-z="80">12%</div>
 <div class="a lab kick">FAT · 原生鲜肉粮</div>`);
// 4 白底 + 圆形展开：蛋白 42% 环
scene({cue:'S04',bg:'white',tr:'iris',focus:[1300,470],cam:'tilt',hero:['四十二','pop'],draw(lt,S){
 const k=S.kt('四十二'),a=env(lt,.1,.6),g=O(P(lt,.3,k+.3)),v=42*g,L=2*Math.PI*230;
 S.q('.arc').setAttribute('stroke-dasharray',`${L*v/100} ${L}`);S.q('.hn').textContent=v.toFixed(0);
 put(S.q('.g'),1300,470,{o:a.o,b:a.b});put(S.q('.ttl'),180,330,{ax:0,ay:0,o:a.o,b:a.b});
 const c=env(lt,S.kt('反而'),.5);put(S.q('.ch'),180,560,{ax:0,ay:0,o:c.o,b:c.b,s:lerp(.9,1,c.k)});
}},titleHTML('PROTEIN','但蛋白质<br>反而<span class="acc">更高</span>','h1')+chipHTML('比普通猫粮高','↑')+
 `<svg class="a g" width="560" height="560" viewBox="0 0 560 560"><circle cx="280" cy="280" r="268" fill="#fff" style="filter:drop-shadow(0 24px 40px rgba(0,0,0,.08))"/><circle cx="280" cy="280" r="230" fill="none" stroke="#EDEDEA" stroke-width="22"/><circle class="arc" cx="280" cy="280" r="230" fill="none" stroke="var(--acc)" stroke-width="22" stroke-linecap="round" stroke-dasharray="0 2000" transform="rotate(-90 280 280)"/><text x="280" y="330" text-anchor="middle" font-family="BC" font-weight="800" font-size="190" fill="#1D1D1F"><tspan class="hn">0</tspan><tspan font-size="90">%</tspan></text></svg>`);
// 5 极光 + 色块擦除 + 环绕机位（分层 Z）：鲜肉 80%
scene({cue:'S05',bg:'aurora',tr:'colorwipe',cam:'orbit',hero:['鲜肉','count'],draw(lt,S){
 const k=S.kt('鲜肉'),a=env(lt,.1,.6),n=Math.round(80*O(P(lt,k,k+1.4)));
 S.qa('.d').forEach((d,i)=>{d.style.background=i<n?'var(--acc)':'rgba(255,255,255,.12)'});
 put(S.q('.grid'),560,480,{o:a.o});put(S.q('.ttl'),1060,300,{ax:0,ay:0,o:a.o,b:a.b});
 S.q('.v').textContent=n;put(S.q('.big'),1060,420,{ax:0,ay:0,o:env(lt,k,.5).o});
}},`<div class="a grid" data-z="0" style="display:grid;grid-template-columns:repeat(10,40px);gap:16px">${Array.from({length:100},()=>'<div class="d" style="width:40px;height:40px;border-radius:50%"></div>').join('')}</div>`+
 titleHTML('FRESH MEAT','鲜肉含量','h2').replace('class="a ttl"','class="a ttl" data-z="90"')+
 `<div class="a big" data-z="180" style="display:flex;align-items:baseline"><span class="num v acc" style="font-size:300px">0</span><span class="num acc" style="font-size:150px">%</span></div>`);
// 6 灰底 + 开门转场：体外仿生消化实验（图片卡片呼吸）
scene({cue:'S06',bg:'gray',tr:'door',cam:'tilt',draw(lt,S){
 const a=env(lt,.05,.6);card(S.q('.card'),700,460,1000,563,[0,40,1672,900],{o:a.o,b:a.b});
 put(S.q('.ttl'),1270,360,{ax:0,ay:0,o:env(lt,.25,.6).o});put(S.q('.ch'),1270,560,{ax:0,ay:0,o:env(lt,.7,.5).o});
}},`<div class="card"><img src="a/V44-A2.jpg"></div>`+titleHTML('IN-VITRO DIGESTION','体外仿生<br>消化实验','h1')+chipHTML('江南大学 · 联合','◎'));
// 7 3D 波浪地形 + 推入：94.54%
scene({cue:'S07',bg:'wave3d',tr:'dolly',cam:'roll',hero:['九十四','hitbig'],draw(lt,S){
 const k=S.kt('九十四'),a=env(lt,.1,.6),v=94.54*O(P(lt,k-1.4,k+.2));
 S.q('.v').textContent=v.toFixed(2);put(S.q('.big'),960,420,{o:env(lt,k-1.5,.6).o});
 put(S.q('.ttl'),960,180,{ay:0,o:a.o,b:a.b});const c=env(lt,k+.6,.5);put(S.q('.ch'),960,700,{o:c.o,b:c.b});
}},`<div class="a ttl kick" style="text-align:center">SMALL INTESTINE · 4H · PROTEIN DIGESTIBILITY</div>
 <div class="a big" data-z="120" style="display:flex;align-items:baseline"><span class="num v" style="font-size:300px">0.00</span><span class="num acc" style="font-size:150px">%</span></div>`+chipHTML('小肠 4 小时 · 蛋白消化率','4h'));
// 8 主题色满屏 + 推进穿越：结论逐字
scene({cue:'S08',bg:'accent',tr:'zoom',hero:['不等于','chime'],draw(lt,S){
 S.qa('.c').forEach((c,i)=>{const u=E(P(lt,.15+i*.06,.65+i*.06));c.style.transform=`translateY(${110*(1-u)}%)`});
 put(S.q('.line'),960,480,{});put(S.q('.kick'),960,360,{o:env(lt,.1,.5).o});
 S.q('.ul').style.width=900*E(P(lt,S.kt('不等于'),S.kt('不等于')+.8))+'px';put(S.q('.ul'),510,580,{ax:0});
}},`<div class="a kick">CONCLUSION</div><div class="a line h0" style="display:flex">${[...'低脂，不等于没营养'].map(c=>`<span style="display:inline-block;overflow:hidden;height:1.15em"><span class="c" style="display:inline-block">${c}</span></span>`).join('')}</div><div class="a ul" style="height:6px;background:#111"></div>`);
