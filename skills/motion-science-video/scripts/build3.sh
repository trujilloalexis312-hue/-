#!/bin/bash
# 用法：bash build3.sh m1 m2 …  → 用 head3.html + mX.js 生成 mX.html
cd "$(dirname "$0")";for m in "$@";do (cat head3.html;echo "<script src=\"$m.js\"></script></body></html>")>$m.html;done;echo done
