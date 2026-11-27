# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（网页版 + 手机版 1.2）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 页面文件：`xmas-tree/`（`index.html` + `assets/` + `audio/` + `fonts/` + `mediapipe/`）
- 手机版 1.2 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.2.apk
- 手机版 1.1 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.1.apk （旧版，无隐藏界面）
- 说明：网页版与 1.2 安装包内容一致；依赖 `/api/gift` 的留言/送礼接口在 GitHub Pages 上不可用，其余功能不受影响。

### 界面隐藏（1.2 新增）

「圣诞布置」面板 → **界面** → **隐藏全部界面**：

- 收起标题、倒计时、底部按钮、提示与面板，只留圣诞树和极光
- 隐藏后画面照常可用：拖动旋转、双指缩放、按住绽放；手势控制也在后台保持
- 右上角「显示界面」按钮随时恢复，桌面端也可按 `Esc` / `H`
- 功能已写进源码（`src/main.jsx` 的 `uiHidden` 分支），网页版与 1.2 安装包同一份代码
