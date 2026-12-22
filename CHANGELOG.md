# Changelog

本项目所有重要变更均记录在此文件。

- 项目地址：[github.com/hxzhang2000/NASMusicTV-Website](https://github.com/hxzhang2000/NASMusicTV-Website)
- 官网与应用本体独立：应用仓库为 [hxzhang2000/NASMusicTV](https://github.com/hxzhang2000/NASMusicTV)。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)（与 `web/package.json` 中的 `version` 保持一致）。

## [Unreleased]

### 待办 / 已知问题
- `web/index.html` 的 `og:image` 仍是相对路径，社交爬虫取不到分享封面；Pages 子路径下也需绝对 URL 才生效（正式入口建议自建域名后填绝对地址）。

## [1.6.0] - 2026-12-22

内容同步（minor）：官网跟随 Android 应用 v2.39.51 → **v2.40.4**，补齐九版（v2.39.52 写真稳定性、v2.39.53/54 E59 林溪木屋、v2.40.0 全局搜索与扁平化界面、v2.40.1 深色对比度、v2.40.2 横屏播放页、v2.40.3 稳定性大修、v2.40.4 E60 雨后青城山）。

### Added
- 特效图集新增 `FOREST_CABIN`（林溪木屋）与 `QINGCHENG_TRAIL`（雨后青城山）两张快照：从应用内置 WebView 场景页实渲染生成，标记「原型对照」并注明待端上实拍；图集总数 32 → **34 张**、公开版可选 30 → **32 套**。雨后青城山仅最高画质档可选，林溪木屋三档可用。
- 首页 What's new 六卡改写为 v2.40.4 口径；下载页「版本说明」新增 v2.39.52 ~ v2.40.4 九条中英摘要；FAQ 新增画质档问题并修正「HTTP API」多后端口径。
- 功能页补入全局搜索弹层、林溪木屋 / 雨后青城山与扁平化选中态；界面预览的可视化、曲库、搜索、关于页描述同步。
- `appChangelog.md` 快照刷新至 v2.40.4（补齐九版 Added / Changed / Fixed 原文），Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.40.4**（versionCode 244，2026-12-21），`APK_SIZE` → 58 MB，`CHANGELOG_RANGE` → `v2.38.15 → v2.40.4`，`recentChangelog` 增九条（v2.40.4 / v2.40.3 / v2.40.0 / v2.39.53 标 NEW）。
- 全站特效口径 30 → **32 套**、图集 32 → **34 张**：首页统计、功能页、Highlights、界面预览、特效图集页、`index.html` meta / JSON-LD、README 同步。
- FAQ / 界面预览「关于」页版本号同步至 v2.40.4；README 同步状态、APK 分发表、What's new 描述与发版口径更新。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 与 `index.html` JSON-LD 统一 1.5.8 → **1.6.0**。

### 说明
- 应用代码已到 v2.40.4，Gitee 最新 Release 当前为 v2.39.51；v2.40.4 APK 已在应用仓库本地构建（60,407,640 字节）但尚未发布。主下载入口为 `/releases/latest`，发版后自动对齐，官网链接无需改动。
- 照片墙转场仍为 70 种。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.8] - 2026-12-13

内容同步（minor）：官网跟随 Android 应用 v2.39.48 → **v2.39.51**，补齐三版（v2.39.49 网络音源 / 播放稳定性、v2.39.50 黑胶唱片封面、v2.39.51 写真样式）。

### Added
- 首页 What's new 六卡改写为 v2.39.51 口径：写真样式、黑胶唱片封面、沉浸页视觉统一、网络音源与缓存稳定性、播放与队列状态修复、交互与反馈补全。
- 功能页「播放控制」补入沉浸播放页封面三态；界面预览「播放页」补充黑胶 / 写真样式与整页模糊封面背景说明；「关于」页版本号同步至 v2.39.51。
- 下载页「版本说明」新增 v2.39.49 ~ v2.39.51 三条中英摘要；FAQ 版本号与 Gitee 最新 Release 口径更新。
- `appChangelog.md` 快照刷新至 v2.39.51（补齐三版 Added / Changed / Fixed 原文），Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.51**（versionCode 236，2026-12-13），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.51`，`recentChangelog` 增三条（v2.39.51 / v2.39.50 标 NEW）。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 与 `index.html` JSON-LD 统一 1.5.7 → **1.5.8**。
- README 同步状态表、APK 分发表、What's new 描述与快照口径更新，并注明发版状态。

### 说明
- 应用代码已到 v2.39.51，应用仓库 tag 最新为 v2.39.48，Gitee 最新 Release 当前为 v2.39.48；v2.39.51 APK 已在应用仓库本地构建但尚未发布。主下载入口为 `/releases/latest`，发版后自动对齐，官网链接无需改动。
- 特效口径不变（公开版 30 套，图集 32 张），照片墙转场仍为 70 种。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.7] - 2026-12-11

内容同步（minor）：官网跟随 Android 应用 v2.39.46 → **v2.39.48**，补齐两版（v2.39.47 后台 CPU / 耗电治理与 HTTP API 多后端聚合、v2.39.48 E58「午夜窗雨」与老电视启动修复）。

### Added
- 特效图集新增 `RAIN_ON_GLASS`（午夜窗雨）端上实拍快照（保留全屏播放的歌词与进度叠加层）：图集总数 31 → **32 张**、公开版可选 29 → **30 套**；页面说明标注「灯塔」「午夜窗雨」均为端上实拍，灯塔仍仅最高画质档可选。
- 首页 What's new 六卡整体改写为 v2.39.48 口径：午夜窗雨、雨景频谱驱动、后台 CPU 409% → 54%、HTTP API 多后端聚合、缓存与网络源可靠性、老电视与播放稳定性。
- 下载页「版本说明」新增 v2.39.47 / v2.39.48 两条中英摘要；功能页补入「午夜窗雨」频谱驱动与后台耗电治理；FAQ 版本号与 Gitee 最新 Release 口径更新。
- `appChangelog.md` 快照刷新至 v2.39.48（补齐两版 Added / Changed / Fixed 原文），Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.48**（versionCode 233，2026-12-11），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.48`，`recentChangelog` 增两条（v2.39.48 / v2.39.47 标 NEW）。
- 全站特效口径 29 → **30 套**、图集 31 → **32 张**：首页统计、功能页、Highlights、界面预览、特效图集页、`index.html` meta / JSON-LD、README 同步；相关描述补入「午夜窗雨」。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 与 `index.html` JSON-LD 统一 1.5.6 → **1.5.7**。
- README 同步状态表、APK 分发表、What's new 描述与快照口径更新，并注明发版状态。

### Removed
- 清理 `docs/snapshot/`：32 张特效快照与 `web/public/effects/` 同名文件完全重复（约 28.5 MB），站点构建与页面均不依赖该目录；`docs/EDGEONE-DEPLOY.md` 已补充清理说明。

### 说明
- 应用代码已到 v2.39.48，应用仓库 tag 最新为 v2.39.48，Gitee 最新 Release 当前为 v2.39.46；v2.39.48 APK 已在应用仓库本地构建但尚未发布。主下载入口为 `/releases/latest`，发版后自动对齐，官网链接无需改动。
- 照片墙转场仍为 70 种。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.6] - 2026-12-09

