/**
 * 官网截图清单（唯一数据源）
 *
 * 图片来源有三种，前端按优先级取：
 *   1) `web/public/screens/index.json` 清单（可写本地文件名，也可写图床 / CDN / GitHub 外链）
 *      —— 当前用的就是这种：20 张图已自托管于 web/public/screens/（本地文件名，含 3 张设置页分区补图与 1 张照片墙实拍），不再使用 GitHub 外链。
 *   2) `web/public/screens/` 下的本地图片（自动识别 .png / .jpg / .jpeg / .webp）；
 *   3) 省事别名（见 nameAliases）：首页.png / 01.png / 01-首页.jpg 等同样能识别。
 * 也可以把一堆任意命名的截图丢进某个目录，跑 `bash web/scripts/place-screenshots.sh <目录>`
 * 自动改名归档并生成清单。
 * 未提供（或文件名写错）的图片不会破图，对应位置渲染空帧并只显示界面名。
 *
 * 现状：20 张界面截图已收齐 —— 01-dashboard … 16-remote（含 05-photo-wall），另含
 * 13-settings-effects / 13-settings-cache / 13-settings-network 三张设置页分区补图。
 * 其中 16 张已于 2026-12-22 换为 v2.40.x 扁平化实拍，05-photo-wall 于同日补入照片墙实拍；
 * 04-mtv / 05-visualizer / 16-remote 仍沿用旧图，待补拍。
 *   - 首页主视觉：不再单独提供 00-hero.png，自动复用 01-dashboard。
 *   - 社交分享图：不再单独提供 00-share-cover.png，index.html 的 og:image 复用本地 01-dashboard.jpg。
 *   - 手机版 5 张为可选项（本轮不提供），后续补图会自动出现 TV / 手机 切换按钮。
 * 以后想换成专门的横版大图，只需把文件放进目录并按 00-hero.png / 00-share-cover.png 命名，
 * 或在 index.json 里加对应槽位，无需修改任何代码。
 */

export const SCREENSHOT_DIR = `${import.meta.env.BASE_URL}screens/`;

export interface ShotSpec {
  /** 需要放入 public/screens/ 的文件名 */
  file: string;
  /** 图片规格与实际尺寸说明 */
  spec: string;
  /** 画面内容说明 */
  note: string;
  /** 可选：手机端版本文件名（提供后卡片右上角出现 TV / 手机 切换） */
  mobileFile?: string;
  mobileSpec?: string;
  /**
   * 可选：竖屏截图（如手机遥控页）。为 true 时截图位改为 9:16 竖屏框，
   * 并按手机比例居中展示，避免 16:9 框里两侧大片留白。
   */
  portrait?: boolean;
  /**
   * 可选：备用文件名。主文件缺失时自动改用这里的图（按顺序取第一个存在的），
   * 例如首页主视觉直接复用首页仪表盘截图。
   */
  fallbackFiles?: string[];
}

/** 支持的图片扩展名：同一截图位放任意一种后缀都会被自动识别 */
export const IMAGE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;

/** 去掉扩展名得到「截图槽位名」，用于比较与探测 */
export const baseName = (file: string): string => file.replace(/\.(png|jpe?g|webp)$/i, "");

/**
 * 文件名别名：允许用「更省事」的名字放图，效果与规范名完全一致。
 * 例如 首页.png、01.png、01-首页.jpg 都会被当作 01-dashboard.png 使用。
 * 全部为「去掉扩展名后完全相等」的比较，不做模糊匹配，避免误判。
 */
