# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（手机版 1.1）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 页面文件：`xmas-tree/`（`index.html` + `assets/` + `audio/` + `fonts/` + `mediapipe/`）
- 安卓安装包下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.1.apk
- 说明：网页版与安装包内容一致；依赖 `/api/gift` 的留言/送礼接口在 GitHub Pages 上不可用，其余功能不受影响。

### 界面隐藏

场景加载完成后，右上角会出现一个眼睛按钮（`ui-hide.js`），点一下收起全部界面，只留圣诞树和极光；轻点屏幕（或按 `Esc` / `H`）即可恢复。

- 只操作 `.app` 的直接子元素，不改动任何原有灯光、音乐、面板与分享逻辑
- 按钮在 3D 场景（`.world canvas`）就绪后才出现，进入动画期间不会挡按钮
- 与原程序解耦：`index.html` 里只多一行 `<script src="./ui-hide.js" defer>`，删除这行即恢复原样