内容同步（minor）：官网跟随 Android 应用 v2.39.42 → **v2.39.46**，补齐四连发（v2.39.43 灯塔音乐驱动 / 沉浸页焦点与资源释放、v2.39.44 PCM 按需采集与 Jellyfin 载荷削减、v2.39.45 NAS 曲库本地缓存与缓存管理集中、v2.39.46 LX HTTP API 独立音源与 Meting 五端点健康统计）。

### Added
- 下载页「版本说明」新增 v2.39.43 ~ v2.39.46 四条中英摘要；首页 What's new 六卡整体改写为稳定性 / 速度四连发口径。
- 功能页补入 LX HTTP API 与 Meting 五端点、NAS 曲库 Room 缓存、设置页缓存管理、按需 PCM 与灯塔音乐驱动；界面预览的可视化 / 曲库 / 设置 / 关于页描述同步；新增两条 FAQ（NAS 秒显原理、网络音乐源搭配）。
- `appChangelog.md` 快照刷新至 v2.39.46（补齐四版 Added / Changed / Fixed 原文），Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.46**（versionCode 231，2026-12-09），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.46`，`recentChangelog` 增四条（v2.39.46 / v2.39.45 标 NEW）。
- FAQ / 界面预览「关于」页版本号同步至 v2.39.46；`index.html` JSON-LD `downloadURL` 从过期的百度网盘分享改为 Gitee 最新 Release 页面。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 与 `index.html` JSON-LD 统一 1.5.5 → **1.5.6**。
- README 同步状态表、APK 分发表、What's new 描述与快照口径更新，并注明发版状态。

### 说明
- 应用代码已到 v2.39.46，应用仓库 tag 与 Gitee 最新 Release 当前均为 v2.39.42；v2.39.46 APK 已在应用仓库本地构建但尚未发布。主下载入口为 `/releases/latest`，发版后自动对齐，官网链接无需改动。
- 特效口径不变（公开版 29 套，图集 31 张），照片墙转场仍为 70 种。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.5] - 2026-12-06

内容同步（minor）：官网跟随 Android 应用 v2.39.38 → **v2.39.42**，补齐四连发（v2.39.39 专辑 / 本地播放兜底、v2.39.40 艺术家头像、v2.39.41 灯塔效果、v2.39.42 试听版重解析与自动找完整版）。

### Added
- 特效图集新增 `LIGHTHOUSE`（灯塔）一张端上实拍快照（用户提供的实机截图，保留全屏播放时的歌词与进度叠加层）：图集总数 30 → **31**、公开版可选 28 → **29 套**；灯塔仅在最高画质档可选，页面说明中已标注。
- 下载页「版本说明」新增 v2.39.39 ~ v2.39.42 四条摘要（中英双语）；首页 What's new 六卡整体改写为四连发口径。
- 功能页补入试听重解析 / 自动找完整歌曲 / 扩展重解析范围与艺术家头像多级来源；播放页、设置页与 K 歌相关界面描述同步。
- `appChangelog.md` 快照刷新至 v2.39.42（应用 CHANGELOG 已精简为成果清单，本次补齐四版 Added / Changed / Fixed 原文）。

### Changed
- `APK_VERSION` → **v2.39.42**（versionCode 227，2026-12-06），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.42`，`recentChangelog` 增四条（v2.39.42 / v2.39.41 / v2.39.40 标 NEW）。
- 全站特效口径 28 → **29 套**、图集 30 → **31 张**：首页统计、功能页播放控制、首页 Highlights、界面预览、特效图集页、FAQ、`index.html` meta / JSON-LD、README 同步；相关描述补入灯塔与最高画质档说明。
- FAQ / 界面预览「关于」页版本号同步至 v2.39.42；README 同步状态、APK 分发表、What's new 描述与「Gitee 最新 Release 已到 v2.39.42」口径更新。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 与 `index.html` JSON-LD 统一 1.5.4 → **1.5.5**。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.4] - 2026-12-02

内容同步（minor）：官网跟随 Android 应用 v2.39.35 → **v2.39.38**，补齐三连发（v2.39.36 增量审查修复 / v2.39.37 退出黑屏等待修复 / v2.39.38 K 歌页默认模式与老电视设置页崩溃修复）。

### Added
- 下载页「版本说明」新增 v2.39.38 / v2.39.37 / v2.39.36 三条摘要（中英双语）：K 歌页默认伴唱 / 原唱开关、设置页 VerifyError 拆分、退出确认路径瘦身、搜索命中口径与艺术家相关性、磁带小键盘 Enter 与搜索网格 key、电视端「我的页面」歌名完整显示。
- 功能页「设置与个性化」补入「歌词与 K 歌 · K歌页面」默认模式项；界面预览的 K 歌页与设置页描述同步说明。
- `appChangelog.md` 快照刷新至 v2.39.38（补齐三版 Added / Changed / Fixed 原文），Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.38**（versionCode 223，2026-12-02），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.38`，`recentChangelog` 增三条（v2.39.38 / v2.39.37 标 NEW）。
- 首页 What's new 六卡整体改写为三连发口径；界面预览「关于」页与 FAQ 的版本号 → v2.39.38，FAQ 体积说明补充「v2.39.32 起关闭 R8」；`site.tsx` 安装包体积注释同步。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.5.3 → **1.5.4**，`web/index.html` JSON-LD `version` 同步；README 当前同步状态、APK 分发表、What's new 描述与版本说明一并更新（顺带修正上一版遗留的 v2.39.34 / 43 MB 旧口径）。

### 说明
- 应用仓库已打 tag 至 v2.39.36，Gitee 最新 Release 当前也为 v2.39.36；v2.39.37 / v2.39.38 尚未发版。主下载入口为 `/releases/latest`，发版后自动对齐。
- 特效口径不变（公开版 28 套，图集 30 张），照片墙转场仍为 70 种。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.3] - 2026-11-30

内容同步（minor）：官网跟随 Android 应用 v2.39.34 → **v2.39.35**，补入 E56「磁带」频谱效果。

### Added
- 特效图集新增 `CASSETTE_TAPE`（磁带）一张快照，图集总数 29 → 30、公开版可选 27 → **28 套**；该快照取自应用设计对照原型（V13 定稿）的实渲染，页面以「原型对照」角标与说明标注，端上实拍待替换。
- 下载页「版本说明」新增 v2.39.35 摘要（磁带效果、遥控器 / 手机走带操作、四行队列标签与三轮对照原型 + 两轮上机修订），中英双语同步。
- `appChangelog.md` 快照刷新至 v2.39.35，Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.35**（versionCode 220，2026-11-30），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.35`，`recentChangelog` 增一条（仅最新版标 NEW）。
- `APK_SIZE` 43 MB → **56 MB**：v2.39.32 起 release 关闭 R8，安装包体积随之增长；FAQ 体积说明与版本号同步。
- 首页 What's new 六卡整体改写为磁带效果口径（VU 真值驱动、遥控器走带、手机点击命中、队列标签与艺术家、三轮原型修订、上机细节）。
- 全站特效口径 27 → 28 套：首页统计、功能页播放控制、首页 Highlights、界面预览、特效图集页、页脚与站点副标题、`index.html` meta / JSON-LD 同步；JSON-LD `version` 更正为 1.5.3。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.5.2 → **1.5.3**。

