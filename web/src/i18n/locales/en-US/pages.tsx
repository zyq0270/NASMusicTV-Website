/**
 * 多语言体系 · English dictionary (en-US) · Page copy
 *
 * 收录：首页 / 功能特性页 / 界面预览页 / 特效图集页 / 下载页 / 关于页 的全部页面级文案。
 * 本文件为 .tsx：下载页设备说明含 <code> 行内代码，值为 ReactNode。
 * 文案只描述实现的功能与体验特点，不展开实现过程与技术细节。
 */

import type { ReactNode } from "react";

export const enPages = {
  home: {
    heroBadge: "Open-source Android app",
    heroTitle: "Bring your NAS library, netdisk and online music to the living-room screen",
    downloadLatest: "Download latest APK",
    githubSource: "GitHub source",
    giteeSource: "Gitee source",
    heroNote:
      "One package for TV, phone and tablet: full remote navigation on TV, touch, MiniPlayer and a home widget on phone.",
    heroAlt: "NAS Music TV home dashboard preview",
    highlightsTitle: "A living-room karaoke room and a whole-home music hub",
    highlightsLead:
      "From the aggregated multi-source library to word-by-word karaoke lyrics, real-time vocal elimination, Bilibili MVs, weather radio and the photo wall, NAS Music TV fills in every music experience the TV was missing.",
    viewEffects: "Browse the effects gallery →",
    whatsNewEyebrow: "What's new",
    whatsNewTitle: "What shipped in v2.40.4",
    whatsNewVersion: "App {version} · 2026-12-21",
    whatsNewLead:
      "Two new scene effects — Qingcheng Mountain after Rain and Forest Cabin — global search in the top bar, a cleaner interface, and polished portrait, photo, queue and QR experiences.",
    whatsNewItems: [
      {
        title: "E60 Qingcheng Mountain after Rain",
        desc: "A first-person mountain path auto-cruises while rain streaks, ripples and swaying foliage follow the music. Track changes cycle rain → clear → mist → drizzle, with remote up / down or a phone swipe to step manually and a weather label pinned bottom-right. High quality tier only; phones pick a matching quality automatically.",
      },
      {
        title: "E59 Forest Cabin",
        desc: "A miniature cabin by the stream: the creek, waterwheel and foliage pulse with the music while the camera slowly orbits and gently pushes in. Available in all three quality tiers.",
      },
      {
        title: "Global search and a cleaner interface",
        desc: "A global search sheet in the top bar adds source filters, recent searches and one-tap clear; artist details gain Albums / Songs tabs, and Settings gains playlist cards plus a netdisk browse entry. The whole interface is cleaner, with unmistakable selected and focus states.",
      },
      {
        title: "Photo stage and three cover styles",
        desc: "The immersive player switches between plain cover, vinyl record and artist portrait: vinyl spins while playing, stops on pause and resets on track change; portrait blends the artist photo into a color-matched lyric backdrop, rotating multiple photos and interleaving collaborators. Buttons and lyrics are crisper in both dark and light themes.",
      },
      {
        title: "Landscape player and phone remote",
        desc: "The landscape player re-arranges cover, info, lyrics and progress for phone screens, while portrait gets a five-key transport bar and a quick-pick queue dial. QR codes on the K-song / MTV full-screen pages put queue and song requests in your phone's hands.",
      },
      {
        title: "A more effortless listening experience",
        desc: "Downloads, favorites and playlist states stay in sync; lyrics and covers can be re-searched anytime, online songs can be re-resolved or upgraded to the full version, and playlist completion, import and export give clear feedback.",
      },
    ],
    whatsNewMore: "Full release summary →",

    featuresTitlePre: "The complete toolkit for library, lyrics, playback and ",
    featuresTitleAccent: "dual-device interaction",
    featuresLead:
      "{count} feature modules in all, from NAS, local scanning, netdisk and online music to word-by-word lyrics, K-song backing tracks and 32 visualizer effects — ready to use out of the box.",
    viewAllFeatures: "View all {count} feature modules",
    screensTitle: "Interfaces designed for the remote and the big screen",
    screensLead:
      "Top navigation with full remote control, multi-cover rotation every 10 seconds, artwork-tinted backgrounds, adjustable blur and filters, and a stage with 32 selectable effects — all polished for TV usage.",
    screensNote: "The above are real TV screens; see all {count} screens in the",
    screensNoteEnd: ".",
    browseAllScreens: "Browse all {count} screens",
    ctaTitle: "Put your NAS library on the big screen",
    ctaDesc:
      "Open source, no sign-up, no ads. Install the APK on your TV and scan the QR code to control the queue and pick songs from your phone.",
    ctaDownload: "Download latest",
    ctaJoin: "Contribute on GitHub",
    screenAria: "{name} screen preview",
    screenShotAlt: "{name} real TV screenshot",
  },
  featuresPage: {
    licensePill: "Open source · GPL v3",
    title: "All features",
    titleCount: " · {count} modules",
    desc: "Five NAS backends, local and netdisk music, online catalogs and independent music, word-by-word lyrics and K-song backing tracks, 32 visualizer effects and the photo wall, plus TV remote and phone touch experiences — made for both the living room and life on the go.",
    ctaTitle: "Seen it all? Install it and give it a try",
    ctaDesc:
      "TV / phone / tablet share the same package — connect a NAS or listen to online music right after install.",
    goDownload: "Go to download",
    viewSource: "View source",
    tipTag: "Note",
    tipText:
      "Some features use third-party services or your own accounts (weather service, online music endpoints, Jamendo client ID, Baidu Netdisk authorization) and work once configured in Settings.",
  },
  screensPage: {
    title: "Screens",
    titleSub: " · designed for the living-room screen and phone landscape",
    desc: "The interface is clean and flat, with primary-colored text, underlines and clear outlines showing where you are. TV keeps top navigation and full remote control; phone switches to bottom navigation, the MiniPlayer and touch seeking, with lock-screen controls, a home widget and car / watch browsing. Below are the real screens (MTV, visualizer and phone remote still show the pre-redesign UI and will be replaced).",
    tvCardTitle: "TV-only experience",
    tvCardItems: [
      "Direction and OK keys handle all browsing, search, song requests and queue operations, with TV remote media keys supported",
      "32 selectable visualizer effects and 70 photo-wall transitions in low / medium / high quality; cassette transport keys respond to up / down, Midnight Rain paints a fogged window with out-of-focus lights, and Forest Cabin and Qingcheng Mountain bring two distinct music scenes",
      "QR code on the K-song / MTV full-screen pages for phone queue control",
      "Notification bar with previous / play-pause / next",
    ],
    phoneCardTitle: "Phone experience",
    phoneCardItems: [
      "Bottom navigation: Home / Library / Search / Play queue",
      "MiniPlayer, always docked at the bottom of non-playback pages",
      "Progress bar supports tap and drag, with track switching right from the lock screen",
      "Home widget, phone QR remote, and Android Auto / Wear OS media browsing",
    ],
    screenShotAlt: "{name} screenshot",
    featuresBtn: "View the full feature list",
    githubBtn: "View the project on GitHub",
  },
  effectsPage: {
    pillStage: "Full-screen stage",
    pillQuality: "Low / medium / high quality",
    pillCount: "{count} snapshots",
    title: "Effects gallery",
    titleSub: " · {count} snapshots",
    desc: "The visualizer stage fills the screen during playback, with 32 selectable effects in the public build and low / medium / high quality tiers to match your device; switch instantly with the remote's left / right keys. This page collects visual snapshots — tap any frame to enlarge.",
    note: "These are visual snapshots; the real look varies slightly with quality tier and device performance. The gallery holds {count} snapshots, of which {publicCount} effects ship in the public build. Pixel City and Open Road are not included in the public build for licensing reasons — their snapshots are shown here for reference only. Cassette Tape, Forest Cabin and Qingcheng Mountain show final design visuals awaiting on-device captures. Lighthouse and Midnight Rain are on-device captures with playback overlays (lyrics and progress) retained; Lighthouse and Qingcheng Mountain are high-quality-tier only.",
    restrictedBadge: "Not publicly released",
    restrictedHint: "Not included in the public build for licensing reasons — snapshot shown for reference only.",
    prototypeBadge: "Prototype render",
    prototypeHint: "No on-device capture yet — final design visual shown until a real screenshot is added.",
    zoomAria: "Enlarge: {name}",
    shotAlt: "{name} visualizer effect snapshot",
    lightboxAria: "{name} · enlarged view",
    closeAria: "Close enlarged view",
    lightboxAlt: "{name} visualizer effect",
    lightboxHint: "Esc to close · ← / → for previous / next",
  },
  downloadPage: {
    title: "Download & install",
    titleSub: " · one package for every device",
    desc: "Clicking download opens the newest Gitee Release page, where you pick the APK attachment (no login, fast in China, always points to the newest release). Phone / tablet install with a tap after downloading; for TV, use a USB drive or an installer tool. One package adapts to all your devices — no more picking architectures or versions.",
    latestVersion: "Latest {version}",
    universalApk: "Universal package · ARM64 / ARMv7 / x86_64",
    allDevices: "Phone · Tablet · TV · Emulator",
    downloadBtn: "Download latest ({version})",
    licenseNote:
      "License: {license} · The main link opens the newest Gitee Release page — pick the APK attachment there; historical versions are on GitHub / Gitee Releases — please do not download from third-party channels.",
    apkLatest: "Latest · {version}",
    apkTagUniversal: "Universal package · all devices in one",
    apkTagOverwrite: "Install over the top; playback data is kept",
    changelogTitle: "{range} release summary",
    badgeNew: "NEW",
    showAllUpdates: "Show all updates",
    showLessUpdates: "Show less",
    directDownload: "Open Gitee to download",
    viewOnGithub: "View this version on GitHub",
    sizeWhy: "At about {size}, the package is large, so the site sends you to the newest Gitee Release page to pick the APK attachment; historical versions are on GitHub / Gitee Releases.",
    giteeReleases: "Gitee Releases fallback",
    giteeDirectHint: "Click Download latest above to open the newest Gitee Release page — pick the NASMusicTV-release-*.apk attachment there to download. No login, fast in China, and the link always points to the newest release.",
    apkNote: "When a new version ships, the download entry and version details here update automatically",
    devicesTitle: "One package, every device",
    devicesDesc:
      "Phone, tablet, TV, box and emulator all install the same package: TV gets full remote navigation, phone gets touch, bottom navigation and the MiniPlayer, with no interference.",
    devices: [
      {
        title: "Phone",
        desc: "Download the package and tap to install — no unsolicited extra permissions; local music is enabled on demand in the “Local music” section of Settings.",
      },
      {
        title: "Tablet",
        desc: "The same package as phone; touch interaction and the library grid adapt to screen width, in both landscape and portrait.",
      },
      {
        title: "TV / Box",
        desc: (
          <>
            Copy the package to a USB drive and plug it into the TV, or use a TV assistant tool; in developer
            mode you can also push it with <code className="inline">adb install</code>. Remote navigation
            works right after install.
          </>
        ) as ReactNode,
      },
      {
        title: "Emulator / Debug",
        desc: (
          <>
            Install the same package on an Android emulator, optionally with <code className="inline">adb</code>{" "}
            commands for install and debug.
          </>
        ) as ReactNode,
      },
    ],
    abiTitle: "One package adapts to three architectures automatically",
    abiDesc:
      "The universal package already includes the three device architectures below; in normal use you can ignore architecture differences and just install.",
    abis: [
      {
        name: "ARM64 (arm64-v8a)",
        desc: "Covers most smart TVs, TV boxes and recent phones, with the best performance and compatibility.",
      },
      {
        name: "ARMv7 (armeabi-v7a)",
        desc: "For older TVs / boxes and low-end devices — the same package adapts automatically.",
      },
      {
        name: "x86_64",
        desc: "For Android emulators or x86 tablets; physical TVs rarely need it.",
      },
    ],
    abiTag: "Built in",
    faqTitle: "FAQ",
    faqDesc:
      "Common questions about installation, music sources and playback are all here; for anything else, open an issue on GitHub.",
    ctaTitle: "Installed? Now set up your music sources",
    ctaDesc:
      "Connect Jellyfin / Navidrome / Subsonic / 道理鱼 / 飞牛, or configure online music endpoints and Baidu Netdisk authorization right in Settings.",
    docsBtn: "Read the docs",
    issueBtn: "Hit a problem? Open an issue",
  },
  aboutPage: {
    aboutTitle: "About",
    openSource: "Open source · {license}",
    noAds: "No ads · No sign-up",
    positionTitle: "What it is",
    positionDesc:
      "{name} is an Android music player for home audio-video setups. It unifies your self-hosted NAS library, on-device local music, online music and Baidu Netdisk music in one interface, and adds TV-specific experiences: word-by-word karaoke lyrics, K-song backing tracks, MTV music videos, weather radio, 32 visualizer effects and the photo wall.",
    releaseTitle: "Installation",
    releaseDesc:
      "Released as a single universal package (currently v{version}), shared by phone, tablet, TV and emulator, with the right controls presented automatically for each device. The newest build is available on the newest Gitee Release page; historical versions are on GitHub / Gitee Releases.",
    licenseTitle: "License",
    licenseDescBefore: "The project is open source under",
    licenseDescAfter:
      ": free to use, modify and distribute (derivative works must be open-sourced under GPL v3 as well). Source is mirrored on GitHub and Gitee (faster in China) — issues and pull requests are welcome.",
    thanksTitle: "Thanks & disclaimer",
    thanksDesc:
      "Thanks to Jellyfin, Navidrome, Subsonic, Jamendo, Open-Meteo, OpenWeatherMap and other open-source and service providers; this project is not affiliated with those services or Baidu Netdisk, and you should follow each provider's terms and copyright rules when using them.",
    copyrightTitle: "Copyright",
    copyrightDescBefore:
      "The online music search feature fetches public metadata indexes only. All original copyrights belong to their respective owners; this app is an aggregation browsing tool only — it does not store, distribute or resell any media files, and assumes no responsibility for the legality, accuracy or availability of third-party music resources. If a copyright holder believes their rights are infringed, please contact us via",
    copyrightLink: "GitHub Issues",
    copyrightDescAfter: "and we will handle it promptly.",
    apiTitle: "Integrated services & versions",
    apiDesc:
      "The app's About page shows version information and connection status for all integrated backends and services, so you can see what you're connected to at a glance.",
    tableService: "Service / backend",
    tableDesc: "Description",
    tableSource: "Version source",
    starTitle: "Star trend & community",
    starDesc:
      "The project keeps iterating on GitHub and Gitee — star it to follow updates, and feel free to submit the music sources and TV experiences you'd like to see.",
    starBtn: "Star on GitHub",
    giteeBtn: "Gitee repo",
    historyBtn: "View Star History",
    contributeTitle: "Contribute",
    contributeItems: [
      "Report bugs: include device model, OS version and steps to reproduce",
      "Suggest features: describe the scenario (TV / phone / car)",
      "Translations & docs: improve the documentation and FAQ",
      "Code: fork and submit pull requests under GPL v3",
    ],
    ctaTitle: "Let's make the living-room music experience better together",
    ctaDesc:
      "Trying it out, reporting problems and sharing it with your home-audio group all support the project.",
    downloadBtn: "Download the latest APK",
    feedbackBtn: "Report a problem",
  },
};
