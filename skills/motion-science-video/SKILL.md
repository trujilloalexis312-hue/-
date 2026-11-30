---
name: motion-science-video
description: 动效科普视频 skill 3.0：把口播文案和配音做成横屏、无字幕、简约高级的动效科普/带货视频。14 种可切换背景（黑/白/灰/网格/纸/极光/3D 地面/3D 波浪/3D 粒子等）、14 种包装转场（自动不重复）、3D 机位保证 ≥30% 3D、配音自动逐句对齐画面并自动配音效混音、审美体检脚本、51 个精选预设。用户提到动效视频、科普动效、纸雕承接、分镜渲染、配音对画面时使用。
---

# 动效科普视频 skill 3.0

输入：口播文案 + 配音（可选剪映导出的 SRT），可选 AI 免抠图、纸雕视频/首尾帧、产品图、数据。
输出：1920×1080 / 30fps MP4（可直接带「配音 + 自动音效」混音，也单独给 sfx.wav 方便进剪映）。画面里不放字幕。

**3.0 相对 2.x 的变化**
1. **审美收紧到「简约高级」**：82 个预设删掉 31 个花哨的，剩 51 个（第十节）；默认去掉 HUD 角框/时间码/帧号这类装饰。
2. **背景系统**：14 种背景，每个镜头单独选，相邻不重复（第三节）。
3. **转场库**：14 种包装转场，自动轮换，相邻不重复（第四节）。
4. **3D ≥ 30%**：3D 机位、3D 背景、3D 转场，`lint3.py` 自动算比例（第五节）。
5. **音画自动匹配**：配音逐句对齐 → 镜头自动定时 → 关键词出现时刻驱动动画 → 按画面事件自动配音效并混音（第六节）。
6. 引擎 v3（engine3.js）用**镜头内相对时间**，配音改了只要重新对齐，镜头内动画不用改。

---

## 〇、开工第一步
1. 看用户给了什么：
   - `动效科普视频skill_v3.x.zip`：解压，用 engine/、scripts/、presets/、assets/（字体、纸纹、地图、three.js）。
   - 项目包（含《项目说明（新对话先读这个）.md》）：先读项目说明，用项目里的工程继续改。2.x 的纸雕项目继续用它自己的 engine.js，不要强行迁移。
   - 什么都没有：按第十四节把代码写成文件；字体用 npm 拉：
     `npm pack @fontsource/barlow-condensed @fontsource/jetbrains-mono` → 解包取 `barlow-condensed-latin-800-normal.woff2`、`jetbrains-mono-latin-400-normal.woff2` 放 fonts/。
2. 环境：Playwright + Chromium、ffmpeg、Pillow、numpy、scipy；中文字体 Noto Sans CJK SC。Chromium 已装就不要 `playwright install`。
3. 上传文件先复制到工作目录再改。
4. 建任务清单：对齐配音 → 分镜 → 写镜头 → lint → 预览网格 → 渲染 + 音效 → 联系表自查 → 交付 + 交接包。

## 一、用户的固定要求
- 横屏 16:9，**画面里不放字幕**。**底部 1/6（y > 900）留给剪映字幕**，不放文字、标签、特效（lint 会查）。
- **禁止抖动和回弹**；缓动只用 E（easeInOutCubic）、O（easeOutCubic）、Q（easeOutQuart）。
- **转场不能连续用同一个**；**3D 动效 ≥ 30%**；**背景要切换**（黑、白、灰、网格、3D 等），不能一直一个。
- 图片/视频卡片用圆角 26px；产品包装只用用户最新给的官方图。
- 书名号《》里不换行；多行文字不重叠（lint 会查）。
- 不加动态模糊、不加 BGM；用户说「不要确认」就直接做，「不用重新渲染」就只改文件。

## 二、「简约高级」审美标准（v3）
1. **一屏一个重点**：一个主信息（大字或大数字）+ 最多 2 个辅助元素（小标签、说明、图）。每屏 3–4 层，不再堆 4–6 层装饰。
2. **留白 ≥ 40%**，构图不对称（主信息常放左 1/3 或右 1/3，起点 x=180）。
3. **字号只用 4 级**：h0 112px（结论/大标题）、h1 72px、h2 48px、kick 18px 等宽大写英文小标题；大数字 Barlow Condensed 300px 级。
4. **颜色只用三个**：ink（主字）、sub（灰字）、acc（唯一点缀色）。深色背景 acc=THEME.acc，浅色背景自动换 THEME.accL（深一档，黄色在白底才看得清）。
5. **细节**：线 1.5px；卡片 hairline 边框 + 柔和投影；标签用 chip。
6. **画面要活但克制**：机位缓慢推近/环绕，数字计数，图片卡片缓慢推近漂移 + 淡扫光。
7. **禁用清单（显得廉价）**：金色粒子/亮片、镜头光斑漏光、霓虹发光字、RGB 故障字、放射线/太阳光芒、印章、星座连线、打字机终端、LED 点阵、数据雨、墨水晕染、警戒胶带字带、塑料 3D 胶囊、玻璃球、挤出 3D 金字、复古显像管、HUD 准星框、雷达扫描、满屏时间码角框。

## 三、背景系统（每个镜头 `bg:'…'`）
| 名称 | 明暗 | 样子 | 适合 |
|---|---|---|---|
| black | 暗 | 纯黑 + 顶部柔光 + 颗粒 | 开场提问、高级感揭晓 |
| gray | 暗 | 深灰渐变 + 柔光 | 实拍/图片卡片 |
| dots | 暗 | 深灰点阵（2.x 经典） | 数据说明 |
| grid | 暗 | 黑底细网格，中心淡出 | 图表、对比 |
| gridL | 亮 | 白底细网格 | 数据、步骤 |
| white | 亮 | 摄影棚白 + 地面渐变 | 产品、环形图 |
| light | 亮 | 浅灰棚拍 | 产品细节、清单 |
| paper | 亮 | 手工纸 + 压印点阵 | 承接纸雕段 |
| aurora | 暗 | 深色底 + 慢速流动的柔和色团 | 情绪、章节、鲜肉/成分 |
| accent | 主题色 | 满屏主题色 | 结论、核心卖点（每片最多 1–2 次） |
| grid3d | 暗·3D | 透视地面网格，向镜头移动 | 产品亮相、大数字 |
| grid3dL | 亮·3D | 白色透视地面网格 | 产品、科技感步骤 |
| wave3d | 暗·3D | 3D 波浪地形线 | 关键数字、原理 |
| particles3d | 暗·3D | 3D 旋转粒子空间 | 开场、章节、数据规模 |

规则：相邻镜头背景不同；不要连续 3 个同一背景；一条片子至少用 min(4, 镜头数/2) 种；**明暗交替**是节奏（暗-亮-暗-亮…），不要一路黑。