### 说明
- 截至同步时 v2.39.35 已在本仓库打 tag，Gitee Release 是否发版以实际页面为准；主下载入口为 `/releases/latest`，发版后自动对齐。
- 照片墙转场仍为 70 种，本次未改动。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.2] - 2026-11-30

内容同步（patch）：官网跟随 Android 应用 v2.39.31 → **v2.39.34**，补入 11-29 三连发修复。

### Added
- 下载页「版本说明」新增 v2.39.34 / v2.39.33 / v2.39.32 摘要，中英双语同步。
- `appChangelog.md` 快照刷新至 v2.39.34，Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.34**（versionCode 219，2026-11-29），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.34`，`recentChangelog` 增三条（仅最新版标 NEW）。
- 首页 What's new 标题 / 导语改为「四连发修复」口径，第六卡改为「四连发修复：崩溃到搜索」；界面预览设置页版本描述与 FAQ 体积说明同步 v2.39.34。
- 功能页补入「任意页签搜歌」与快选器的电视适配说明（OK 键等同 Enter、按中央条目确认、拨盘不抢焦点）；中英词典同步。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.5.1 → **1.5.2**。

### 说明
- 截至同步时，v2.39.29 ~ v2.39.34 均未发版；主下载入口仍为 Gitee `/releases/latest`，发布后自动对齐。
- 站点静态文案保持「公开版可选 27 套特效 / 照片墙 70 种转场」口径，本次为纯修复版本，未改动数量。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.1] - 2026-11-29

内容同步（patch）：官网跟随 Android 应用 v2.39.30 → **v2.39.31**，补入统计页崩溃修复与 Android 5.x / 6.x 兼容。

### Added
- 下载页「版本说明」新增 v2.39.31 摘要（打开统计页即崩溃的初始化顺序 NPE、API 22/23 的 `NoSuchMethodError`），中英双语同步。
- `appChangelog.md` 快照刷新至 v2.39.31，Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.31**（versionCode 216，2026-11-28），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.31`。
- 首页 What's new 标题 / 导语改为两连发修复口径，第六卡改为「崩溃修复与弱网细节」；界面预览设置页版本描述与 FAQ 体积说明同步 v2.39.31。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.5.0 → **1.5.1**。

### 说明
- 截至同步时，v2.39.31 在应用仓库尚未提交为 tag，也未发版；主下载入口仍为 Gitee `/releases/latest`，发布后自动对齐。
- 站点静态文案保持「公开版可选 27 套特效 / 照片墙 70 种转场」口径，本次为纯修复版本，未改动数量。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS。

## [1.5.0] - 2026-11-28

内容同步（minor）：官网跟随 Android 应用 v2.39.28 → **v2.39.30**，补齐路线图 v2.3 的七项功能与 20 项审阅修复。

### Added
- 下载页「版本说明」新增 v2.39.30（20 项审阅修复）与 v2.39.29（七项路线图功能）两条摘要，中英双语同步。
- 功能模块补入新能力：播放控制增「响度归一 / 无缝播放 / 弱网预刷」三条；曲库增「元数据整理与重复项合并 / 歌单移植」；我的页增「年度听歌报告 / 歌单导出与推送」；手机适配增「4×2 桌面小组件 / 外部播放控制」。
- `appChangelog.md` 快照刷新至 v2.39.30，Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.30**（versionCode 215，2026-11-28），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.30`；首页 What's new 六卡整体改写为响度归一与无缝播放、歌单导出与续传推送、统一搜索口径、元数据整理去重、年度报告与桌面小组件、弱网易播与 20 项修复。
- 界面预览「设置」描述与 FAQ 安装包体积说明的版本号同步到 v2.39.30。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.4.1 → **1.5.0**。

### 说明
- 截至同步时，v2.39.29 / v2.39.30 代码已就绪但尚未发版；主下载入口为 Gitee `/releases/latest`，发布安装包后自动对齐，无需改官网链接。
- 站点静态文案保持「公开版可选 27 套特效 / 照片墙 70 种转场」口径，本次应用迭代未改动这两项数量。

### 验证
- `npm run build`（tsc + vite + dist 同步）通过，构建期 CHANGELOG 最新版与 `APK_VERSION` 对账一致（无 `[app-changelog]` 告警）。
- `npm run smoke`（双语 / 六路由 / `?lang=` 直达 / 零运行时错误）PASS；本机缺 jsdom，以项目根临时安装的 jsdom 经 `NODE_PATH` 注入后执行。

## [1.4.1] - 2026-11-25

内容同步（patch）：官网跟随 Android 应用 v2.39.27 → **v2.39.28**，补入双轴审查修复与浅色遮罩增补。

### Added
- 下载页「版本说明」新增 v2.39.28 摘要（14 项全仓库双轴审查修复），v2.39.27 摘要补入浅色主题遮罩整屏一体、可透见下层与重复队列项按真实索引播放。
- `appChangelog.md` 快照刷新至 v2.39.28，并同步替换 v2.39.27 段落中新增的浅色适配条目。

### Changed
- `APK_VERSION` → **v2.39.28**（versionCode 213，2026-11-25），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.28`；首页 What's new 六卡、中英 FAQ、版本摘要与关于页版本描述同步改写。
- Quick Dial 功能说明补入浅色遮罩与重复队列项修复；首页动态导语迭代版本数 28 → 29。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.4.0 → **1.4.1**。

### 说明
- Gitee 最新 Release 已由 v2.39.20 补齐到 v2.39.27；v2.39.28 尚未发版，发布安装包后主下载按钮自动对齐，无需改链接。

