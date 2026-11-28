# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（网页版 + 手机版 1.4）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 页面文件：`xmas-tree/`（`index.html` + `assets/` + `audio/` + `fonts/` + `mediapipe/`）
- 手机版 1.4 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.4.apk （含新背景音乐与开箱画面）
- 旧版：`aurora-tree-1.1.apk` / `1.2` / `1.3` 仍保留
- 说明：网页版与 1.4 安装包内容一致；依赖 `/api/gift` 的留言/送礼接口在 GitHub Pages 上不可用，其余功能不受影响。

### 1.4 新增

**背景音乐**：内置三首，默认《Merry Christmas Mr. Lawrence》，可在「圣诞布置 → 圣诞音乐」切换，也支持上传本地音乐。

**礼物盒开箱**：轻点树下的礼盒，弹出全屏开箱画面——盒盖掀开、金光、星星礼物升起，同时自动播放你录制的语音祝福，并能读/写礼物纸条。

**横屏全屏**：安装包改为沉浸式全屏（隐藏状态栏与导航栏），横屏不再出现黑边，画面铺满整块屏幕。

**修复蓝屏闪烁**：点击照片放大时整屏闪一下蓝色的问题已修复（去掉 WebView 的点击高亮与文本选择）。
