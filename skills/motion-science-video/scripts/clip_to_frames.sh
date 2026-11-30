#!/bin/bash
# 把竖版品牌视频转成卡片用的帧序列
# 用法: bash clip_to_frames.sh 输入.mp4 输出名 [额外滤镜]
# 例:  倒放  bash clip_to_frames.sh v12.mp4 catR "reverse,"
#      裁掉烧录字幕并放慢  bash clip_to_frames.sh v1.mp4 pro "crop=420:747:0:240,setpts=1.8*PTS,"
mkdir -p c/$2
ffmpeg -v error -y -i "$1" -vf "${3}scale=432:768" -r 30 -q:v 3 c/$2/%04d.jpg
echo "$2: $(ls c/$2 | wc -l) frames"
