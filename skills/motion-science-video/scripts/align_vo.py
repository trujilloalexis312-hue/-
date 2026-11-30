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