## 四、转场库（每个镜头 `tr:'…'`，作用在「上一镜 → 本镜」）
| 名称 | 类别 | 3D | 时长 | 效果 | 适合 |
|---|---|---|---|---|---|
| push | 移动 | | .7 | 整屏横推（dir:l/r/u/d） | 并列信息 |
| cover | 移动 | | .75 | 新画面盖上来，旧画面后退变暗 | 递进 |
| shrink | 移动 | | .85 | 旧画面缩成卡片甩走 | 话题收束 |
| wipe | 遮罩 | | .7 | 斜向柔边擦除 | 转折 |
| iris | 遮罩 | | .75 | 从 focus 点圆形展开 | 从某物体展开细节 |
| slit | 遮罩 | | .7 | 中间横缝打开 | 揭晓 |
| blinds | 遮罩 | | .8 | 8 条竖条依次落下 | 清单、多项 |
| colorwipe | 包装 | | .9 | 主题色 + 黑两层色块扫过 | 章节切换、重点 |
| cube | 3D | ● | .9 | 立方体旋转 | 前后对比、换角度 |
| flip | 3D | ● | .8 | 卡片翻面 | 揭晓答案 |
| door | 3D | ● | .85 | 绕左边翻页进入 | 进入资料/实验 |
| dolly | 3D | ● | .85 | 旧画面退向深处，新画面从前方落位 | 进入关键数字 |
| zoom | 柔和 | | .7 | 推进穿越（focus 点放大） | 因果、局部放大 |
| dissolve | 柔和 | | .45 | 短暂柔化叠化 | 情绪段落 |
| cut | 硬切 | | 0 | 硬切 | 强节奏、对点 |

规则：**相邻不同**（ERROR）；前 3 个里用过的尽量不用；同一类别（移动/遮罩/柔和）不连用。不写 `tr` 时引擎按 push→cube→iris→colorwipe→zoom→door→wipe→blinds→flip→cover→slit→dolly→shrink→dissolve 自动轮换并避开最近 4 个。

## 五、3D ≥ 30%
- **3D 机位** `cam:`：orbit（环绕 + 分层视差）、dolly（从深处推近）、crane（俯视升到正面）、roll（侧倾推近）。普通：drift（缓推，默认）、tilt（±2.5° 轻倾，不算 3D）、none。
- **分层**：元素加 `data-z="120"`，在 3D 机位下会有真实视差（数字放前、图在中、网格在后）。
- **3D 背景**：grid3d、grid3dL、wave3d、particles3d。
- **3D 转场**：cube、flip、door、dolly。
- **计算**：3D 镜头时长 + 非 3D 镜头上的 3D 转场时长，占总时长 ≥ 30%（lint 报 ERROR），> 60% 提醒偏花。经验：每 3 个镜头 1 个 3D 机位或 3D 背景，再穿插 1–2 个 3D 转场。

## 六、音画自动匹配
1. **对齐配音**：`python3 align_vo.py 文案.txt 配音.wav [--srt 剪映字幕.srt] --out 工程目录`
   - 三档：**SRT**（让用户在剪映里「识别字幕」后导出 .srt，最准）> **Whisper**（环境能装 faster-whisper 且能下模型时）> **静音检测 + 字数比例**（纯离线，句间停顿清楚时误差通常 < 0.1s）。
   - 自动分句（句号/问号/叹号/分号/换行，超过 26 字在逗号处再切），输出 `tl.js`（S01…）和 `tl.csv`（给用户核对）。
   - 还没配音时：不写 cue，用 `t0`/`d` 按 4.3 字/秒估，配音到了再对齐。
2. **镜头绑句子**：`scene({cue:'S03',…})` 或 `cue:['S06','S07']`。引擎自动算起止：画面比声音**提前 0.12s**，每镜延续到下一镜开始，最后一镜在配音结束后再留 1.2s。第一镜从 0 秒开始。
3. **关键词对点**：在 draw 里用 `S.kt('十二')` 拿到「十二」被说出的时刻（镜头内相对秒），元素就在那一刻出场/计数落定：`env(lt,S.kt('十二')-.15,.5)`。
4. **主角音**：每镜最多一个 `hero:['关键词','hit']`（或 `[秒数,'pop']`）。可选：hit、hitbig（上扬 + 重击，最关键数字）、chime、pop、tick、blip、sonar、shimmer、riser、count（计数滴答 + 落定钟声）、marker。
5. **自动音效**：`python3 sfx_auto.py mX.html out/sfx.wav --vo 配音.wav --mix out/mix.wav`
   - 每个转场按类型自动配：横推/盖入 = 声像移动的 whoosh；擦除/遮罩 = swish；圆形展开 = 反向吸气 + 轻钟声；推进/dolly = 低沉 whoosh + 落地冲击；3D 翻转 = whoosh + 机械落定声；色块擦除 = 两声 swish；叠化 = 空气声；硬切 = tick。
   - 带音高的声音按 A 小调五声音阶依次上行；全部进同一个混响；母带后 loudnorm 到 -18 LUFS。
   - 混音：配音 -16 LUFS；音效先降 13dB，再被人声 sidechain 压低（人声说话时音效自动让位），最后限幅。
6. **出片**：`python3 render3.py mX.html out/成片.mp4 --jobs 2 --audio out/mix.wav`。同时把 out/sfx.wav 交给用户，方便在剪映里单独调音效音量。

## 七、镜头 API（engine3.js）
```js
theme({acc:'#FFC83D',accL:'#C98A00'});           // 项目主题色（深底 acc / 浅底 accL）
scene({cue:'S02',bg:'gridL',tr:'push',dir:'l',cam:'drift',focus:[x,y],hero:['脂肪','count'],
  draw(lt,S){ /* lt=镜头内秒数；S.q/S.qa 选元素；S.kt('词') 关键词时刻 */ }}, html);
```
- 显式时间：`t0`（绝对秒）、`t1`、`d`（无 cue 时的时长）、`trd`（改转场时长）、`is3D:true`（自定义 3D 内容）。
- 工具：`env(lt,出现,时长[,退场])→{o,b,k}`；`put(el,x,y,{s,o,b,ax,ay,r,rx,ry})`（保留 data-z、data-f）；`count(lt,起,时长,值,小数位)`；`card(el,cx,cy,w,h,区域,{life,tilt,R})` 图片卡片呼吸感；`pairMask(img,u,dir)` 纸雕 A1→A2；`titleHTML(kick,text,'h1')`、`chipHTML(text,徽标)`、`kvHTML(rows)`。
- CSS 类：kick、h0、h1、h2、p、num、acc、hair、chip、panel、kv、card；颜色全部用 var(--ink/--sub/--acc/--line/--card)，换背景自动适配明暗。
- 入场统一写法：`const e=env(lt,at,.6);put(el,x,y-14*(1-e.k),{o:e.o,b:e.b})`（上移 14px + 去模糊淡入）。

