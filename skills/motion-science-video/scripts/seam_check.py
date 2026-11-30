# 用法：python3 seam_check.py 成片.mp4 first|last 参考帧.png  → 打印平均像素差（<3 合格）
import sys,subprocess
from PIL import Image,ImageChops,ImageStat
v,which,ref=sys.argv[1:4];out='/tmp/_seam.png'
if which=='first':subprocess.run(['ffmpeg','-v','error','-y','-i',v,'-frames:v','1',out])
else:subprocess.run(['ffmpeg','-v','error','-y','-sseof','-0.05','-i',v,'-update','1',out])
a=Image.open(out).convert('RGB');b=Image.open(ref).convert('RGB').resize(a.size)
print(ImageStat.Stat(ImageChops.difference(a,b)).mean)