### 验证
- `npm run build`（tsc + vite + dist / build 同步）通过，CHANGELOG 最新版与 `APK_VERSION` 对账无告警。
- `npm run smoke`（双语 / 六路由 / 零运行时错误）PASS；Vite 清理临时目录被沙箱拦截时，手动清理 `.tmp-smoke-dist/` 后重跑即过。

## [1.4.0] - 2026-11-24

内容同步（minor）：官网跟随 Android 应用 v2.39.20 → **v2.39.27**，补齐 Quick Dial 快选器与七版更新摘要。

### Added
- 新增「半圆快速选择器 Quick Dial」功能模块与首页亮点卡：搜索快填、播放页队列快切、按类别热度统计的历史查询，只列本类别历史并支持设置页分类查看与清除。
- 下载页「版本说明」新增 v2.39.27 ~ v2.39.21 共 7 条摘要（Quick Dial、拼音搜索全链路修复、播放 / 队列 / K 歌 / MV 稳定性、外部存储与定位、两轮代码审查整改）。
- `appChangelog.md` 快照刷新至 v2.39.27，Docker / CI 构建可解析最新应用更新内容。

### Changed
- `APK_VERSION` → **v2.39.27**（versionCode 212，2026-11-23），`CHANGELOG_RANGE` → `v2.38.15 → v2.39.27`，首页 What's new 六卡、关于页版本描述与中英 FAQ 同步改写。
- 功能模块数 18 → 19（站点文案由数据自动推导），曲库搜索文案补入全拼 / 多词 / 切 Tab 重搜与就地结果。
- 网站版本号 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.3.5 → **1.4.0**。

### 说明
- 截至同步时，Gitee 最新 Release 仍为 v2.39.20；主下载按钮指向 `/releases/latest`，发布 v2.39.27 安装包后官网自动对齐，无需改链接。

### 验证
- `npm run build`（tsc + vite + dist / build 同步）通过，CHANGELOG 最新版与 `APK_VERSION` 对账无告警。
- `npm run smoke`（双语 / 六路由 / 零运行时错误）PASS；本机缺少 jsdom，临时以 `NODE_PATH` 指向隔离安装的 jsdom 后执行。

## [1.3.5] - 2026-11-17

首页 Hero 微调（patch）：移除首屏「看看能做什么」按钮，四个按钮挤在一行被右侧电视主视觉覆盖。

### Removed
- 首页 Hero 操作栏移除「看看能做什么」（跳转 `/features`）链接按钮，其余下载 APK / GitHub 源码 / Gitee 源码三个按钮保持不变。
- 中英词典删除首页键 `home.explore`（`zh-CN` / `en-US` 的 `pages`）。

### 说明
- `/features` 页面本身保留，仍可通过顶部导航进入；仅去掉首屏该入口按钮。
- 网站版本 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.3.4 → **1.3.5**。

### 验证
- `npm run build`（含 `tsc --noEmit`）通过。

## [1.3.4] - 2026-11-17

下载渠道精简（patch）：移除百度网盘下载入口，仅保留 Gitee 最新 Release 页作为主下载渠道。

### Removed
- 移除百度网盘备用下载：删除 `APK_PAN_URL` / `APK_PAN_CODE` 常量、下载页首屏与 APK 面板的「百度网盘备用」按钮、提取码提示与体积说明。
- 中英词典删除下载相关键 `panBackupBtn` / `panBackupNote` / `panCodeLabel` / `panCodeHint` / `panSize`；`panWhy` 更名 `sizeWhy`、样式类 `apk-pan-note` 更名 `apk-size-note`（文案已改为纯 Gitee 说明）。
- README「APK 分发」移除百度备用行与相关表述，标题改为「Gitee 最新 Release 页」。

### Changed
- 下载页 FAQ 与说明文案去掉百度备用措辞；「无需提取码」保留为 Gitee 的优点说明。
- 产品功能里的百度网盘音乐源（音源聚合、FAQ、版权声明等）**保持不变**，仅移除下载分发渠道。
- 网站版本 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.3.3 → **1.3.4**。

### 验证
- `npm run build` 通过；`npm run smoke` 六路由渲染、中英切换零运行时错误。

## [1.3.3] - 2026-11-17

下载入口再调整（patch）：主下载按钮由固定 APK 直链改为打开 Gitee 最新 Release 页面，自动跟随新版。

### Changed
- `APK_DOWNLOAD_URL` 由固定直链 `APK_GITEE_URL` 改为 `APK_GITEE_LATEST`（`{giteeRepo}/releases/latest`）；浏览器访问实测 302 → `/releases/tag/v2.39.20` 正常显示 Release 页，发版后链接自动指向最新版，无需改官网。固定直链常量 `APK_GITEE_URL` 保留备用。
- 主按钮文案改为「下载最新版（{version}）」，首屏 / APK 面板 / 顶栏提示改为「打开 Gitee 最新 Release 页面，在附件中下载 APK」语义；百度网盘仍为备用直链。
- 中英 `desc` / `downloadBtn` / `directDownload` / `giteeDirectHint` / `licenseNote` / `panWhy` / `releaseDesc` / FAQ 同步；`downloadBtn` 不再传 `size` 参数。
- README「APK 分发」章节重写：说明 `/releases/latest` 的浏览器行为、curl Accept 头差异、以及 Gitee 不支持 `releases/latest/download/<文件>` 的约束。
- 网站版本 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.3.2 → **1.3.3**。

### 验证
- `/releases/latest` 带浏览器头实测：HTTP 302 → `/releases/tag/v2.39.20` → HTTP 200 正常显示 Release 页。

## [1.3.2] - 2026-11-17

下载入口调整（patch）：主下载从百度网盘改为 Gitee Release 的 APK 直链，百度降为备用。

### Changed
- `APK_DOWNLOAD_URL` 由百度网盘改为 Gitee Release APK 直链 `APK_GITEE_URL`（由 `APK_VERSION` + `APK_FILE_NAME` 自动推导，已实测匿名 HTTP 200 可取 44.5 MB APK，无需 token / 登录）。
- 下载页主 CTA、首屏提示、APK 面板操作区、顶栏下载按钮统一改为 Gitee 语义；百度网盘保留为备用入口（新增「百度网盘备用」按钮 + 提取码降级为备用说明）。
- FAQ「为什么改用百度网盘下载」改为「为什么主下载链接是 Gitee」，中英 `desc` / `licenseNote` / `panWhy` / `apkNote` / `releaseDesc` 等文案同步。
- README「APK 分发」章节重写：说明 Gitee 主链接推导规则、匿名直链可用性，以及 Gitee 不支持 `releases/latest/download/<文件>`（会 404）须带版本号的约束。
- 网站版本 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.3.1 → **1.3.2**。

