# MossyJom

网页小游戏：**最后一步**

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/
- 页面文件：`index.html`（单文件，无外部依赖）

## 极光圣诞树（网页版 + 手机版 1.6）

安卓安装包里的网页版，已导出为纯静态页面，手机浏览器直接打开即可玩，无需安装。

- 在线访问：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/
- 手机版 1.6 下载：https://llflqwq1101-oss.github.io/MossyJom/xmas-tree/aurora-tree-1.6.apk
- 旧版 1.3 / 1.5 仍保留

### 分享（送礼 / 收礼，端到端加密）

- 送礼：「圣诞布置 → 分享二维码 → 生成分享二维码」：把祝福语、礼物纸条、相册照片、语音祝福用随机密钥加密后上传到独立仓库 `MossyJom-share`，再生成二维码。
- 收礼：扫码打开 `?share=<id>#k=<密钥>`，页面自动解密显示；只能浏览、点开礼盒听语音，没有编辑入口。
- 仓库里只有密文（`m.bin` / `p-*.bin` / `v.bin`）和一个不含内容的索引；密钥在链接 `#` 后，不发送给服务器。
- 上传 token 不写进代码：第一次分享时在 App 里粘贴一次，只保存在本机 localStorage；建议只授权 `MossyJom-share` 的 Contents 读写。

### 1.5 / 1.6 更新

**1.6**：分享上传接入独立仓库 + 端到端加密；收礼方只读页面。

**1.5**：修复 1.4 启动闪退（旧系统加载 Android 11 全屏接口导致）；礼物盒改为先看到合上的礼盒，再点开箱。

**1.4**：新增《Merry Christmas Mr. Lawrence》等三首内置音乐、横屏沉浸全屏、修复点照片闪蓝。