## 八、流程
1. 对齐：`align_vo.py` → 看 tl.csv。
2. 分镜表：句子 | 画面 | 背景 | 转场 | 机位 | 3D | 主角音 | 素材。先排背景明暗节奏和 3D 位置，再填内容。
3. 写 mX.js → `bash build3.sh mX` → `python3 lint3.py mX.html`（ERROR 必须改）。
4. `python3 preview3.py mX.html grid.jpg`：每镜 3 帧 + 每个转场中点，红线是 y=900。**用 Read 看图**：重叠、出界、空画面、字太小。
5. `sfx_auto.py` → `render3.py --audio`。
6. 联系表：`ffmpeg -i 成片.mp4 -vf "fps=25/时长,scale=384:-1,tile=5x5" -frames:v 1 sheet.jpg`，看一遍。
7. 交付：>30MB 压 crf 22–23；附「时间 | 口播 | 画面」表、sfx.wav、第十三节提醒，打交接包。

## 九、渲染原理和坑
- 每帧状态只由 t 计算；Playwright 截图 → ffmpeg。render3 按整帧切块并行，块文件用临时名，成功才改名；concat 用 -c copy。
- 2 核机器 `--jobs 2`；30 秒 ≈ 7 分钟。只改一个镜头时用 `--from --to` 渲那段再拼接。
- 3D：.cam 里自带 perspective；场景容器的 opacity/filter 会压平 3D，所以只在转场瞬间用。
- WebGL / three.js 可用（软件渲染），需 `preserveDrawingBuffer:true`。
- put 会覆盖 opacity/filter：要保留的滤镜写 `data-f`。filter 为空必须写 'none'。先 card() 再 put() 外层。
- 模板字符串反引号要配对，写完 `node --check`；预览看 `ERR` 输出。
- 遮罩逐字上升时，外层 span 的高度用 em，**字号要写在外层**，否则字会被裁掉。
- 衔接纸雕视频：抽真正的最后一帧（`ffprobe -count_frames` 得 N，`select=eq(n\,N-1)`），接缝用 seam_check.py，差值 < 3。

## 十、精选预设库（51 个，深灰信息图风，代码在 zip 的 presets/，编号沿用 2.x）
**保留**：01 逐字遮罩上升 · 02 遮罩擦出+下划线 · 03 拆块重组数字 · 04 3D 卡片翻转 · 05 3D 倾斜景深视差 · 06 扫光+引线标注 · 07 点阵波纹 · 08 节点连线 · 09 多重圆环 · 10 图标描边 · 18 缩写展开 · 19 世界地图飞线 · 20 流程节点 · 21 大字压底+主体让位 · 24 中国地图路径 · 26 翻牌表格 · 32 声波时间轴 · 36 流场线 · 37 3D 粒子环 · 40 3D 卡片阵列 · 42 扫描线显字 · 45 数字滚轮 · 46 条形图排序 · 47 环形图 · 48 雷达图 · 49 时间轴 · 50 等距 3D 方块 · 51 山脊波线 · 52 百点比例 · 54 穿越字母 · 55 对比滑块 · 56 卡片堆叠 · 57 环绕文字 · 59 网格波动 · 61 3D 翻页钟 · 62 热力图 · 64 镜面倒影 · 65 区域描边 · 66 算式胶囊 · 67 文档荧光笔 · 68 主题色满屏+结果胶囊 · 69 成分三联 · 70 海量阵列 · 71 中英双层大字 · 73 同心圆+关键词 · 75 剖面粒子流 · 76 曲线对比 · 77 柱体细分 · 80 左右分屏 · 81 散点分布 · 82 尺寸标注
**3D 类**：04、05、37、40、50、54、56、61、64。
**已删除（不够简约高级，不要再做）**：11 形状变形、12 粒子汇聚、13 粒子爆散、14 漏光光斑、15 3D 胶囊、16 液体填充、17 前景光斑、22 对讲字幕（违反无字幕）、23 LED 点阵、25 HUD 档案、27 雷达扫描、28 霓虹字、29 平行线换场、30 圆形放大镜、31 印章、33 双色调、34 异形窗框、35 流体渐变、38 挤出金字、39 玻璃球、41 隧道、43 故障字、44 打字机、53 体积光放射、58 胶带字带、60 星座连线、63 墨水晕染、72 数据雨、74 放射线托底、78 速度线、79 显像管。
预设是深灰主题写法（`add(名,英文,build,run)`），用到 v3 片子里时改成 scene() 写法，颜色换成 var(--ink/--acc)，背景交给 bg。

## 十一、手工纸主题（承接 AI 纸雕动画）
- 动效段用 `bg:'paper'`（需要 a/paper.jpg），配色跟项目视觉母版，例：天蓝 #3D8FD6、珊瑚红 #EE7A5B、明黄 #E8B230、薄荷绿 #6DBE9A、文字 #2B2A27 —— 用 `theme({acc:'#3D8FD6',accL:'#3D8FD6'})`。
- 纸雕段与动效段交替时，纸主题镜头之间也要穿插 white / light / gridL / grid3dL 保持背景变化，但不要突然跳到纯黑。
- 首尾衔接：第一镜用上一条视频的真实尾帧满屏 → 缩成卡片；最后一镜放大到下一条视频首帧满屏（2.x 的 fromFull/toFull 写法在 templates/paper_engine/）。
- 纸雕首尾帧 A1→A2 用 pairMask 按机关方向揭示（l/r/u/d/c/fade）。不要自己用 SVG 画角色。

## 十二、素材提示词
- 写实猫：先生成一张基准图，之后每张都上传它当参考；写清花色分布、眼色、胖瘦、尾巴位置（最保险「尾巴藏在身后」）、透明背景 PNG、无文字。
- 图生视频（小云雀等）：16:9、5 秒、低运动幅度，结尾加「镜头平稳，动作自然缓慢，保持长相花色不变，不要出现文字」；要叠数字的镜头写「镜头完全固定」。
- 批量生图：一张一文件按编号命名、统一风格前缀、角色身份锚点与可变字段分开、写明尺寸、不要文字，模板见 templates/batch_image_prompt_example.md。