### 验证
- Gitee 直链实测：HEAD 302 → `attach_files/.../download`，跟随重定向 HTTP 200，拿到完整 44,537,948 字节 APK。

## [1.3.1] - 2026-11-17

内容同步（patch）：跟随 Android 应用 v2.39.20，并在全站显著位置补充 Gitee 开源与下载入口。

### Added
- 首页 Hero 新增「Gitee 源码」按钮（国内访问更快），与 GitHub 源码并列。
- 关于页社区区新增「Gitee 仓库」按钮；下载页首屏新增「从 Gitee 下载」按钮（Gitee Releases）。
- 中英词典新增 `home.giteeSource` / `aboutPage.giteeBtn` / `downloadPage.giteeReleasesPrimary` 键。

### Changed
- 应用版本 v2.39.18 → **v2.39.20**（versionCode 203 → 205），APK 文件名、版本徽标、首页 What's new、关于页截图描述同步更新。
- 版本说明追加 v2.39.19（Gitee 国内镜像）与 v2.39.20（老电视天气 / 日志保留修复）；`appChangelog.md` 快照刷新至 v2.39.20。
- FAQ / 关于页文案补充 Gitee 镜像说明；首页 What's new 导语迭代版本数 19 → 21。
- 网站版本 `package.json` / `web/package.json` / 两处 `package-lock.json` 统一 1.3.0 → **1.3.1**。

### 验证
- `npm run build` 通过；`npm run smoke` 六路由渲染、中英切换零运行时错误。

## [1.3.0] - 2026-11-17

体验与工程质量升级（minor）：性能、SEO、可访问性、明暗主题切换与代码质量多维度优化。

### Added
- 新增明 / 暗主题切换（导航栏按钮）：由 `<html data-theme>` 驱动，`localStorage` 持久化，`index.html` 内联脚本预设避免首屏闪烁；浅色模式仅翻转页面色令牌，TV 外框 / mockup / 截图框保留深色。
- 新增 `robots.txt` 与覆盖 6 个路由的 `sitemap.xml`；`index.html` 增加 `canonical` 链接与 `SoftwareApplication` JSON-LD 结构化数据。
- 新增 Skip Link（可聚焦、避开吸顶导航）、回到顶部按钮、灯箱完整焦点陷阱（Tab / Shift+Tab 在灯箱内循环）。
- 下载页 FAQ 改为原生 `<details>` 折叠；更新记录默认展示 3 条并提供「展开全部 / 收起」。
- 功能页左侧锚点导航新增滚动同步高亮（IntersectionObserver）。
- 新增共享 `useToggle` hook，统一首页截图卡片的「模拟图 / 实机截图」切换。

### Changed
- 百度统计 `hm.js` 改为 `DOMContentLoaded` 后延迟加载，不再阻塞首屏（UrlChangeTracker 逻辑不变）。
- 所有截图 `img` 补充 `width` / `height`（降低 CLS），首页 Hero 主视觉加 `fetchPriority="high"`。
- 字体声明由未加载的 Inter / JetBrains Mono 统一为系统字体栈。
- 设计令牌统一到 `styles.css` 的 `:root` 作为全站唯一来源，`home.css` 的 `.tv-home` 改为继承，消除重复定义。
- 网站版本号 `package.json` / `web/package.json` / `web/package-lock.json` 统一 1.2.2 → **1.3.0**。

### 验证
- `npm run build` 通过；`npm run smoke`（jsdom 运行时冒烟）六路由渲染、中英切换、`?lang=` 直达均通过，零运行时错误。

## [1.2.2] - 2026-11-16

内容补齐（patch）：特效图集对齐应用 v2.39.18 的 29 套 VisualizerTheme，私有快照显式标注版权状态。

### Added
- 特效图集新增 7 张端上实拍快照：街机合集、生态地球、旷野公路、像素城市、歌词舞台、照片墙、千里江山（来源 `docs/snapshot/`，同步至 `web/public/effects/`）。
- `EffectShot` 新增 `restricted` 字段；像素城市 / 旷野公路标记为版权未公开，卡片右上角与灯箱均显示标注，不计入「公开版可选」计数。

### Removed
- 图集移除 3 套应用已下线的历史效果：心跳（`ECG_WAVE`）、反馈残像（`MILKDROP_FEEDBACK`）、歌词点阵（`LYRICS_DOT_MATRIX`，已被歌词舞台吸收）。中英词典对应条目同步删除。

### Changed
- 图集页计数改为动态推导：`effects.length` = 29 张快照，`publicEffectCount` = 27 套公开可选，与应用公开版口径一致；页脚说明按版权状态区分。
- 中英词典 `effects.names` 补齐 7 项、移除 3 项，两侧键保持齐平；`effectsPage.note` 改为带计数插值的新文案。
- 网站版本号 `package.json` / `web/package.json` / `web/package-lock.json` 统一 1.2.1 → **1.2.2**。

## [1.2.1] - 2026-11-16

维护版（patch）：兼容帽子云静态网站默认输出目录 `build`，补齐双平台部署文档。

### Added
- 新增 `scripts/sync-build-dir.cjs`：把根 `dist/` 同步一份到 `build/`，兼容帽子云在 `framework: none` 时按 CRA 默认选择的输出目录。
- 新增 `docs/MAOZIYUN-DEPLOY.md`：记录 `"/src/build": not found` 的根因、控制台改 `dist` 的步骤、仓库侧兜底方案、验收清单，以及与 EdgeOne Makers 的配置差异。
- 根 `package.json` 拆出 `build:web` / `build:sync` 两个子脚本，`build` 保持单一入口不变。

### Changed
- `.dockerignore` 排除根 `dist/` 与 `build/`，避免本地残留产物被拷进构建上下文。
- `.gitignore` 新增 `.workbuddy/`，避免工作区记忆数据进入版本库。
- README 新增「部署（帽子云 · 静态网站）」章节，同步状态表与版本说明更新为 1.2.1，目录结构补 `scripts/` 与第二份部署文档。
- 网站版本号 `package.json` / `web/package.json` / `web/package-lock.json` 统一 1.2.0 → **1.2.1**。

### Fixed
- 修复帽子云部署报 `"/src/build": not found`：平台把 `outputDir` 设成 `build` 而 Vite 产物在 `dist/`。现控制台改 `dist` 与仓库侧 `build/` 副本双保险。
- 修复 `npm run build` 在根目录执行时无 `build/` 产物的问题。

> 备注：帽子云日志里的 `nas-music-tv-website@1.0.5` / `web@1.1.0` 表明平台拉的是旧提交；本次改动需推送到其绑定仓库后才会生效。

