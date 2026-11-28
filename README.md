# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（网页版 + 手机版 1.5）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 页面文件：`xmas-tree/`（`index.html` + `assets/` + `audio/` + `fonts/` + `mediapipe/`）
- 手机版 1.5 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.5.apk
- 旧版 1.3：`aurora-tree-1.3.apk`

### 分享（送礼 / 收礼）

- 送礼方：「圣诞布置 → 分享二维码 → 生成分享二维码」，会把祝福语、礼物纸条、相册照片、语音祝福打包上传到本仓库的 `xmas-tree/share/<id>/`，再生成二维码。
- 收礼方：扫码打开 `?share=<id>`，能看祝福、点开礼盒读纸条、听语音、看相册，但没有编辑入口，只能浏览。
- 上传需要一个 fine-grained token，写在 `src/share-repo.js` 的 `shareConfig.token`。**token 会打进网页源码，任何人可见**，建议单独建分享仓库并只授予该仓库 Contents 读写权限。

### 1.5 更新

**修复启动闪退**：1.4 的全屏代码引用了 Android 11 才有系统接口，旧系统一启动就崩；1.5 改回兼容 API 16 的全屏标志。

**礼物盒开箱重做**：点礼盒先看到合上的 3D 礼盒，再点礼盒才开盖；盒盖、蝴蝶结、金色丝带、盒内灯光与升起的星星礼物，开箱瞬间播放你录制的语音。