## 十三、交付提醒 + 交接包
- 包装数字与文案一致；功效宣称和广告法风险；研究数据标出处，示意数据标「示意」；文案数据先和白皮书核对，不一致列出来；「内部资料」素材先确认能否公开。
- 交接包 `项目名_动效项目.zip`：项目说明（新对话先读这个）.md + 工程/（engine3.js head3.html mX.js tl.js 配音 out/sfx.wav fonts/ a/）+ 参考/（原文、分镜表、tl.csv、联系表）。项目说明写：怎么继续用、结构表、每镜 cue/背景/转场/机位、设计规范、命令、待确认事项。

## 十四、代码（没有 zip 时原样写成文件）

**head3.html**
```html
<html><head><meta charset="utf-8"><style>
@font-face{font-family:JBM;src:url(fonts/jetbrains-mono-latin-400-normal.woff2)}
@font-face{font-family:BC;font-weight:800;src:url(fonts/barlow-condensed-latin-800-normal.woff2)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1920px;height:1080px;overflow:hidden;background:#000;font-family:"Noto Sans CJK SC";-webkit-font-smoothing:antialiased}
#view{position:absolute;inset:0;perspective:2400px;perspective-origin:50% 50%;overflow:hidden}
.sc{position:absolute;left:0;top:0;width:1920px;height:1080px;display:none;overflow:hidden;color:var(--ink);background:var(--base)}
.bgl{position:absolute;inset:0;overflow:hidden}
.cam{position:absolute;inset:0;transform-style:preserve-3d;transform-origin:960px 540px}
.lay{position:absolute;inset:0;transform-style:preserve-3d}
.a{position:absolute;left:0;top:0;transform-origin:50% 50%;white-space:nowrap}
.kick{font-family:JBM;font-size:18px;letter-spacing:4px;text-transform:uppercase;color:var(--sub)}
.h0{font-size:112px;font-weight:900;line-height:1;letter-spacing:-1px}
.h1{font-size:72px;font-weight:900;line-height:1.05}
.h2{font-size:48px;font-weight:800;line-height:1.15}
.p{font-size:32px;font-weight:500;color:var(--sub)}
.num{font-family:BC;font-weight:800;line-height:.88;letter-spacing:-1px}
.acc{color:var(--acc)}
.hair{height:1.5px;background:var(--line)}
.chip{display:flex;align-items:center;gap:14px;height:64px;padding:0 26px 0 14px;border-radius:32px;background:var(--card);border:1.5px solid var(--cardb);box-shadow:var(--shadow);font-size:28px;font-weight:700}
.chip b{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:800 22px BC;color:var(--onacc);background:var(--acc);flex:none}
.panel{background:var(--card);border:1.5px solid var(--cardb);border-radius:22px;box-shadow:var(--shadow);padding:26px 30px}
.kv{display:flex;justify-content:space-between;gap:40px;font-family:JBM;font-size:20px;line-height:2}.kv span:first-child{color:var(--sub)}
.card{position:absolute;left:0;top:0;overflow:hidden;border-radius:26px;background:#111;border:1.5px solid var(--cardb);box-shadow:var(--shadow)}
.card img{position:absolute;left:0;top:0;display:block;max-width:none}
svg{overflow:visible}
#ovl{position:absolute;inset:0;pointer-events:none;z-index:9999}
</style></head><body>
<div id="view"></div><div id="ovl"></div>
<script src="tl.js"></script><script src="engine3.js"></script>
```

**engine3.js**
```js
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
```

**build3.sh**
```bash
#!/bin/bash
# 用法：bash build3.sh m1 m2 …  → 用 head3.html + mX.js 生成 mX.html
cd "$(dirname "$0")";for m in "$@";do (cat head3.html;echo "<script src=\"$m.js\"></script></body></html>")>$m.html;done;echo done
```

**align_vo.py**
```python
# 口播对齐：把文案逐句对到配音时间，生成 tl.js / tl.csv
# 用法：python3 align_vo.py 文案.txt 配音.wav [--srt 剪映字幕.srt] [--out 工程目录]
# 优先级：SRT（剪映「识别字幕」导出，最准）> Whisper（能下载模型时）> 静音检测 + 字数比例（离线兜底）
import sys,re,json,subprocess,argparse,difflib,os
ap=argparse.ArgumentParser();ap.add_argument('script');ap.add_argument('audio');ap.add_argument('--srt');ap.add_argument('--out',default='.')
ap.add_argument('--noise',default='-35dB');ap.add_argument('--gap',type=float,default=.18);a=ap.parse_args()
KEEP=re.compile(r'[一-鿿A-Za-z0-9%.]')
clean=lambda s:''.join(ch for ch in s if KEEP.match(ch))
def dur(f):return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout.strip())
# 1) 文案分句：句号/问号/叹号/分号/换行；超过 26 字的长句在逗号处再切
raw=open(a.script,encoding='utf-8').read()
parts=[p.strip() for p in re.split(r'(?<=[。！？!?；;…])|\n+',raw) if p and p.strip()]
sents=[]
for p in parts:
    if len(clean(p))>26:
        buf=''
        for seg in re.split(r'(?<=[，,、：:])',p):
            if len(clean(buf+seg))>26 and clean(buf):sents.append(buf);buf=seg
            else:buf+=seg
        if clean(buf):sents.append(buf)
    elif clean(p):sents.append(p)
sc=''.join(clean(s) for s in sents);N=len(sc);D=dur(a.audio)
# 2) 得到「参考文字 + 每个字的起止时间」
ref,rs,re_=[],[],[]
def add_span(text,t0,t1):
    c=clean(text);n=len(c)
    for k,ch in enumerate(c):ref.append(ch);rs.append(t0+(t1-t0)*k/n);re_.append(t0+(t1-t0)*(k+1)/n)
mode=None
if a.srt:
    mode='srt';txt=open(a.srt,encoding='utf-8-sig').read()
    tc=lambda s:sum(float(x)*m for x,m in zip(re.split('[:,.]',s)[:3]+[re.split('[:,.]',s)[3]],[3600,60,1,.001]))
    for blk in re.split(r'\n\s*\n',txt.strip()):
        L=blk.strip().split('\n');m=[l for l in L if '-->' in l]
        if not m:continue
        x,y=[s.strip() for s in m[0].split('-->')];body=''.join(L[L.index(m[0])+1:]);add_span(body,tc(x),tc(y))
if mode is None:
    try:
        from faster_whisper import WhisperModel
        md=WhisperModel(os.environ.get('WHISPER_MODEL','small'),compute_type='int8')
        segs,_=md.transcribe(a.audio,language='zh',word_timestamps=True,initial_prompt=raw[:200])
        for sg in segs:
            for w in sg.words:add_span(w.word,w.start,w.end)
        mode='whisper' if ref else None
    except Exception as e:print('whisper 不可用：',str(e)[:80])
sil=[]
r=subprocess.run(['ffmpeg','-i',a.audio,'-af',f'silencedetect=noise={a.noise}:d={a.gap}','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)];en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
sil=list(zip(st,en+[D]*(len(st)-len(en))))
if mode is None:
    mode='silence';speech=[];p=0.
    for s0,s1 in sil:
        if s0-p>.08:speech.append((p,s0))
        p=s1
    if D-p>.08:speech.append((p,D))
    tot=sum(b-a_ for a_,b in speech);acc=0.
    def at(x):  # 把「累计说话时长」换成真实时间
        for a_,b in speech:
            if x<=b-a_:return a_+x
            x-=b-a_
        return speech[-1][1]
    for k,ch in enumerate(sc):ref.append(ch);rs.append(at(tot*k/N));re_.append(at(tot*(k+1)/N))
# 3) 文案字 → 参考字（difflib 对齐，未匹配的插值）
R=''.join(ref);mp=[None]*N
for b in difflib.SequenceMatcher(None,sc,R,autojunk=False).get_matching_blocks():
    for k in range(b.size):mp[b.a+k]=b.b+k
known=[i for i in range(N) if mp[i] is not None]
def ts(i,end=False):
    if mp[i] is not None:return (re_ if end else rs)[mp[i]]
    lo=max([k for k in known if k<i],default=None);hi=min([k for k in known if k>i],default=None)
    if lo is None:return rs[mp[hi]] if hi is not None else 0
    if hi is None:return re_[mp[lo]]
    return re_[mp[lo]]+(rs[mp[hi]]-re_[mp[lo]])*(i-lo)/(hi-lo)
out={};i=0
for j,s in enumerate(sents):
    n=len(clean(s));t0,t1=ts(i),ts(i+n-1,True);i+=n
    out[f'S{j+1:02d}']={'t0':round(t0,3),'t1':round(t1,3),'text':s.strip()}
# 4) 句间边界吸附到最近的停顿（±0.5s）
ks=list(out)
for x,y in zip(ks,ks[1:]):
    b=(out[x]['t1']+out[y]['t0'])/2;best=min(sil,key=lambda g:abs((g[0]+g[1])/2-b),default=None)
    if best and abs((best[0]+best[1])/2-b)<.5 and best[1]-best[0]<1.5:out[x]['t1']=round(best[0],3);out[y]['t0']=round(best[1],3)
os.makedirs(a.out,exist_ok=True)
open(os.path.join(a.out,'tl.js'),'w',encoding='utf-8').write('window.TL='+json.dumps(out,ensure_ascii=False)+f';window.VO_DUR={D:.3f};\n')
with open(os.path.join(a.out,'tl.csv'),'w',encoding='utf-8-sig') as f:
    f.write('id,t0,t1,时长,文案\n');[f.write(f"{k},{v['t0']},{v['t1']},{v['t1']-v['t0']:.2f},\"{v['text']}\"\n") for k,v in out.items()]
print(f'模式={mode}  句数={len(out)}  配音={D:.2f}s  匹配率={len(known)/max(1,N):.0%}')
for k,v in out.items():print(k,f"{v['t0']:7.2f} → {v['t1']:7.2f}",v['text'][:30])
```