## [1.2.0] - 2026-11-16

内容同步 + 版式升级（minor）：官网整体对齐应用 v2.38.15 → **v2.39.18**（跨 19 个版本），修复腾讯云 EdgeOne Makers 部署失败，并接入 Gitee 同步与百度网盘分发。

### Added
- 新增 `edgeone.json`：声明 `installCommand` / `buildCommand` / `outputDirectory: ./dist` / `nodeVersion` / SPA `rewrites` / 静态资源 `headers`，把云部署配置固化进仓库，不再依赖控制台手工填写。
- 新增 `docs/EDGEONE-DEPLOY.md`：记录 20,000 文件数上限与 25 MiB 单文件上限的成因、三层修复、控制台步骤、验收清单与常见错误对照表。
- 首页新增「What's new」六卡区块（`tv-whatsnew-grid`），集中呈现 v2.39.x 的六套新画面特效、照片墙 70 种转场、浅色主题、洛雪音源、电视实测修复与两轮全库审查；Hero 增加应用版本徽标。
- Highlights 由 9 张扩到 **12 张**（新增「六套全新画面特效」「浅色主题与焦点高亮」「音乐源独立总开关」）；功能模块由 16 个扩到 **18 个**（新增「洛雪音源与取链」「主题与无障碍」）。
- 首页统计由 4 项扩到 **5 项**：新增「照片墙转场 70」；可视化特效由 26 更正为公开版可选 **27 套**。
- 中英词典同步 `changelog.v2_39_*` 共 8 条版本摘要（覆盖 v2.39.6 → v2.39.18），`CHANGELOG_RANGE` 更新为 `v2.38.15 → v2.39.18`。
- 下载页新增百度网盘提取码展示、网盘分发原因说明与 Gitee Releases 备用入口；页脚新增 Gitee 仓库 / Releases 链接。
- FAQ 新增「为什么改用百度网盘下载？」；中英双语同步。

### Changed
- **APK 分发改为百度网盘分享**：v2.39.18 安装包 43 MB 超过 EdgeOne Makers 单文件 25 MiB 上限，改由网盘（链接 + 提取码 `8gbt`）作为国内主入口，GitHub / Gitee Releases 保留为历史版本与备用入口。全站下载按钮由站内直链改为外链。
- `site.tsx`：新增 `APK_PAN_URL` / `APK_PAN_CODE` / `APK_SIZE` / `APK_DIRECT_URL` / `APK_RELEASES_GITEE` 与 Gitee 仓库地址；`APK_VERSION` → `v2.39.18`；`stats` 与 `highlights` / `featureModules` 扩项。
- `vite.config.ts`：APK 拷贝插件默认关闭（仅 `INCLUDE_APK=1` 时供自建部署使用），避免产物含超限大文件；CHANGELOG 解析兼容转义方括号 `\[v2.39.18]` 与普通 `>` 摘要，并限制每分区 6 条 / 单条 140 字，避免下载页被几十条条目灌满。
- 应用 CHANGELOG 快照 `web/src/data/appChangelog.md` 刷新为 v2.39.x 全量段落（体积由 412 KB 降至约 60 KB）。
- 中英文案全面同步应用最新状态：特效 26 → 27 套、照片墙转场 43 → 70 种、主题由暗色开关改为跟随系统 / 深色 / 浅色三态、补入焦点高亮、洛雪音源、音乐源总开关、拍摄日期水印、NAS 自动扫描、日志分级等；界面预览「关于页」版本号改为 v2.39.18。
- `.gitignore` 补齐 `web/dist/`、`dist/`、`download/*.apk`、`.codegraph/`、`.claude/`、`.workbuddy-ai/`；旧 APK 从 git 索引移除（本地文件保留）。
- README 重写：新增「当前同步状态」表、EdgeOne Makers 部署章节、百度网盘分发表与 Gitee 链接，目录结构补 `edgeone.json` / 部署文档。
- 网站版本号 `web/package.json` 与根 `package.json` 统一为 **1.2.0**。

### Fixed
- 修复腾讯云 EdgeOne Makers 部署报 `File count exceeds the per-build limit: 20,127 files found, maximum 20,000`：根因是输出目录被设成项目根目录，把 `npm install` 生成的约 19,955 个 `node_modules` 文件一起当产物上传。修复后产物为 **48 个文件 / 约 28.8 MB / 最大单文件 < 2 MB**。
- 预防 `File size limit exceeded ... 25 MiB`：43 MB 的 APK 不再进入产物。
- 修复 SPA 深链在云平台上 404：通过 `rewrites: /* → /index.html`。
- 修复应用 CHANGELOG 解析失败（转义方括号）导致下载页「更新内容」块被隐藏。

## [1.1.0] - 2026-10-23

小功能版（minor）：全站上线英文版本，支持顶栏中 / EN 界面语言即时切换，并建成统一的多语言管理体系。

### Added
- 新增多语言体系 `web/src/i18n/`：中英词典（`locales/zh-CN` 与 `locales/en-US`，按 common / highlights / features / screens / support / pages 分片维护，英文词典受中文词典推导类型约束，缺键编译期报错）、点分路径翻译函数（`t` 字符串 / `ta` 数组 / `tv` 结构化值，支持 `{param}` 插值）、语言 store（localStorage 持久化 + 浏览器语言推断 + `useSyncExternalStore` 订阅）、`I18nProvider`（antd locale、`<html lang>`、`document.title` 随语言同步）。
- 新增 URL 查询参数直达语言：任意页面加 `?lang=en` / `?lang=zh` 即以对应语言打开（显式参数优先级最高并写回 localStorage），`index.html` 挂载前预设脚本同步支持，适合分享固定语言版本的链接。
- 顶栏新增「中 / EN」语言切换开关（`LanguageSwitch` 组件 + `.lang-switch` 样式），点击即切换全站界面语言，刷新后保持选择；`index.html` 增加挂载前语言预设脚本，避免刷新闪烁。
- 新增运行时冒烟护栏：`vite.smoke.config.ts`（IIFE 打包）+ `scripts/runtime-smoke.cjs`（jsdom 执行，断言双语渲染、语言切换、六路由渲染、零运行时错误），`npm run smoke` 可重复执行。

### Changed
- `data/site.tsx` 剥离全部界面文案，只保留图标 / 稳定 key / 版本号 / 外链；文案（站点信息、统计、Highlights、16 个功能模块、17 个界面、FAQ、版本摘要、API 清单、特效名）全部迁入中英词典，页面经 `useI18n()` 取值。
- `data/effects.ts` 移除效果名（改按枚举名从词典 `effects.names.<ENUM>` 取）；`data/screenshots.ts` 的 `screenShots` 键由中文名改为稳定 key（与 `screenKeys` 对应）。
- antd 的 `ConfigProvider`（深色算法 + 品牌色）由 `main.tsx` 迁入 `I18nProvider`，随语言切换注入 `zh_CN` / `en_US` 组件库语言。
- 网站版本号 `web/package.json` 1.0.8 → 1.1.0。

