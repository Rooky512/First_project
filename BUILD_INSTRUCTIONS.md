# 井字棋游戏 - Android APK 打包指南

## 前置要求

在开始之前，请确保你的电脑已安装以下软件：

### 1. Node.js (推荐 v18+)
- 下载地址：https://nodejs.org/
- 安装后打开命令行验证：`node --version`

### 2. Android Studio
- 下载地址：https://developer.android.com/studio
- 需要包含 Android SDK

### 3. Java Development Kit (JDK) 17
- Android Studio 通常会自带 JDK
- 或单独下载：https://adoptium.net/

---

## 打包步骤

### 第一步：安装项目依赖

打开命令行工具，进入项目目录：

```bash
cd c:\Users\lengyi\Documents\trae_projects\Lengyi_first_project
```

安装 npm 依赖：

```bash
npm install
```

### 第二步：初始化 Capacitor

```bash
npx cap init 井字棋 com.tictactoe.game --web-dir=.
```

### 第三步：添加 Android 平台

```bash
npx cap add android
```

### 第四步：同步 Web 内容到 Android 项目

```bash
npx cap sync android
```

### 第五步：打开 Android Studio

```bash
npx cap open android
```

在 Android Studio 中：
1. 等待项目同步完成
2. 点击顶部菜单 "Build" → "Build Bundle(s) / APK(s)" → "Build APK(s)"
3. 等待构建完成
4. 在右下角通知中点击 "locate" 查看 APK 文件

### 或者使用命令行直接构建 Debug APK

```bash
cd android
./gradlew assembleDebug
```

APK 文件位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 安装 APK 到手机

### 方法一：通过 USB 直接安装
1. 用 USB 线连接手机和电脑
2. 手机开启"开发者选项"和"USB 调试"
3. 在 Android Studio 中点击运行按钮

### 方法二：传输 APK 文件安装
1. 将 `app-debug.apk` 文件复制到手机存储
2. 在手机上点击该 APK 文件安装
3. 如提示"禁止安装未知来源应用"，请在设置中开启

---

## 发布 Release 版本（可选）

如需生成正式发布的 APK：

1. 在 Android Studio 中配置签名密钥
2. Build → Generate Signed Bundle / APK
3. 选择 Android App Bundle (.aab) 或 APK
4. 填写签名信息
5. 完成构建

---

## 注意事项

1. **兼容版本**：生成的 APK 默认支持 Android 7.0 (API 24) 及以上
2. **权限**：游戏只需要网络权限用于加载资源
3. **签名**：调试版本可以直接安装，发布版本需要签名

---

## 常见问题

Q: npm install 失败？
A: 检查 Node.js 是否正确安装，尝试重启命令行

Q: npx cap sync android 报错？
A: 确保已安装 @capacitor/cli 和 @capacitor/android

Q: Gradle 构建失败？
A: 确保 Android Studio 和 SDK 是最新版本

Q: 手机无法安装 APK？
A: 检查手机系统版本是否低于 API 24，或检查是否开启了"禁止安装未知来源应用"
