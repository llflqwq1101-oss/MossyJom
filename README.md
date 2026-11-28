# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（网页版 + 手机版 1.5）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 页面文件：`xmas-tree/`（`index.html` + `assets/` + `audio/` + `fonts/` + `mediapipe/`）
- 手机版 1.5 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.5.apk
- 保留 1.3（`aurora-tree-1.3.apk`）作为旧版；1.4 因启动闪退已下架
- 说明：网页版与 1.5 安装包内容一致；依赖 `/api/gift` 的留言/送礼接口在 GitHub Pages 上不可用，其余功能不受影响。

### 1.5 更新

**修复启动闪退**：1.4 的全屏代码引用了 Android 11 才有系统接口，旧系统一启动就崩；1.5 改回兼容 API 16 的全屏标志。

**礼物盒开箱重做**：点礼盒先看到合上的 3D 礼盒，再点礼盒才开盖；盒盖、蝴蝶结、金色丝带、盒内灯光与升起的星星礼物，开箱瞬间播放你录制的语音。

### 1.4 更新

**背景音乐**：内置三首，默认《Merry Christmas Mr. Lawrence》，可在「圣诞布置 → 圣诞音乐」切换。

**横屏全屏**：沉浸式全屏，横屏不留黑边。

**修复点照片闪蓝**：去掉 WebView 点击高亮与文本选择。