## [1.0.8] - 2026-10-17

小版本（patch）：接入 GitHub Pages 发布通道，并移除关于页的「推荐工具」卡片。

### Added
- 新增 GitHub Pages 发布工作流 `.github/workflows/deploy-pages.yml`：推送 `main` 即构建并部署到项目站点，产物复制 `index.html → 404.html` 承接深链回退（Pages 无 `try_files`），`web/public/.nojekyll` 关闭 Jekyll 处理。
- 站点支持子路径部署：Vite `base` 由 `VITE_BASE` 注入（默认 `/`，NAS / Docker 产物不变），路由 `basename`、`APK_DOWNLOAD_URL`、`EFFECTS_DIR` 统一跟随 `import.meta.env.BASE_URL`。

### Changed
- 移除关于页「推荐工具」卡片（bolt.new 推广与外链），该组卡片由 4 张减为 3 张；「版权说明」改为横跨两列，避免 2 列网格末行留空。
- 网站版本号 `web/package.json` 1.0.7 → 1.0.8。

## [1.0.7] - 2026-10-17

小功能版（minor）：新增「特效图集」页面，集中展示可视化舞台各效果的画面快照。

### Added
- 新增 `/effects` 特效图集页（`web/src/pages/EffectsPage.tsx`）：25 张端上实拍快照的响应式网格（4/3/2/1 列自适应），点击任意画面进入灯箱放大浏览（←/→ 切换、Esc 关闭、首尾循环、焦点管理与 reduced-motion 适配），图片懒加载并带加载失败降级占位。
- 新增单一数据源 `web/src/data/effects.ts`：枚举名 → 中文效果名对照表（25 条），页面与灯箱共用，计数由数组长度推导。
- 图集素材入库：快照源目录 `docs/snapshot/`，站点静态目录 `web/public/effects/`（构建随站点发布）。

### Changed
- 顶栏导航与页脚「产品」链接列新增「特效图集」入口（界面预览之后）。
- 首页 Highlights「可视化特效库」卡片整卡改为链接至 `/effects`，附「查看特效图集 →」提示。
- 网站版本号 `web/package.json` 1.0.6 → 1.0.7。

## [1.0.6] - 2026-10-17

维护版（patch）：随应用 v2.38.12 → v2.38.15 同步官网文案与最新 APK。

### Changed
- 最新 APK 版本 `APK_VERSION` 由 `v2.38.11` 升到 `v2.38.15`（`download/` 与 `dist/download/` 下的 APK 已同步替换，下载页文件名与直链自动推导）。
- 下载页「更新摘要」改为 v2.38.12 → v2.38.15 四条（`recentChangelog` + `CHANGELOG_RANGE`）：新增第 25 套「鸟群」与第 26 套「大漠孤烟」、播放统计「最爱歌手」拆分合唱曲目、K 歌分离失败详情与设备诊断。
- 可视化特效计数由 24 套更正为 **26 套**（首页统计、Highlights、功能特性与界面预览统一更新，效果列表补入「鸟群」「大漠孤烟」）。
- 功能特性补入「分离失败诊断」与播放统计「最爱歌手按人分列」条目；设置页界面预览文案补「上次分离失败详情」。
- 应用 CHANGELOG 快照 `web/src/data/appChangelog.md` 刷新至 v2.38.15。
- 网站版本号 `web/package.json` 1.0.5 → 1.0.6；README 同步版本号与 `APK_VERSION` 示例。

## [1.0.5] - 2026-10-15

维护版（patch）：随应用 v2.38.8 → v2.38.11 同步官网文案与最新 APK。

### Changed
- 最新 APK 版本 `APK_VERSION` 由 `v2.38.7` 升到 `v2.38.11`（`download/` 与 `dist/download/` 下的 APK 已同步替换，下载页文件名与直链自动推导）。
- 下载页「更新摘要」改为 v2.38.8 → v2.38.11 四条（`recentChangelog` + `CHANGELOG_RANGE`）：新增第 23 套「迷雾之战」与第 24 套「雪松」、K 歌页升降调 / 变速即时试听、网络歌曲 301 重定向解析修复与心跳波形修复。
- 可视化特效计数由 22 套更正为 **24 套**（首页统计、Highlights、功能特性、界面预览与 ScreensPage / HomePage 提示文案统一更新，效果列表补入「迷雾之战」「雪松」）。
- K 歌页界面预览文案补「即时试听：弹窗内 ←/→ 换档当场生效，确定才保存」。
- 应用 CHANGELOG 快照 `web/src/data/appChangelog.md` 刷新至 v2.38.11。
- 网站版本号 `web/package.json` 1.0.4 → 1.0.5；README 同步版本号与 `APK_VERSION` 示例。

## [1.0.4] - 2026-10-11

维护版（patch）：随应用 v2.38.3 → v2.38.7 同步官网文案与最新 APK 版本。

### Changed
- 最新 APK 版本 `APK_VERSION` 由 `v2.38.2` 升到 `v2.38.7`（`download/` 下的 APK 已同步替换，下载页文件名与直链自动推导）。
- 下载页「更新摘要」改为 v2.38.3 → v2.38.7 五条（`recentChangelog` + `CHANGELOG_RANGE`）：本地音乐总开关与权限瘦身、飞牛访问码、太阳系 / 海边 / 明月等可视化改动、网络搜索艺人全量展开与「可能无版权」标注。
- 首页统计与 Highlights、功能特性（网络音乐 / 本地音乐 / 播放控制 / 设置 / 手机适配 / 曲库浏览）、界面预览（可视化舞台 / 设置页 / 连接页 / 关于页）文案同步应用最新状态：可视化特效由 21 套更正为 **22 套**（新增「明月」），补入应用内音量、可视化画质三档、本地音乐总开关、飞牛访问码等条目。
- 删除「电池优化白名单引导」等已随应用权限瘦身下线的描述（应用不再申请存储 / 通知 / 麦克风权限，也不再引导加入电池优化白名单）；各页面残留的「30+ 套特效」统一更正为 22 套。
- FAQ 新增「为什么安装后没有自动扫描本地音乐」与「搜索里标注『可能无版权』的歌能播吗」两条。
- 应用 CHANGELOG 快照 `web/src/data/appChangelog.md` 刷新至 v2.38.7。
- 网站版本号 `web/package.json` 1.0.3 → 1.0.4；README 同步版本、下载说明与目录结构（补 `download/`）。

