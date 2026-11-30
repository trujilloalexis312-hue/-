#!/bin/bash
# 把 aiv/ 里的 AI 视频拆成 30fps 帧序列（页面按帧读取，渲染才不会掉帧/错帧）
cd "$(dirname "$0")"
for n in P02 P03 P09 P13 P18; do
  mkdir -p a/v/$n
  ffmpeg -v error -y -i aiv/$n.mp4 -vf "fps=30,scale=1280:720" -q:v 3 a/v/$n/f%04d.jpg
  echo "$n: $(ls a/v/$n | wc -l) 帧"
done
