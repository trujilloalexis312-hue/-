#!/bin/bash
# 由 head.html + mX.js 生成 mX.html（改了 head.html 后运行一次）
cd "$(dirname "$0")"
for m in m1 m2 m3; do (cat head.html; echo "<script src=\"$m.js\"></script></body></html>") > $m.html; done
echo done