## [1.0.3] - 2026-09-22

维护版（patch）：下载页改版，新增 APK 站内直链下载。

### Added
- 下载页新增「直接下载最新 APK」站内直链与最新版本信息卡（版本号、APK 文件名、覆盖安装提示、GitHub Release 入口），点击即下载，不再绕跳外部页面。
- 仓库根目录 `download/` 接入构建：新增 Vite 插件，构建时自动将 `download/*.apk` 拷入 `dist/download/` 随站点发布（Docker 镜像同样生效）；dev server 同样提供 `/download/` 直链（仅允许纯 `.apk` 文件名，防路径穿越）。
- `site.tsx` 新增 `APK_VERSION` 作为最新 APK 版本唯一来源：文件名（`v2.36.6` → `NASMusicTV-release-v2-36-6.apk`）、下载直链、页面展示版本号均由版本号自动推导，发新版只需替换 `download/` 下的 APK 并改一处常量。
- FAQ 新增「新版本发布后怎么更新」（覆盖安装保留数据）。
- 下载页最新版本卡片内嵌应用最新版「更新内容」：构建时解析应用仓库 `CHANGELOG.md` 最新一节（版本 / 日期 / 摘要 / 新增修复条目）注入页面；本地构建优先读 `../NASMusicTV/CHANGELOG.md`，Docker / CI 回落 `web/src/data/appChangelog.md` 快照。

### Changed
- 下载页重排：原「选择对应架构」改为「一个 APK，全设备适配」（手机 / 平板 / 电视·盒子 / 模拟器四张设备卡），三种架构（ARM64 / ARMv7 / x86_64）改为「安装包内置、安装时自动适配」说明，不再引导用户挑版本。
- 首页 Hero 与底部 CTA、关于页、顶栏右上角的下载按钮全部改为 APK 站内直链（原为跳转 GitHub Releases 或 `/download` 路由页）；`/download` 页面入口保留在导航「下载安装」。
- FAQ「下载哪个安装包」更新为通用 APK 说明；关于页「发布方式」改为单个通用 APK 的描述。
- `deploy/app.conf` nginx 静态缓存规则加入 `apk`（文件名含版本号，长缓存安全）。
- `site.releases` 地址大小写修正（NasMusicTV → NASMusicTV）。

## [1.0.2] - 2026-09-18

维护版（patch）：视觉调整与构建优化。

### Changed
- 首页 Hero 三个按钮（下载 APK / 看看能做什么 / GitHub 源码）缩小并排一行（padding 10px 20px，字号 14px），手机端保持堆叠。
- Highlights 卡片描述精简，每条控制在 1–2 行，不再超长截断。
- Highlights 新增「可视化特效库」（20+ 套全屏特效）与「手机扫码遥控」两个块，共 8 个。
- 构建脚本自动将 `web/dist/` 复制到根目录 `dist/`，适配部署平台无法读取子目录产物的问题。

## [1.0.1] - 2026-09-17

维护版（patch）：收尾清理，无功能变更。

### Removed
- 删除冗余且损坏的 `web/Dockerfile`（引用不存在的 `nginx.conf`；实际构建统一走根 `Dockerfile`，compose 与文档均未引用该文件）。
- 清理 `web/src/data/screenshots.ts` 中未被引用的导出常量（`screenshotTable` / `screenshotSummary` / `requiredScreenshotFiles` / `skippedScreenshotFiles` / `optionalScreenshotFiles`）。

## [1.0.0] - 2026-09-17

首个对外发布的官网版本。

### Added
- 官方 README（替换误植的 Android 应用 README），准确描述本官网技术栈、目录结构、本地运行、截图管理与 Docker 部署。
- CHANGELOG（Keep a Changelog 规范）。
- 网站**独立版本体系**：以 `web/package.json` 的 `version` 为唯一来源，构建时经 Vite `define` 注入 `__APP_VERSION__` / `__APP_BUILD_TIME__`（`web/src/version.ts` 封装为 `SITE_VERSION` / `SITE_BUILD_TIME`），并在页脚与「关于项目」页展示版本号（及构建时间）。
- 仓库地址与官网 / 应用 Issues 区分（README「相关链接」）。

### Changed
- 目录结构与部署说明随实际代码更新。
- 界面截图改为仓库内自托管：16 张 jpg 落地到 `web/public/screens/`（`01-dashboard.jpg` … `16-remote.jpg`），`index.json` 由 GitHub raw 外链改为本地文件名，`index.html` 的 `og:` / `twitter:` 封面图改指本地 `/screens/01-dashboard.jpg`，移除对 `raw.githubusercontent.com` 的依赖。

## [0.1.0] - 2026-09-17

首个官网版本，对应 NAS Music TV 应用官网落地页的初版上线。

### Added
- 官网前端工程（`web/`）：Vite 5 + React 18 + TypeScript + Ant Design 5。
- 强制深色主题的全局设计系统（青绿品牌色 `#00D4AA`），色板与组件收敛在 `web/src/styles/`。
- 5 个路由页：
  - 首页（`/`）：Hero、统计数字、Highlights、15 大功能模块、TV 界面 mockup、CTA。
  - 功能特性（`/features`）：锚点导航 + 全部功能模块清单。
  - 界面预览（`/screens`）：16 个界面截图位，支持 TV / 手机切换与空帧降级。
  - 下载安装（`/download`）：架构选择（ARM64 / ARMv7 / x86_64）+ FAQ。
  - 关于项目（`/about`）：版本 / 开源协议 / 已接入服务与 API 清单。
- 纯 CSS 界面 mockup 与内联 SVG 图标集（`TvIcons.tsx`），首屏零图片 / 零图标字体请求。
- 界面截图加载机制（`useScreenshots` + `index.json`）：支持本地文件 / 图床外链 / 别名三种来源，缺失自动渲染空帧不破图。
- 响应式布局（1024 / 720 / 1279 / 767px 断点）与移动端汉堡菜单。
- 可访问性：键盘焦点态、`prefers-reduced-motion` 兜底、装饰元素 `aria-hidden`。
- 多阶段 Docker 构建（Node 20 构建 → nginx 1.27 托管）与 `deploy/app.conf`（SPA 回退 / gzip / 健康检查）。
- SEO 元信息（`index.html` 的 `og:` / `twitter:` 卡片）。

### Changed
- 无（初版）。

### Fixed
- 无（初版）。

### Removed
- 无（初版）。

---

## 版本说明

- `0.1.0`：官网初版，与应用本体 v2.x 同期对外展示。
- 后续版本号在 `web/package.json` 中维护；每次发布在此处追加对应条目。
