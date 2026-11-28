# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（网页版 + 手机版 1.3）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 页面文件：`xmas-tree/`（`index.html` + `assets/` + `audio/` + `fonts/` + `mediapipe/`）
- 手机版 1.3 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.3.apk
- 手机版 1.2 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.2.apk （旧版）
- 手机版 1.1 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.1.apk （旧版）
- 说明：网页版与 1.3 安装包内容一致；依赖 `/api/gift` 的留言/送礼接口在 GitHub Pages 上不可用，其余功能不受影响。

### 1.3 新增

**礼物纸条**：轻点树下的任意礼盒，打开一张纸条写礼物；写过纸条的礼盒上方会挂一张小卡片，再点可读或修改。纸条保存在本机。

**语音祝福**：圣诞布置 → 语音祝福，录一段最长 10 秒的语音；主界面出现「听语音祝福」，点开即播。录音保存在本机 IndexedDB。

**分享二维码**：圣诞布置 → 分享二维码，生成可保存的二维码；朋友扫码打开网页版，并带上你的名字和祝福文字。二维码里只有链接与文字，照片和录音不会上传。

### 界面隐藏（1.2 新增）

「圣诞布置」面板 → **界面** → **隐藏全部界面**：只留圣诞树和极光，拖动旋转、双指缩放、按住绽放照常可用；右上角「显示界面」或 `Esc` / `H` 恢复。
