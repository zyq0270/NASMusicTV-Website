/**
 * 多语言体系 · 中文词典（zh-CN）· 页面文案
 *
 * 收录：首页 / 功能特性页 / 界面预览页 / 特效图集页 / 下载页 / 关于页 的全部页面级文案。
 * 本文件为 .tsx：下载页设备说明含 <code> 行内代码，值为 ReactNode。
 * 文案只描述实现的功能与体验特点，不展开实现过程与技术细节。
 */

import type { ReactNode } from "react";

export const zhPages = {
  home: {
    heroBadge: "Android 开源应用",
    heroTitle: "把 NAS 曲库、网盘与网络音乐搬进客厅大屏",
    downloadLatest: "下载最新 APK",
    githubSource: "GitHub 源码",
    giteeSource: "Gitee 源码",
    heroNote: "电视、手机、平板安装同一个安装包：电视全程遥控器操作，手机享受触屏、迷你播放条与桌面小组件。",
    heroAlt: "NAS Music TV 首页仪表盘界面预览",
    highlightsTitle: "客厅 K 歌房，也是全屋音乐中枢",
    highlightsLead:
      "从多源聚合曲库、逐字卡拉OK歌词、实时人声消除、B 站 MV 到天气电台与照片墙，NAS Music TV 把电视端缺失的音乐体验一次性补齐。",
    viewEffects: "查看特效图集 →",
    whatsNewEyebrow: "What's new",
    whatsNewTitle: "v2.40.4 带来了什么",
    whatsNewVersion: "应用 {version} · 2026-12-21",
    whatsNewLead:
      "新增「雨后勤城山」与「林溪木屋」两套场景特效，顶栏加入全局搜索，界面更清爽，写真、队列、扫码与手机横屏体验一并打磨。",
    whatsNewItems: [
      {
        title: "E60 雨后青城山",
        desc: "第一人称山路自动巡航，雨丝、涟漪与风摆随音乐起伏；切歌轮换雨后、晴天、山雾、细雨四种天气，也能用遥控器上下键或手机滑动手动切换，右下角常驻天气标签。仅在最高画质档开放，手机端自动匹配合适的画质。",
      },
      {
        title: "E59 林溪木屋",
        desc: "溪畔木屋微缩场景，溪流、水车与植被随音乐律动，镜头缓慢环绕并轻微推近，长时间播放也耐看；三档画质都能选用。",
      },
      {
        title: "全局搜索与清爽界面",
        desc: "顶栏新增全局搜索弹层，可按来源筛选、查看最近搜索与一键清除；艺术家详情补齐专辑 / 歌曲分页，设置页加入歌单卡与网盘浏览入口。界面整体更简洁，选中项与当前位置一眼可辨。",
      },
      {
        title: "写真舞台与封面三态",
        desc: "沉浸播放页可在纯封面、黑胶唱片与歌手写真之间切换：黑胶随播放旋转、暂停停住、切歌归位；写真将歌手照片与歌词背景柔和衔接，同艺人多张轮播、合唱按合作艺人穿插。深色与浅色下的歌词、按钮对比度都更清晰。",
      },
      {
        title: "手机横屏播放与遥控",
        desc: "手机横屏播放页重新排布封面、信息行、歌词与进度条，竖屏提供五键播放栏和队列快选拨盘；K 歌 / MTV 全屏页的二维码让手机直接接管点歌与队列。",
      },
      {
        title: "更省心的听歌体验",
        desc: "下载、收藏与歌单状态即时同步；歌词与封面可随时重新搜索，网络歌曲能重新解析并自动升级完整版，歌单补全与导入导出都给出清晰反馈。",
      },
    ],
    whatsNewMore: "查看完整更新摘要 →",

    featuresTitlePre: "覆盖曲库、歌词、播放与双端交互的",
    featuresTitleAccent: "完整能力",
    featuresLead:
      "共 {count} 大功能模块，从 NAS 接入、本地扫描、网盘与网络音乐，到逐字歌词、K 歌伴奏与 32 套可视化特效，开箱即用，无需折腾。",
    viewAllFeatures: "查看全部 {count} 个功能模块",
    screensTitle: "为客厅大屏与遥控器设计的界面",
    screensLead:
      "顶部导航与遥控器全功能操作、10 秒轮播的多封面、随封面取色的背景、可调模糊与滤镜，以及一屏 32 套特效的可视化舞台，全部按电视使用场景打磨。",
    screensNote: "以上为电视端实机界面；完整 {count} 个界面见",
    screensNoteEnd: "。",
    browseAllScreens: "浏览全部 {count} 个界面",
    ctaTitle: "把 NAS 曲库搬上大屏",
    ctaDesc: "开源、免注册、无广告。下载 APK 装上电视，扫码即可用手机遥控队列与点歌。",
    ctaDownload: "下载最新版",
    ctaJoin: "参与开源",
    screenAria: "{name}界面预览",
    screenShotAlt: "{name} 电视端实机界面截图",
  },
  featuresPage: {
    licensePill: "开源 GPL v3",
    title: "全部功能特性",
    titleCount: " · {count} 大模块",
    desc: "五种 NAS 后端、本地与网盘音乐、在线曲库与独立音乐、逐字歌词与 K 歌伴奏、32 套可视化特效与照片墙、电视遥控器与手机触屏体验——按客厅与随手听两种场景完整覆盖。",
    ctaTitle: "功能都看完了？直接装上试试",
    ctaDesc: "电视 / 手机 / 平板共用同一安装包，安装后即可连接 NAS 或直接听网络音乐。",
    goDownload: "前往下载",
    viewSource: "查看源码",
    tipTag: "提示",
    tipText: "部分功能需要使用第三方服务或自有账号（天气服务、网络音乐端点、Jamendo Client ID、百度网盘授权），在设置页配置后即可使用。",
  },
  screensPage: {
    title: "界面预览",
    titleSub: " · 为客厅大屏与手机横屏而设计",
    desc: "界面清爽扁平，当前位置用主色文字、下划线与清晰描边提示。电视端保留顶部导航与遥控器全功能操作；手机端切换为底部导航、迷你播放条与触屏进度条，并支持锁屏控制、桌面小组件以及车机 / 手表浏览。以下为各界面实机效果（MTV、可视化与手机遥控 3 张仍为改版前画面，待补拍）。",
    tvCardTitle: "TV 专属体验",
    tvCardItems: [
      "方向键与确认键完成全部浏览、搜索、点歌与队列操作，支持电视遥控器媒体键",
      "可视化舞台公开版 32 套可选特效 + 照片墙 70 种转场，分低 / 中 / 高三档画质；磁带特效可直接操作走带按键，午夜窗雨呈现雾面玻璃与窗外灯火，林溪木屋与雨后青城山带来两种不同的音乐场景",
      "K 歌 / MTV 全屏页二维码，手机扫码遥控队列",
      "通知栏支持上一首 / 播放暂停 / 下一首",
    ],
    phoneCardTitle: "手机端体验",
    phoneCardItems: [
      "底部导航：首页 / 曲库 / 搜索 / 播放队列",
      "迷你播放条，常驻非播放页底部",
      "进度条支持点击与拖拽，锁屏可直接切歌",
      "桌面小组件、扫码遥控页，以及 Android Auto / Wear OS 媒体浏览",
    ],
    screenShotAlt: "{name} 界面截图",
    featuresBtn: "查看完整功能清单",
    githubBtn: "在 GitHub 查看项目",
  },
  effectsPage: {
    pillStage: "全屏舞台",
    pillQuality: "低 / 中 / 高三档画质",
    pillCount: "{count} 张快照",
    title: "特效图集",
    titleSub: " · {count} 套画面快照",
    desc: "播放时可视化舞台铺满全屏，公开版可选 32 套特效，按设备性能提供低 / 中 / 高三档画质，遥控器左右键即时切换。本页汇总画面快照，点击任意画面可放大浏览。",
    note: "以上为画面快照，实际观感随画质档位与设备性能略有差异。图集共 {count} 张，其中公开版可选 {publicCount} 套；像素城市、旷野公路 2 套因授权原因未随公开版提供，仅在此展示画面；「磁带」「林溪木屋」「雨后青城山」为设计定稿画面，待真机实拍替换；「灯塔」与「午夜窗雨」为端上实拍，保留了播放时的歌词与进度叠加层，灯塔与雨后青城山仅在最高画质档可选。",
    restrictedBadge: "版权未公开",
    restrictedHint: "因授权原因未随公开版提供，此处仅展示画面快照。",
    prototypeBadge: "原型对照",
    prototypeHint: "尚未取得端上实拍，暂以设计定稿画面展示，待真机截图后替换。",
    zoomAria: "放大查看：{name}",
    shotAlt: "{name} 可视化特效画面快照",
    lightboxAria: "{name} · 大图浏览",
    closeAria: "关闭大图",
    lightboxAlt: "{name} 可视化特效画面",
    lightboxHint: "Esc 关闭 · ← / → 切换上一张 / 下一张",
  },
  downloadPage: {
    title: "下载与安装",
    titleSub: " · 一个安装包通吃所有设备",
    desc: "点击下载将打开 Gitee 最新 Release 页面，在附件中下载安装包（免登录、国内速度快、发版后自动指向最新版）。手机 / 平板下载后点击即可安装，电视端可用 U 盘或安装工具完成。同一个安装包适配各类设备，无需再挑架构、挑版本。",
    latestVersion: "最新版本 {version}",
    universalApk: "通用安装包 · 适配 ARM64 / ARMv7 / x86_64",
    allDevices: "手机 · 平板 · 电视 · 模拟器",
    downloadBtn: "下载最新版（{version}）",
    licenseNote: "当前协议：{license} · 主链接打开 Gitee 最新 Release 页面，请在附件中下载 APK；历史版本见 GitHub / Gitee Releases，请勿从第三方渠道下载。",
    apkLatest: "Latest · {version}",
    apkTagUniversal: "通用安装包 · 全设备合一",
    apkTagOverwrite: "覆盖安装，播放数据自动保留",
    changelogTitle: "{range} 更新摘要",
    badgeNew: "NEW",
    showAllUpdates: "展开全部更新记录",
    showLessUpdates: "收起更新记录",
    directDownload: "前往 Gitee 下载",
    viewOnGithub: "到 GitHub 查看该版本",
    sizeWhy: "安装包约 {size}，体积较大，官网提供 Gitee 最新 Release 页面作为下载入口，在附件中选择 APK 即可；历史版本见 GitHub / Gitee Releases。",
    giteeReleases: "Gitee Releases 备用",
    giteeDirectHint: "点击「下载最新版」将打开 Gitee 最新 Release 页面，在附件 NASMusicTV-release-*.apk 上点击下载即可；免登录、国内速度快，发版后链接自动指向最新版。",
    apkNote: "新版本发布后，本页下载入口与版本信息自动更新",
    devicesTitle: "一个安装包，全设备适配",
    devicesDesc:
      "手机、平板、电视、盒子与模拟器装的是同一个安装包：电视端全程遥控器操作，手机端提供触屏、底部导航与迷你播放条，互不影响。",
    devices: [
      {
        title: "手机",
        desc: "直接下载安装包点击即可，不主动索取额外权限；本地音乐在设置页「本地音乐」分区按需开启。",
      },
      {
        title: "平板",
        desc: "与手机同一个安装包，触屏交互与曲库网格随屏幕宽度自适应，横竖屏都好用。",
      },
      {
        title: "电视 / 盒子",
        desc: (
          <>
            把安装包拷入 U 盘插到电视上安装，或使用电视助手类工具安装；开发者模式下也可通过{" "}
            <code className="inline">adb install</code>{" "}
            推送，装好即可用遥控器操作。
          </>
        ) as ReactNode,
      },
      {
        title: "模拟器 / 调试",
        desc: (
          <>
            同一个安装包可直接装到 Android 模拟器，也可配合 <code className="inline">adb</code>{" "}
            命令安装与调试。
          </>
        ) as ReactNode,
      },
    ],
    abiTitle: "一个安装包适配三种架构，安装时自动匹配",
    abiDesc: "通用安装包已包含以下三种设备架构，正常情况无需关注差异，直接安装即可。",
    abis: [
      {
        name: "ARM64 (arm64-v8a)",
        desc: "绝大多数智能电视、电视盒子与近几年的手机，性能与兼容性最佳。",
      },
      {
        name: "ARMv7 (armeabi-v7a)",
        desc: "面向较早的老电视 / 老盒子与低配置设备，同一个安装包自动适配。",
      },
      {
        name: "x86_64",
        desc: "用于 Android 模拟器或 x86 架构平板，实体电视一般不会用到。",
      },
    ],
    abiTag: "已内置",
    faqTitle: "常见问题",
    faqDesc: "安装、音乐源与播放相关的常见疑问都在这里；还有问题可以到 GitHub 提 Issue。",
    ctaTitle: "装好了？接着配置你的音乐源",
    ctaDesc:
      "连接 Jellyfin / Navidrome / Subsonic / 道理鱼 / 飞牛，或直接在设置页配置网络音乐端点与百度网盘授权。",
    docsBtn: "查看使用文档",
    issueBtn: "遇到问题？提 Issue",
  },
  aboutPage: {
    aboutTitle: "关于",
    openSource: "{license} 开源",
    noAds: "无广告 · 无注册",
    positionTitle: "项目定位",
    positionDesc:
      "{name} 是一款面向家庭影音场景的 Android 音乐播放器。它把自建 NAS 音乐库、设备本地音乐、网络音乐与百度网盘音乐统一在一个界面里，并为电视端补上逐字卡拉OK歌词、K 歌伴奏、MTV 音乐视频、天气电台、32 套可视化特效与照片墙等专属体验。",
    releaseTitle: "安装方式",
    releaseDesc:
      "以单个通用安装包发布（当前 v{version}），手机、平板、电视与模拟器共用同一份文件，打开后自动呈现适合当前设备的操作方式。最新版通过 Gitee 最新 Release 页面下载，历史版本见 GitHub / Gitee Releases。",
    licenseTitle: "开源协议",
    licenseDescBefore: "项目以",
    licenseDescAfter:
      "协议开源，可自由使用、修改与分发（衍生作品需同样以 GPL v3 开源）。源码同步托管在 GitHub 与 Gitee（国内访问更快），欢迎 Issue 反馈与 Pull Request 贡献。",
    thanksTitle: "致谢与声明",
    thanksDesc:
      "感谢 Jellyfin、Navidrome、Subsonic、Jamendo、Open-Meteo、OpenWeatherMap 等开源与服务提供方；本项目与上述服务及百度网盘无隶属关系，使用时应遵守各服务方的条款与版权规定。",
    copyrightTitle: "版权说明",
    copyrightDescBefore:
      "本应用涉及的网络音乐搜索功能通过公开接口获取元数据索引，仅提供聚合浏览。原始版权归原始版权方所有，本应用不存储、分发或转售任何媒体文件，也不对第三方音乐资源的合法性、准确性及可用性承担任何责任。如版权方认为其合法权益受到侵害，请通过",
    copyrightLink: "GitHub Issues",
    copyrightDescAfter: "联系我们，我们将及时处理。",
    apiTitle: "已接入服务与版本信息",
    apiDesc:
      "应用「关于页」集中展示所有已接入后端与服务的版本信息及连接状态，方便了解当前使用的音乐服务。",
    tableService: "服务 / 后端",
    tableDesc: "说明",
    tableSource: "版本来源",
    starTitle: "Star 趋势与社区",
    starDesc: "项目在 GitHub 与 Gitee 持续迭代，欢迎 Star 关注更新，也欢迎提交你希望支持的音乐源与电视端体验建议。",
    starBtn: "GitHub Star",
    giteeBtn: "Gitee 仓库",
    historyBtn: "查看 Star History",
    contributeTitle: "参与贡献",
    contributeItems: [
      "提交 Bug：附带设备型号、系统版本与复现步骤",
      "提交功能建议：说明使用场景（电视 / 手机 / 车机）",
      "翻译与文档：完善使用说明与常见问题",
      "代码贡献：Fork 后按 GPL v3 协议提交 Pull Request",
    ],
    ctaTitle: "一起把客厅音乐体验做得更好",
    ctaDesc: "下载体验、反馈问题、分享给你的家庭影音群，都是对项目的支持。",
    downloadBtn: "直接下载最新 APK",
    feedbackBtn: "反馈问题",
  },
};