**sfx_engine.py**（音色库 + 混音总线）
```python
"""高级音效引擎 v3：分层设计 + 统一调式 + 共享混响 + 母带处理"""
import numpy as np, scipy.signal as sg, wave, sys
SR=48000;R=np.random.default_rng(11)
KEY=[440.0,523.25,587.33,659.25,783.99,880.0,1046.5]   # A 小调五声音阶
def T(d):return np.arange(int(d*SR))/SR
def sos(kind,f,o=2):return sg.butter(o,f,kind,fs=SR,output='sos')
def F(x,kind,f,o=2):return sg.sosfilt(sos(kind,f,o),x)
def pink(n):
    w=R.normal(0,1,n);b=[0.049922035,-0.095993537,0.050612699,-0.004408786];a=[1,-2.494956002,2.017265875,-0.522189400];return sg.lfilter(b,a,w)/0.08
def nrm(x,a):m=np.abs(x).max()+1e-9;return x/m*a
def adsr(n,a,d_exp):t=np.linspace(0,1,n);return np.minimum(1,t/max(a,1e-4))*np.exp(-t*d_exp)
# ---------- 设计音色（单声道，返回 (mono, pan_from, pan_to, send) ） ----------
def tick(a=.10):
    n=int(.012*SR);x=F(R.normal(0,1,n),'band',[3000,9000])*np.exp(-np.linspace(0,12,n));b=np.sin(2*np.pi*2300*T(.035))*np.exp(-T(.035)*120)*.4
    y=np.zeros(int(.035*SR));y[:n]+=x;y+=b;return nrm(y,a)
def pop(note=0,a=.22):
    f=KEY[note%len(KEY)];t=T(.32);ton=np.sin(2*np.pi*f*t+1.2*np.sin(2*np.pi*f*2.0*t)*np.exp(-t*30))*np.exp(-t*22)
    th=np.sin(2*np.pi*(140*np.exp(-t*25)+70)*t)*np.exp(-t*35)*.7;cl=np.zeros(len(t));m=int(.006*SR);cl[:m]=F(R.normal(0,1,m),'high',4000)*np.linspace(1,0,m)*.5
    return nrm(ton*.8+th+cl,a)
def chime(note=0,a=.16):
    f=KEY[note%len(KEY)];t=T(2.2);mod=3.5*f;env=np.exp(-t*2.6)*(1-np.exp(-t*300))
    x=np.sin(2*np.pi*f*t+2.2*np.exp(-t*4)*np.sin(2*np.pi*mod*t))*env+.35*np.sin(2*np.pi*f*2*t)*np.exp(-t*4)
    return nrm(x,a)
def blip(note=3,a=.08):
    f=KEY[note%len(KEY)]*2;t=T(.09);x=np.sin(2*np.pi*f*t)*np.exp(-t*40)+.3*np.sign(np.sin(2*np.pi*f*t))*np.exp(-t*90);return nrm(F(x,'low',6000),a)
def whoosh(d=.7,lo=250,hi=3000,a=.26,shape=.35):
    n=int(d*SR);x=pink(n);out=np.zeros(n);seg=32
    for i in range(seg):
        s,e=i*n//seg,(i+1)*n//seg;u=i/seg;fc=lo*(hi/lo)**(np.sin(np.pi*min(1,u/0.9))**.8)
        blk=F(x[max(0,s-3000):e],'band',[fc*.55,min(fc*1.8,20000)]);out[s:e]=blk[-(e-s):]
    t=np.linspace(0,1,n);env=np.where(t<shape,(t/shape)**2,np.exp(-(t-shape)/(1-shape)*4.5));return nrm(out*env,a)
def swish(a=.18):return whoosh(.32,1500,9000,a,.55)
def air(d=3,a=.05,lo=200,hi=1800):
    n=int(d*SR);x=F(pink(n),'band',[lo,hi]);e=np.sin(np.pi*np.linspace(0,1,n))**.6;return nrm(x*e,a)
def reverse_swell(d=.6,a=.2):
    n=int(d*SR);x=F(pink(n),'band',[300,6000])*np.exp(-np.linspace(0,6,n));return nrm(x[::-1],a)
def hit(a=.6,big=False):
    t=T(1.6 if big else .9);sub=np.sin(2*np.pi*np.cumsum(55*np.exp(-t*3)+32)/SR)*np.exp(-t*(2.5 if big else 5))
    m=int(.02*SR);tr=np.zeros(len(t));tr[:m]=F(R.normal(0,1,m),'band',[1500,7000])*np.linspace(1,0,m)
    nb=F(R.normal(0,1,len(t)),'low',1800)*np.exp(-t*(6 if big else 12))*.5;return nrm(sub+tr*.6+nb,a)
def riser(d=1.4,a=.14,f0=110,f1=440):
    t=T(d);f=f0*(f1/f0)**(t/d);ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(k*ph)/k for k in range(1,7));x=F(x,'low',3500)
    nz=F(pink(len(t)),'band',[800,8000])*(t/d)**2*.6;env=(t/d)**1.6;return nrm((x*.7+nz)*env,a)
def clack(a=.22):
    n=int(.12*SR);ex=np.zeros(n);ex[:int(.002*SR)]=R.normal(0,1,int(.002*SR));y=np.zeros(n)
    for f,dcy,g in [(1150,40,1),(2700,60,.7),(4300,80,.4),(190,30,.8)]:
        b,aa=sg.iirpeak(f,8,fs=SR);y+=sg.lfilter(b,aa,ex)*g*np.exp(-np.linspace(0,dcy*n/SR,n))
    return nrm(y,a)
def sonar(a=.16):
    t=T(1.6);x=np.sin(2*np.pi*1320*t)*np.exp(-t*4)*(1-np.exp(-t*200));return nrm(x,a)
def marker(d=.8,a=.08):
    n=int(d*SR);x=F(R.normal(0,1,n),'band',[2500,7500]);am=.6+.4*np.abs(np.sin(np.linspace(0,d*28,n)));e=np.sin(np.pi*np.linspace(0,1,n))**.5;return nrm(x*am*e,a)
def crunch(a=.2):
    n=int(.06*SR);x=F(R.normal(0,1,n),'band',[900,5500])*np.exp(-np.linspace(0,7,n))*(R.random(n)>.55);return nrm(x,a)
def glitch(a=.09):
    t=T(.05);f=R.choice(KEY)*R.choice([1,2,4]);x=np.sign(np.sin(2*np.pi*f*t))*(R.random(len(t))>.25);return nrm(F(x,'low',7000),a)
def neon(d=.08,a=.12):
    t=T(d);x=sg.sawtooth(2*np.pi*120*t)*.6+sg.sawtooth(2*np.pi*240*t)*.3+F(R.normal(0,1,len(t)),'band',[3000,8000])*.3
    return nrm(F(x,'low',4000)*np.minimum(1,(d-t)*80)*np.minimum(1,t*400),a)
def radio(a=.14):
    n=int(.06*SR);s=F(R.normal(0,1,n),'band',[900,3500])*np.exp(-np.linspace(0,4,n));b=blip(4,1)[:int(.08*SR)];return nrm(np.concatenate([s*.6,b]),a)
def shimmer(d=1.0,a=.07):
    t=T(d);x=np.zeros(len(t))
    for i in range(10):
        f=KEY[i%len(KEY)]*4;x+=np.sin(2*np.pi*f*t+R.uniform(0,6))*np.clip(np.sin(np.pi*(t/d*R.uniform(.7,1.3)+R.uniform(0,.3))),0,1)**2
    return nrm(x*np.sin(np.pi*t/d),a)
def bubble(a=.06):t=T(.07);f=600+1500*(t/.07)**.7;return nrm(np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.07),a)
def typing(d,a=.07):
    out=np.zeros(int(d*SR));t0=0
    while t0<d-.05:
        i=int(t0*SR);c1=clack(1)*.4;t1=tick(1)*.6;k=c1.copy();k[:len(t1)]+=t1;k=k[:min(len(k),len(out)-i)];out[i:i+len(k)]+=k*R.uniform(.5,1);t0+=R.uniform(.05,.11)
    return nrm(out,a)
def crt_on(a=.12):
    t=T(1.0);w=np.sin(2*np.pi*15600*t)*.25*(1-np.exp(-t*20));th=np.sin(2*np.pi*(80*np.exp(-t*8)+40)*t)*np.exp(-t*10);return nrm(th+w*np.exp(-t*1.5),a)
# ---------- 混音总线 ----------
def make_ir(d=1.3):
    n=int(d*SR);t=np.linspace(0,d,n);L=F(R.normal(0,1,n),'low',6500)*np.exp(-t*5.2);Rr=F(R.normal(0,1,n),'low',6500)*np.exp(-t*5.2)
    pre=int(.018*SR);L=np.concatenate([np.zeros(pre),L]);Rr=np.concatenate([np.zeros(pre),Rr]);return L/np.abs(L).sum()*40,Rr/np.abs(Rr).sum()*40
class Mix:
    def __init__(s,total):s.dry=np.zeros((int(total*SR)+3*SR,2));s.send=np.zeros(int(total*SR)+3*SR);s.total=total
    def add(s,t,x,pan=0.,pan2=None,send=.22,g=1.):
        if t<0:x=x[int(-t*SR):];t=0
        i=int(t*SR);n=min(len(x),len(s.send)-i)
        if n<=0:return
        x=x[:n]*g;p=np.full(n,pan) if pan2 is None else np.linspace(pan,pan2,n)
        l=np.cos((p+1)*np.pi/4);r=np.sin((p+1)*np.pi/4);s.dry[i:i+n,0]+=x*l*1.41;s.dry[i:i+n,1]+=x*r*1.41;s.send[i:i+n]+=x*send
    def render(s,room=-50):
        irL,irR=make_ir();wl=sg.fftconvolve(s.send,irL)[:len(s.send)];wr=sg.fftconvolve(s.send,irR)[:len(s.send)]
        y=s.dry+np.stack([wl,wr],1)
        n=len(y);rt=F(pink(n),'low',500);rt=rt/np.abs(rt).max()*10**(room/20);y+=np.stack([rt,np.roll(rt,777)],1)
        y=np.stack([F(y[:,c],'high',35) for c in range(2)],1)
        # 柔和压缩（RMS 包络）
        env=np.sqrt(sg.lfilter([1-.9995],[1,-.9995],(y**2).mean(1)))+1e-9;th=10**(-24/20);gain=np.where(env>th,(env/th)**(1/2.5-1),1.0)
        y=y*gain[:,None];y=np.tanh(y*1.5)/np.tanh(1.5);y=y/np.abs(y).max()*.89;return y[:int(s.total*SR)]
def write(path,y):
    with wave.open(path,'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((y*32767).astype('<i2').tobytes())
# ---------- 入场转场声（按入场方式） ----------
def entry(M,s,tt):
    if tt==0:M.add(s-.12,whoosh(.6,200,1600,.16,.4),send=.3)
    if tt==1:M.add(s-.12,whoosh(.55,400,3500,.2,.45),pan=-.7,pan2=.7,send=.25)
    if tt==2:M.add(s-.05,swish(.13),pan=-.5,pan2=.5)
    if tt==3:M.add(s-.25,reverse_swell(.3,.12),send=.4);M.add(s+.05,chime(5,.05),send=.5)
```