export const nameAliases: Record<string, string[]> = {
  "00-hero": ["00", "hero", "主视觉", "首页大图"],
  "00-share-cover": ["share-cover", "分享封面", "分享图"],
  "01-dashboard": ["01", "1", "01-首页", "首页", "01-home", "首页仪表盘"],
  "02-player": ["02", "2", "02-正在播放", "正在播放", "播放页"],
  "03-karaoke": ["03", "3", "03-K歌", "K歌", "卡拉OK"],
  "04-mtv": ["04", "4", "04-MTV", "MTV"],
  "05-visualizer": ["05", "5", "05-可视化", "可视化", "可视化舞台"],
  "05-photo-wall": ["05-photo", "05-照片墙", "照片墙", "照片墙可视化"],
  "06-library": ["06", "6", "06-曲库", "曲库"],
  "07-discover": ["07", "7", "07-发现", "发现"],
  "08-search": ["08", "8", "08-搜索", "搜索"],
  "09-weather-radio": ["09", "9", "09-天气电台", "天气电台", "天气"],
  "10-detail": ["10", "10-艺术家详情", "艺术家详情", "详情", "详情页"],
  "11-queue": ["11", "11-播放队列", "播放队列", "队列"],
  "12-mine": ["12", "12-我的", "我的", "我的页"],
  "13-settings": ["13", "13-设置", "设置", "设置页"],
  "13-settings-effects": ["13-视觉特效", "设置-视觉特效", "视觉特效设置"],
  "13-settings-cache": ["13-缓存管理", "设置-缓存管理", "缓存管理设置"],
  "13-settings-network": ["13-网络高级", "设置-网络高级", "网络高级设置"],
  "14-connection": ["14", "14-连接", "连接", "连接页", "服务器连接", "服务器配置"],
  "15-about": ["15", "15-关于", "关于", "关于页"],
  "16-remote": ["16", "16-遥控", "遥控", "遥控页", "手机遥控", "手机遥控页"],
  "01-dashboard-mobile": ["01-手机", "首页-手机"],
  "02-player-mobile": ["02-手机", "正在播放-手机"],
  "03-karaoke-mobile": ["03-手机", "K歌-手机"],
  "06-library-mobile": ["06-手机", "曲库-手机"],
  "12-mine-mobile": ["12-手机", "我的-手机"],
};

/** 展开某个槽位对应的全部扩展名候选（.png → .png/.jpg/.jpeg/.webp） */
export const fileVariants = (file: string): string[] =>
  IMAGE_EXTENSIONS.map((ext) => baseName(file) + ext);

/** 别名候选：只探测最常见的 .png / .jpg 两种后缀，避免首屏请求过多 */
export const aliasVariants = (file: string): string[] =>
  (nameAliases[baseName(file)] ?? []).flatMap((name) => [name + ".png", name + ".jpg"]);

/** 首页主视觉（Hero 大图）：不再单独提供，首页自动复用首页仪表盘截图 */
export const heroShot: ShotSpec = {
  file: "00-hero.png",
  spec: "不再单独提供；复用 01-dashboard（首页仪表盘，接近 16:9 最佳）",
  note:
    "首页 Hero 主视觉。已决定不再单独提供此图：首页自动复用 01-dashboard（首页仪表盘截图）。若以后放入本文件，会自动顶替为专用主视觉。回退顺序：01-dashboard → 02-player → 03-karaoke → 04-mtv → 05-visualizer → 06-library → 07-discover → 08-search → 09-weather-radio → 10-detail → 11-queue → 12-mine → 13-settings → 14-connection → 15-about → 16-remote。",
  fallbackFiles: [
    "01-dashboard.png",
    "02-player.png",
    "03-karaoke.png",
    "04-mtv.png",
    "05-visualizer.png",
    "06-library.png",
    "07-discover.png",
    "08-search.png",
    "09-weather-radio.png",
    "10-detail.png",
    "11-queue.png",
    "12-mine.png",
    "13-settings.png",
    "14-connection.png",
    "15-about.png",
    "16-remote.png",
  ],
};

