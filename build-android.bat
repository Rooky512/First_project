@echo off
chcp 65001 >nul
echo ========================================
echo    井字棋游戏 - Android APK 一键打包
echo ========================================
echo.

cd /d "%~dp0"

echo [1/5] 检查 Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo 错误：未检测到 Node.js
    echo 请先安装 Node.js: https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js 已安装

echo.
echo [2/5] 安装项目依赖...
call npm install
if errorlevel 1 (
    echo 错误：依赖安装失败
    pause
    exit /b 1
)

echo.
echo [3/5] 初始化 Capacitor...
npx cap init 井字棋 com.tictactoe.game --web-dir=. --json >nul 2>&1
if errorlevel 1 (
    echo 错误：Capacitor 初始化失败
    pause
    exit /b 1
)

echo.
echo [4/5] 添加 Android 平台...
npx cap add android >nul 2>&1
if errorlevel 1 (
    echo 错误：添加 Android 平台失败
    pause
    exit /b 1
)

echo.
echo [5/5] 同步内容到 Android...
npx cap sync android
if errorlevel 1 (
    echo 错误：同步失败
    pause
    exit /b 1
)

echo.
echo ========================================
echo    构建完成！正在打开 Android Studio...
echo ========================================
echo.
echo APK 构建命令：
echo   cd android ^&^& gradlew assembleDebug
echo.
echo 或者在 Android Studio 中点击 Run 按钮
echo.

npx cap open android

pause