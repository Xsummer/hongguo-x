# hongguo-x（红果短剧模块）

适用于 [guoapp](https://github.com/Xanerix/guoapp) 的红果短剧 JS 站源模块，采用 **Web + App 混合架构**，支持：

- **短剧浏览与榜单**：真人剧、漫剧、AI 剧分类与题材筛选、总热播榜 / 真人剧榜 / 漫剧榜 / AI 剧榜（优先官网网页数据，失败自动回退 App 接口）
- **详情与多清晰度播放**：全集选集、多清晰度路线探测、加密视频与备用播放入口解析，以及官网公开预览播放兜底
- **听书与有声小说**：支持 `听书`、`小说` 频道浏览、搜索、章节目录与音频流解析（分集标记 `mediaType: "audio"`）
- **增强能力**：关键词搜索、搜索联想、推荐流、同系列多季关联、实时弹幕、封面修复、元数据补全与目录游标持久化

## 安装说明

本模块使用与官方内置红果模块相同的标识 `id: "hongguo"`（并声明 `aliases: ["hongguoduanju.com", "www.hongguoduanju.com"]`）与版本号 `2.0.0`（高于官方内置 `1.0.18`），可直接覆盖官方内置 `hongguo` 模块：

- 在客户端「模块」页直接安装本模块即可热替换官方内置的 `hongguo` 模块，**无需先卸载内置模块**。
- 与官方内置模块共用原有的追剧、观看记录、已下载视频，以及设备信息与目录游标状态（`provider-states.json`）。
- 由于版本号高于 `1.x`，客户端启动时不会再被随包内置的 `1.x` 模块或 `1.x` 云更新静默覆盖回官方版（仅当未来官方发布高于当前版本的更新时才可能触发云更新）。
- 发布包仅包含根目录 `manifest.json`、`main.js`（以及 `LICENSE`）。

## 运行时与开发约束

- 运行环境为 `guoapp` 嵌入式 `goja` JS 引擎（同步执行，无 `fetch`、`URL`、`Buffer`、`atob`、`TextEncoder` 全局对象）。
- `main.js` 为非压缩、非混淆的单文件代码，单行长度不超过 1000 个字符。
- 剧集与分集 ID 格式与官方内置 `hongguo` 保持兼容（短剧纯数字 `series_id`、兼容旧版 `hg-series-v1:`，听书 `book-<book_id>`、兼容 `audio:<book_id>`），发布后保持兼容不变。

## 本地校验与测试

1. **纯离线单元测试（不联网、使用人工合成 Mock 数据）**：

```sh
node test/offline_test.js
```

2. **CI 同款静态校验（若本地已检出 `guoapp-modules/.github`）**：

```sh
python3 <guoapp-modules/.github>/scripts/check_module.py . --repo hongguo-x
```

3. **在 `guoapp` 本地调试（请在会话外执行，`native/` 目录下）**：

```sh
go run ./cmd/moduletool <模块目录> "{\"action\":\"categories\",\"source\":\"hongguo\"}"
```