/** 社交分享图（微信 / 微博 / Twitter 卡片缩略图）：不再单独提供，复用首页截图 */
export const shareCover: ShotSpec = {
  file: "00-share-cover.png",
  spec: "不再单独提供；社交分享图复用 01-dashboard（原建议 1200×630）",
  note:
    "社交分享封面。已决定不再单独提供，`index.html` 的 og:image / twitter:image 已指向本地 `/screens/01-dashboard.jpg`；若以后放入本文件可按需改回专用封面。",
  fallbackFiles: ["01-dashboard.png"],
};

/** 各界面截图，key 与 site.tsx 的 screenKeys 一一对应（均已于本轮收齐） */
export const screenShots: Record<string, ShotSpec> = {
  dashboard: {
    file: "01-dashboard.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "扁平化首页（v2.40.0 起）：顶部状态行（此处为「尚未连接到服务器」）与导航（首页选中为主色文字 + 2dp 下划线）、「继续播放 / 天气」主区（祝福 · 叶倩文，右侧晴天 0° 与「天气电台」入口）、最近播放 (50) 与「查看全部」、下方封面网格；旧图的「为你推荐」标题行已移除。",
    mobileFile: "01-dashboard-mobile.png",
    mobileSpec: "2340×1080（手机横屏，可选）",
  },
  player: {
    file: "02-player.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "播放页（扁平化后）：纯色底 + 1px 细描边，无渐变换底 / 进度条渐变 / 封面光晕；左侧封面 + 叶倩文与「信息 / 已下载 / 网络 / 自动」标签，底部为 上一首 / 播放 / 下一首 / 循环 控制键与「频谱 / K 歌 / MTV」入口，顶部为「在线 / 逐行 / A+ / 定时 / 音量」参数；右侧为作词 / 作曲 / 编曲等逐字歌词，最底部 hairline 进度条。",
    mobileFile: "02-player-mobile.png",
    mobileSpec: "2340×1080（手机横屏，可选）",
  },
  karaoke: {
    file: "03-karaoke.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "K 歌页：顶部居中歌名 + 歌手（祝福 / 叶倩文）、两行逐字歌词（当前字黄色高亮）仍在半透明歌词卡内、左下角返回、底部 上一首 / 暂停 / 下一首 与细进度条、右侧 调·原调 / 速·原速 / 原唱 / 质量 四个控制项；扁平化后控件无底色、图标为矢量、聚焦 3dp 主色描边。",
    mobileFile: "03-karaoke-mobile.png",
    mobileSpec: "2340×1080（手机横屏，可选）",
  },
  mtv: {
    file: "04-mtv.png",
    spec: "已收齐（1568×883，带左右黑边的全屏视频帧）",
    note:
      "MTV 播放页：全屏 MV 视频帧铺满画面、正中简洁歌名与其下方逐字歌词、左下角返回、底部中央 上一首 / 暂停 / 下一首、右下角「歌词」「切换」、最底部细进度条；按钮用扁平化矢量图标、聚焦 3dp 主色描边（旧图的光晕歌名与渐变进度条已不再使用）。",
  },
  visualizer: {
    file: "05-visualizer.png",
    spec: "已收齐（1568×883）",
    note:
      "可视化舞台：左上角圆形关闭（×）按钮、顶部居中半透明胶囊标题（当前句歌词）、占满屏幕的可视化效果（数学函数散点曲线：坐标轴 / 网格 / 刻度 + 右侧「y sin(x/2) sin(x/3)」图例）、左下角歌名 + 歌手、最底部一排进度圆点指示器（当前点青蓝高亮）。",
  },
  "photo-wall": {
    file: "05-photo-wall.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "照片墙页（v2.40.x 实拍）：全屏轮播照片（逆光树影与夕阳），切换过程中叠加绿色竖条转场；顶部胶囊显示当前歌词行（制作人信息），左下角显示当前歌名《祝福》，右下角为红色拍摄日期水印（2023/10/03 11:26:17）。画面左上角一键关闭，背景保持深色以衬托照片。",
  },
  library: {
    file: "06-library.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "曲库页（扁平化后）：分页收敛为 专辑 / 艺术家 / 歌曲 / 发现 / 电台 五项并默认「艺术家」，选中为主色文字 + 2dp 下划线、搜索入口移到顶栏图标；内容计数「艺术家 2832 项」与右侧 A–Z 字母索引、统一圆角与间距令牌的封面网格（带曲目数角标）；旧图的 8 个 Tab 与页内搜索框已不再使用。",
    mobileFile: "06-library-mobile.png",
    mobileSpec: "2340×1080（手机横屏，可选）",
  },
  discover: {
    file: "07-discover.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "发现页：曲库切到「发现」分页，筛选收敛为「风格」「主题」两行（风格：所有 / 民谣 / 摇滚 / 古风 / 说唱；主题：所有 / 旅行 / 驾车 / 咖啡 / 运动 / 雨天 / 居家），选中为主色文字 + 2dp 下划线；下方「全部播放 / 加入队列」与命中计数，结果行显示序号、封面、歌名、来源标签、歌手与行内图标。旧图的六行青绿胶囊口径已不再使用。",
  },
  search: {
    file: "08-search.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "搜索页（v2.40.0 起）：顶栏搜索入口打开的全局搜索弹层，输入行提示「搜索歌曲、专辑、歌手…」；来源筛选 NAS / 网络 / 百度 / Jamendo / 本地 / 全部点亮 均为主色文字 + 下划线，下方「最近」搜索历史（呼斯楞 / 苏雁）与「清除」入口，电视端可按 OK 用手机扫码输入。旧图的青绿点亮胶囊口径已不再使用。",
  },
  "weather-radio": {
    file: "09-weather-radio.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "天气电台（v2.40.1 按原型改版）：天气 Hero 显示地点、大号温度与湿度 / 风速，配「▶ 播放全部」与「换一批」；下方心情 chip（阳光·轻音乐 / 多云·民谣 / 雨天·钢琴 / 雪天·温暖 / 风天·激昂 / 雷雨·史诗）选中态为主色文字 + 2dp 下划线、默认随实时天气选中；「电台歌曲 (N)」列表显示序号、封面、歌名、来源标签、歌手与下载按钮。旧图的青绿天气胶囊口径已不再使用。",
  },
  detail: {
    file: "10-detail.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "艺术家详情页（图中为梁静茹）：「← 返回」+ 艺术家名大标题 + 右上「全部播放」/「加入队列」+ 总数、左侧圆形头像、右侧「专辑 1 / 歌曲 333」分页与歌曲列表（序号 + 方形封面 + 歌名 + 网络 / 状态标签 + 歌手 + 时长与行内图标）；选中项为主色文字 + 2dp 下划线。旧图的青绿胶囊口径已不再使用。",
  },
  queue: {
    file: "11-queue.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "播放队列：左侧当前曲目大封面卡（祝福 / 叶倩文）、右侧「播放队列」+ 260 首 · 总时长 1 分钟 +「清空」；队列行（序号 + 歌名 + 歌手 + 网络标签 + 时长与 下载 ↓ / 上移 ↑ / 下移 ∨ / 移除 ×），正在播放项改为主色文字标识而非整行底色高亮。",
  },
  mine: {
    file: "12-mine.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "我的页（v2.40.0 起）：「收藏 / 歌单 / 下载」三页签（图中选中歌单，右上「元数据整理」），下方「歌单 4 个」与「管理歌单 / 新建歌单」入口，歌单行显示「导入」标记、曲目数与 播放 / 重命名 / 补全 / 删除歌单；收藏心形显示真实状态、下载完成即时刷新。旧图的「本地歌单」大标题与青绿按钮口径已不再使用。",
    mobileFile: "12-mine-mobile.png",
    mobileSpec: "2340×1080（手机横屏）或 1080×2340（手机竖屏，可选）",
  },
  settings: {
    file: "13-settings.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "设置页「通用」分区（v2.40.0 起）：左侧导航改为三组 12 分区（播放体验 / 内容与来源 / 系统与维护，不再是通用 / 播放 / 下载 / 服务器四项），选中为青色主色文字 + 左侧 3dp 竖条（顶栏 2dp 下划线）；右侧「界面语言」（跟随系统 / 中文 / English）与「外观与动效」（主题模式：跟随系统 / 深色 / 浅色）。旧图的「焦点高亮」「界面动画」开关已移除；另附视觉特效 / 缓存管理 / 网络高级三张分区补图。",
  },
  "settings-effects": {
    file: "13-settings-effects.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "设置页「视觉特效」分区：左侧「播放体验」组选中视觉特效，右侧「可视化」分高 / 中 / 低三档画质——高为最高画质（350 粒子 / 3 层辉光 / 允许帧缓冲，低端设备可能掉帧）、中为默认均衡（64 列 / 150 粒子 / 2 层辉光）、低为省电低负载（32 列 / 无粒子 / 无拖尾，ULTRA 效果不可选）。",
  },
  "settings-cache": {
    file: "13-settings-cache.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "设置页「缓存管理」分区：左侧「内容与来源」组选中缓存管理，右侧顶部四张统计卡显示总占用（图中 135.1 MB）、封面（97.5 MB）、歌词（19.3 KB）与剩余空间（4.39 GB），集中 NAS 曲库缓存与网盘索引概况；下方「缓存策略」提供自动缓存歌词 / 自动缓存封面等开关，另有重建 / 清除与提取进度入口。",
  },
  "settings-network": {
    file: "13-settings-network.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "设置页「网络高级」分区：左侧「系统与维护」组选中网络高级，右侧包含「连通性」测试网络入口与「音乐搜索端点」配置（自定义端点会直接替换官方地址，支持预设端点与「展开全部」），天气 API Key 与各端点也在此集中管理。",
  },
  connection: {
    file: "14-connection.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "连接页（v2.40.0 起）：「服务器配置」卡片右上提供手机扫码填入服务器信息的二维码，五种后端类型（Jellyfin / Navidrome / Subsonic / 道理鱼 / 飞牛）改为可聚焦卡片、选中为矢量图标 + 主色文字 + 2dp 下划线；服务器地址输入框（示例 http://192.168.0.190:8096）+「连接测试」按钮，切换类型默认端口自动切换，飞牛另提供访问码输入框。",
  },
  about: {
    file: "15-about.png",
    spec: "已收齐（2712×1220，TV 横屏）",
    note:
      "关于页：左侧设置导航滚动到「关于」分区（三组 12 分区，选中为主色文字 + 2dp 下划线）与右侧「关于」标题 + 信息表（应用名称 NAS Music TV / 版本 v2.40.4 / 构建类型 release / 开源协议 GPL v3 / 支持后端 Jellyfin · Navidrome · Subsonic · 道理鱼 · 飞牛 / 内容类型 主媒体），运行时可查看后端真实 API 版本与连接状态。",
  },
  remote: {
    file: "16-remote.png",
    spec: "已收齐（1080×2340，手机竖屏）",
    note:
      "手机遥控页：顶部居中音符图标 + 青绿「NASMusicTV 遥控」标题、「播放队列」（青绿下划线，选中）与「搜索」双 Tab、「正在播放」圆角卡片（「彩虹下面 赵雷」+「（网络）」）、队列行卡片（歌名 + 歌手 + 红色「NET」标签；右侧灰色圆角按钮 首行 ↓ 下载，其余 ↑ 上移 / ↓ 下移，最右红色 × 移除）。",
    portrait: true,
  },
};

/** 全部期望的截图文件名，用于自动探测是否已就位 */
export const allScreenshotFiles: string[] = Array.from(
  new Set([
    heroShot.file,
    shareCover.file,
    ...Object.values(screenShots).flatMap((s) =>
      s.mobileFile ? [s.file, s.mobileFile] : [s.file]
    ),
  ])
);