**sfx_auto.py**
```python
# 按画面自动配音效：读页面的 EVENTS()（转场 + 每镜主角音），合成 sfx.wav；给了配音就自动混音（人声压低音效）
# 用法：python3 sfx_auto.py mX.html out/sfx.wav [--vo vo.wav --mix out/mix.wav]
import sys,os,argparse,subprocess,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from sfx_engine import *
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('page');ap.add_argument('out');ap.add_argument('--vo');ap.add_argument('--mix');ap.add_argument('--sfx_db',type=float,default=-13);a=ap.parse_args()
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1920,'height':1080});pg.goto('file://'+os.path.abspath(a.page));pg.wait_for_timeout(600)
    ev=pg.evaluate('EVENTS()');dur=pg.evaluate('REPORT().dur');b.close()
M=Mix(dur);note=[0]
def nx():note[0]=(note[0]+2)%7;return note[0]      # 带音高的音按五声音阶依次上行
for e in ev:
    t=e['t'];k=e['kind'];d=e.get('d',.7);land=t+d/2;pan=.7 if e.get('dir','l')=='l' else -.7
    if k in('tr:push','tr:cover','tr:shrink'):M.add(land-.24,whoosh(.62,300,3200,.18,.38),pan=pan,pan2=-pan,send=.25)
    elif k in('tr:wipe','tr:slit','tr:blinds'):M.add(land-.16,swish(.13),pan=-.4,pan2=.4)
    elif k=='tr:iris':M.add(land-.36,reverse_swell(.38,.11),send=.4);M.add(land+.02,chime(nx(),.045),send=.5)
    elif k in('tr:zoom','tr:dolly'):M.add(land-.42,whoosh(.8,140,1500,.17,.5),send=.3);M.add(land+.02,hit(.22))
    elif k in('tr:cube','tr:flip','tr:door'):M.add(land-.36,whoosh(.72,260,2400,.16,.45),pan=pan*.6,pan2=-pan*.6);M.add(t+d-.06,clack(.1))
    elif k=='tr:colorwipe':M.add(t+d*.22-.1,swish(.14),pan=-.6,pan2=.2);M.add(t+d*.72-.1,swish(.12),pan=.2,pan2=.6)
    elif k=='tr:dissolve':M.add(t-.2,air(.9,.03,400,3000))
    elif k=='tr:cut':M.add(t,tick(.07))
    elif k=='hit':M.add(t,hit(.42));M.add(t-.3,reverse_swell(.3,.08),send=.4)
    elif k=='hitbig':M.add(t-1.2,riser(1.2,.08,110,330));M.add(t,hit(.55,True))
    elif k=='chime':M.add(t,chime(e['note'] if e.get('note') is not None else nx(),.12),send=.4)
    elif k=='pop':M.add(t,pop(e['note'] if e.get('note') is not None else nx(),.15))
    elif k=='tick':M.add(t,tick(.08))
    elif k=='blip':M.add(t,blip(nx(),.06))
    elif k=='sonar':M.add(t,sonar(.1))
    elif k=='shimmer':M.add(t,shimmer(1.0,.06))
    elif k=='riser':M.add(t-1.3,riser(1.3,.1,110,440))
    elif k=='count':[M.add(t+s,tick(.03+.03*s/1.2),pan=np.sin(s*9)*.3) for s in np.arange(0,1.2,.07)];M.add(t+1.25,chime(nx(),.1))
    elif k=='marker':M.add(t,marker(.8,.06))
y=M.render();tmp=a.out+'.raw.wav';write(tmp,y)
subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-af','loudnorm=I=-18:TP=-2:LRA=11','-ar','48000',a.out],check=True);os.remove(tmp)
print('音效事件',len(ev),'→',a.out)
if a.vo and a.mix:
    fc=(f"[0:a]aresample=48000,loudnorm=I=-16:TP=-1.5:LRA=11,asplit=2[vo][key];"
        f"[1:a]volume={a.sfx_db}dB[s];[s][key]sidechaincompress=threshold=0.03:ratio=5:attack=8:release=280[sd];"
        f"[vo][sd]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.95")
    subprocess.run(['ffmpeg','-v','error','-y','-i',a.vo,'-i',a.out,'-filter_complex',fc,'-ar','48000',a.mix],check=True);print('混音 →',a.mix)
```

