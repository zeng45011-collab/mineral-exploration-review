@echo off
chcp 65001 >nul
title 《矿产勘查学》期末复习工作台 - 本地服务器
echo ============================================================
echo   《矿产勘查学》期末复习极简学术工作台
echo   正在启动本地 HTTP 服务，稍后将自动打开默认浏览器...
echo   访问地址：http://localhost:8765
echo   按 Ctrl+C 可关闭服务（也可直接双击 index.html 离线打开）
echo ============================================================
cd /d "%~dp0"
start "" http://localhost:8765
python -m http.server 8765
pause
