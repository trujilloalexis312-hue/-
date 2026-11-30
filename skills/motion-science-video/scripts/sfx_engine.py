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
