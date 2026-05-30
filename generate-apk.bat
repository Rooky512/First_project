@echo off
chcp 65001 >nul
echo ========================================
echo    井字棋游戏 - 直接生成 APK
echo ========================================
echo.

cd /d "%~dp0"

echo [1/3] 确保依赖已安装...
npm install >nul 2>&1

echo [2/3] 同步到 Android...
npx cap sync android

echo [3/3] 构建 APK...
cd android
call gradlew assembleDebug
cd ..

echo.
echo ========================================
if exist "android\app\build\outputs\apk\debug\app-debug.apk" (
    echo 构建成功！
    echo APK 位置：
    echo %~dp0android\app\build\outputs\apk\debug\app-debug.apk
    echo.
    echo 是否打开文件目录？ (Y/N)
    set /p choice=
    if /i "%choice%"=="Y" (
        explorer "android\app\build\outputs\apk\debug"
    )
) else (
    echo 构建可能失败，请检查上方日志
)
echo ========================================
pause