**render3.py**
```python
# 整段渲染：自动读时长，按整帧切成 N 块并行渲染，concat 拼接；可选直接配上音轨
# 用法：python3 render3.py mX.html out.mp4 [--jobs 2] [--audio mix.wav] [--from 0 --to 12.5]
import sys,os,subprocess,argparse,shutil
from playwright.sync_api import sync_playwright
ap=argparse.ArgumentParser();ap.add_argument('page');ap.add_argument('out');ap.add_argument('--jobs',type=int,default=2);ap.add_argument('--audio')
ap.add_argument('--chunk',nargs=2,type=int);ap.add_argument('--from',dest='fr',type=float);ap.add_argument('--to',type=float);ap.add_argument('--crf',default='17');a=ap.parse_args()
html='file://'+os.path.abspath(a.page)
def open_page(p):
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto(html);pg.wait_for_timeout(800);return b,pg
if a.chunk:  # 子进程：渲染 [f0,f1) 帧
    f0,f1=a.chunk;tmp=a.out+'.part.mp4'
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate','30','-i','-','-c:v','libx264','-preset','medium','-crf',a.crf,'-pix_fmt','yuv420p',tmp],stdin=subprocess.PIPE)
    with sync_playwright() as p:
        b,pg=open_page(p)
        for f in range(f0,f1):pg.evaluate(f'render({f/30},{f})');ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        b.close()
    ff.stdin.close();ff.wait()
    if ff.returncode==0:os.replace(tmp,a.out)
    sys.exit(ff.returncode)
with sync_playwright() as p:
    b,pg=open_page(p);dur=pg.evaluate('REPORT().dur');b.close()
F0=int(round((a.fr or 0)*30));F1=int(round((a.to if a.to else dur)*30))
n=max(1,a.jobs);cuts=[F0+(F1-F0)*i//n for i in range(n+1)];work=os.path.abspath(a.out)+'.work';os.makedirs(work,exist_ok=True)
parts=[os.path.join(work,f'p{i}.mp4') for i in range(n)]
procs=[subprocess.Popen([sys.executable,__file__,a.page,parts[i],'--chunk',str(cuts[i]),str(cuts[i+1]),'--crf',a.crf]) for i in range(n)]
if any(pr.wait() for pr in procs):sys.exit('渲染失败')
lst=os.path.join(work,'list.txt');open(lst,'w').write(''.join(f"file '{x}'\n" for x in parts))
tmp=a.out+'.tmp.mp4'
if a.audio:
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-ss',f'{F0/30:.3f}','-t',f'{(F1-F0)/30:.3f}','-i',a.audio,'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',tmp],check=True)
else:subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',lst,'-c','copy','-movflags','+faststart',tmp],check=True)
os.replace(tmp,a.out);shutil.rmtree(work);print(f'完成 {a.out}  {(F1-F0)/30:.2f}s')
```

**preview3.py**
```python
# 预览网格：python3 preview3.py mX.html grid.jpg [时间点…]；不给时间点 = 每个镜头取 3 帧（入场后、中段、出场前）+ 每个转场中点
import sys,os,io
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
pg_path,out=sys.argv[1],sys.argv[2];ts=[float(x) for x in sys.argv[3:]]
W,H=480,270
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']);pg=b.new_page(viewport={'width':1920,'height':1080})
    pg.on('pageerror',lambda e:print('ERR',e));pg.goto('file://'+os.path.abspath(pg_path));pg.wait_for_timeout(800)
    if not ts:
        R=pg.evaluate('REPORT()')
        for s in R['scenes']:
            d=s['t1']-s['t0'];ts+=[s['t0']+min(1.0,d*.3),s['t0']+d*.6,s['t1']-.45]
            if s['i']>0 and s['trd']>0:ts.append(s['t0']-.0)
        ts=sorted(ts)
    ims=[]
    for t in ts:pg.evaluate(f'render({t},{int(t*30)})');ims.append(Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90))).resize((W,H),Image.LANCZOS))
    b.close()
cols=4;sh=Image.new('RGB',(W*cols,H*((len(ims)+cols-1)//cols)),'white');d=ImageDraw.Draw(sh)
for i,(t,im) in enumerate(zip(ts,ims)):
    x,y=(i%cols)*W,(i//cols)*H;sh.paste(im,(x,y));d.line((x,y+H*900/1080,x+W,y+H*900/1080),fill=(255,0,0),width=1);d.text((x+6,y+4),f'{t:.2f}s',fill=(255,60,60))
sh.save(out,quality=88);print(out,len(ts),'frames')
```

**lint3.py**
```python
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
```

**seam_check.py**（纸雕衔接用）
```python
# 用法：python3 seam_check.py 成片.mp4 first|last 参考帧.png  → 打印平均像素差（<3 合格）
import sys,subprocess
from PIL import Image,ImageChops,ImageStat
v,which,ref=sys.argv[1:4];out='/tmp/_seam.png'
if which=='first':subprocess.run(['ffmpeg','-v','error','-y','-i',v,'-frames:v','1',out])
else:subprocess.run(['ffmpeg','-v','error','-y','-sseof','-0.05','-i',v,'-update','1',out])
a=Image.open(out).convert('RGB');b=Image.open(ref).convert('RGB').resize(a.size)
print(ImageStat.Stat(ImageChops.difference(a,b)).mean)
```

**镜头示例**（完整 8 镜见 zip 的 examples/demo/m_demo.js）
```js
theme({acc:'#FFC83D',accL:'#C98A00'});
scene({cue:'S01',bg:'black',cam:'dolly',hero:['低在哪','chime'],draw(lt,S){
 const a=env(lt,.15,.7),b=env(lt,S.kt('到底'),.6);
 put(S.q('.ttl'),180,330-14*(1-a.k),{ax:0,ay:0,o:a.o,b:a.b});put(S.q('.q'),180,610-14*(1-b.k),{ax:0,ay:0,o:b.o,b:b.b});
 S.q('.hair').style.width=1100*E(P(lt,.5,1.6))+'px';put(S.q('.hair'),182,580,{ax:0,ay:0});
}},titleHTML('LOW FAT · DECODED','猫粮上写的<span class="acc">低脂</span>','h0')+`<div class="a hair"></div><div class="a q h1">到底低在哪？</div>`);
scene({cue:'S03',bg:'grid3d',tr:'cube',cam:'crane',hero:['十二','hit'],draw(lt,S){
 const k=S.kt('十二'),p=env(lt,.1,.8),n=env(lt,k-.15,.5);
 put(S.q('.bag'),560,470,{o:p.o,b:p.b,s:lerp(.92,1,p.k)});
 put(S.q('.new'),1110,380,{ax:0,ay:0,o:n.o,b:n.b,s:lerp(1.08,1,n.k)});
}},`<img class="a bag" src="a/bag.png" style="height:600px" data-z="40" data-f="drop-shadow(0 30px 40px rgba(0,0,0,.5))"><div class="a new num acc" style="font-size:320px" data-z="80">12%</div>`);
scene({cue:'S04',bg:'white',tr:'iris',focus:[1300,470],cam:'tilt',hero:['四十二','pop'],draw(lt,S){
 const k=S.kt('四十二'),v=42*O(P(lt,.3,k+.3)),L=2*Math.PI*230;
 S.q('.arc').setAttribute('stroke-dasharray',`${L*v/100} ${L}`);S.q('.hn').textContent=v.toFixed(0);put(S.q('.g'),1300,470,{o:env(lt,.1,.6).o});
}},`<svg class="a g" width="560" height="560" viewBox="0 0 560 560"><circle cx="280" cy="280" r="230" fill="none" stroke="#EDEDEA" stroke-width="22"/><circle class="arc" cx="280" cy="280" r="230" fill="none" stroke="var(--acc)" stroke-width="22" stroke-linecap="round" stroke-dasharray="0 2000" transform="rotate(-90 280 280)"/><text x="280" y="330" text-anchor="middle" font-family="BC" font-weight="800" font-size="190" fill="#1D1D1F"><tspan class="hn">0</tspan><tspan font-size="90">%</tspan></text></svg>`);
```