/**
 * 多语言体系 · English dictionary (en-US) · Support content
 *
 * 收录：API 版本表、FAQ、版本更新摘要、可视化效果名。
 */

export const enSupport = {
  api: {
    entries: [
      { name: "Jellyfin / Navidrome / Subsonic", desc: "Backend types and API versions fetched at runtime", type: "Runtime" },
      { name: "Daoliyu Music (道理鱼) / fnOS Music (飞牛)", desc: "Real server versions fetched after sign-in", type: "Runtime" },
      { name: "Baidu Netdisk", desc: "Open platform API version (static display)", type: "Static" },
      { name: "Jamendo", desc: "Independent music library API version (static display)", type: "Static" },
      { name: "Open-Meteo / OpenWeatherMap", desc: "Weather data sources (static display)", type: "Static" },
    ],
  },
  faqs: [
    {
      q: "Which build should I download?",
      a: "TV, phone, tablet, box and emulator all share the same universal APK — no need to pick by device or architecture. The package bundles ARM64 / ARMv7 / x86_64, and the system automatically uses the right one at install time.",
    },
    {
      q: "How do I update when a new version ships?",
      a: "Tap Download latest on the download page to open the newest Gitee Release page, then pick the NASMusicTV-release-*.apk attachment and install over the top — no need to uninstall the old version, and playback history and settings are kept. historical versions are on GitHub / Gitee Releases.",
    },
    {
      q: "Why is the main download link on Gitee?",
      a: "The current v2.39.38 package is about 56 MB (R8 disabled since v2.39.32), above the 25 MiB per-file limit of the Tencent Cloud EdgeOne Makers plan hosting this site, so it is not published alongside the site. The main link opens the newest Gitee Release page (/releases/latest) — no login, no access code, fast in China, and it follows the newest release automatically; pick the APK attachment there. GitHub / Gitee Releases keep historical builds.",
    },
    {
      q: "Can I listen without connecting a NAS backend?",
      a: "Yes. Local music, online music, Baidu Netdisk music and the Jamendo library are all supported; weather radio also searches online sources for mood-matching songs when no NAS is connected.",
    },
    {
      q: "Why can't I see some files in Baidu Netdisk?",
      a: "Under Baidu's open-platform sandbox policy, third-party apps can only access the /apps/NASMusicTV directory and its subdirectories; files outside it cannot be read. Put your music in /apps/NASMusicTV/ (e.g. /apps/NASMusicTV/music/) — the app creates this directory automatically on first use.",
    },
    {
      q: "Why didn't local music scan automatically after install?",
      a: "Local music is now gated behind the master switch in the “Local music” section of Settings: the app no longer requests storage permission at launch — the system prompt only appears when you flip the switch, a denied permission falls back to off, and revoking it while running turns the source off automatically. Downloaded songs are unaffected and always visible.",
    },
    {
      q: "Can songs flagged “may be unlicensed” be played?",
      a: "Playable ones play as usual. These songs are no longer hidden outright — they only carry a “may be unlicensed” flag at the end of the row, and if playback fails the app automatically retries with a playable version of the same title.",
    },
    {
      q: "Where do lyrics and covers come from?",
      a: "Lyrics are fetched in the order embedded → local cache → same-directory LRC file → online match, and once cached they need zero network requests on the next playback; covers are read from embedded audio metadata first, falling back to online album and artist images.",
    },
    {
      q: "How well is the remote control supported?",
      a: "Complete D-Pad focus navigation with HDMI-CEC TV remote media keys; the K-song / MTV full-screen pages show a QR code in the top-right, and scanning it with your phone lets you control the queue and search-add songs.",
    },
    {
      q: "Is the project open source?",
      a: "Yes. The project is open source under GPL v3, mirrored on GitHub and Gitee (faster in China) — issues and PRs are welcome.",
    },
  ],
  changelog: {
    v2_39_38: "Settings gains a “K-song page” switch in the Lyrics & K-song section: entering the K-song page defaults to backing track (on) or original vocals (off), and either can still be switched at any time inside the page. Fixed an immediate crash when opening Settings on old Android 5.1 TVs: the oversized Settings composable was split along section boundaries into a general section, five section composables and sidebar / routing composables, with 176 parameters folded into SettingsScreenParams; dex probes confirm every method passes the legacy verifier.",
    v2_39_37: "Fixed slow TV exit and the black-screen wait: after confirming exit, the main thread only does a light state update and the dialog (with a 70% black scrim) is dismissed immediately; player release, stopService and disconnect waiting moved off the confirmation path (IO coroutine, then back to the main thread), with the disconnect timeout tightened from 1.5s to 500ms. Verified on device.",
    v2_39_36: "Landed the incremental review fixes for v2.39.32–v2.39.35: library search results are headed “Matched songs (N)”, and artist search keeps only relevant cards; the cassette visualizer responds to NumPad Enter from Bluetooth keyboards; search grids on album / artist / genre / decade pages use indexed keys so same-ID results from different sources can no longer crash the page; only on the TV “My page”, favorites / playlist song rows move duration and action buttons to the line below the title so long titles are no longer truncated (library and other screens are unchanged).",
    v2_39_35: "Added the E56 “Cassette Tape” visualizer (BASIC tier, selectable in all three quality levels): wood side panels and a brushed metal chassis, twin VU meters, a clear cassette bay and five transport keys; the VU needles are driven by real bass / mid / treble values with mechanical inertia and peak hold, settle to zero on silence, and the reels turn the same way the tape travels. Up / down on the remote moves focus across the transport keys and OK triggers the action, while phone swipes and canvas taps do the same; the label shows four lines of the real queue with the current track in black and the artist right-aligned on the title row. Three prototype-matching rounds and two on-device revisions landed in the same version (VU red arc, nameplate spacing, previous / next outer keys, peak-tick angle, tap hit-testing, shell screws and chamfers, lid lighting, hub details and vector key icons).",
    v2_39_34: "Library search now lists songs whose title, artist, album or file name contains the query from any tab — albums, artists or songs — and album / artist tabs also show matching songs under their cards.",
    v2_39_33: "Fixed the TV quick dial selecting one entry but applying another: the remote's OK key (DPAD_CENTER) is treated like Enter, dial entries are no longer focus targets, and the centered entry is what confirms. TVs without a speech recognizer no longer show an unselectable “Voice song request” entry.",
    v2_39_32: "Release builds no longer enable R8: no obfuscation and no resource shrinking, so output behaves like debug. Fixed empty URIs and missing progress when an unresolved online track entered the queue — unresolved tracks now use a silent placeholder and request URL resolution before playback starts; the TV search page no longer keeps “Voice search unsupported on this device” pinned in the corner, showing it only when the voice entry is tapped; and the quick dial confirms the centered entry.",
    v2_39_31: "Hotfix for a crash when opening the stats page: PlayStatsViewModel's init block ran before its state fields were declared, so constructing it on the main thread launched a collector synchronously that read an uninitialized state flow and threw a NullPointerException; init now sits after every field, with a source-level ViewModel init-order gate and a runtime regression test. The same build fixes NoSuchMethodError from HashMap.putIfAbsent in the local-library raw index on Android 5.x / 6.x by using the stdlib getOrPut.",
    v2_39_30: "Fixed 20 defects from the final incremental review of v2.39.29 (P1×2 / P2×7 / P3×11): ReplayGain tags are readable again on real Ogg / Opus / Vorbis files; voice and text search no longer truncate legitimate words like “听海” or “player” as command prefixes; favorite toggles from the notification, system media card and home-screen widget broadcast one change event so “My Favorites” updates instantly; playlist push resumes by playlist name and current connection, and no remote empty playlist is created when nothing is pushable; duplicate-merge hidden edges are written serially with pre-write cycle detection so two tracks never vanish at once; cover URL caches rotate by version, local-track source binding uses an id→raw index to drop the O(n²) rescan, LAME delay and padding decode as standard 12+12 bits, gapless probes retry after connectivity returns, and M3U import no longer drops playable URLs.",
    v2_39_29: "Landed the seven roadmap v2.3 features: ReplayGain loudness normalization and gapless playback (positive-gain global headroom, short fades, per-track gain); playlist JSON v3 plus portable M3U export, import dedup and backend playlist push with resume; app-level external playback control and a 4×2 home-screen widget sharing playback mode and favorite state through the system media session; unified voice / text search normalization and a shared search service used by the remote, voice and UI; metadata cleanup and duplicate merging exposed through a display read model covering library, search, favorites, history, playlists, queue and remote; an annual listening report page with full-year counts, incomplete-year labels and history backfill; weak-network playback URL prefetch, an actionable resolve-failure state and cache caps for lyrics / covers / links; and a playlist source-identity and stable-key model that avoids same-ID collisions across servers.",
    v2_39_28: "Landed 14 fixes from the 2026-11-25 full-repository two-axis review: the Gitee release script pins commit and tag objects and verifies the remote branch; queue / playlist / stats / weather-radio / netdisk pages share adaptive margins; player idle recovery follows shuffle / sequential / repeat modes; the Quick Dial plays duplicate queue items by real index; local songs support same-directory and embedded lyrics with a 2MiB sidecar cap; accompaniment cache names use safe hashes with directory-boundary checks; low space on external storage still scans old downloads while new writes fall back to internal storage, and a failed completion marker never leaves a partial file on disk.",
    v2_39_27: "Added the semi-circular Quick Dial (the light-theme scrim became a single full-screen overlay that lets the page show through, and duplicate queue items play by real index): a quick-pick icon beside library search boxes rotates candidates along an arc and one tap fills the query; playback gains a queue dial, candidates are only that category's past queries ranked by hotness, and Settings shows per-category stats with detail / clear views. Landed 62 incremental review findings covering truncated response bodies, cross-platform cache collisions, queue resurrection and crash recovery; library search now displays results in place.",
    v2_39_26: "Fixed initial / full pinyin search failing across NAS, Baidu Netdisk and local sources: one shared substring / full-pinyin / initial matcher, server fallback on zero hits for English terms, and multi-word tokens that must all match; switching tabs re-searches in the new dimension and netdisk / radio search also understands pinyin. Also fixed zero-track and missing-cover network artist pages, nine home-flow and six queue-flow defects.",
    v2_39_25: "Fixed five album-detail defects: Back returns to the library, fast album switching no longer mixes tracks, songs get loading / error / empty states, search-result albums keep their cover and resolve tracks, and the misleading inline “Play” label is gone.",
    v2_39_24: "Fixed the play / pause chain: pausing works while buffering, the icon follows user intent, MTV mode can't be resumed by media keys, MEDIA_STOP now stops and returns to the track start, and an unready player reports why.",
    v2_39_23: "Overhauled artist list / detail and album-tab pagination: loading and error states are wired up, backend exceptions are no longer swallowed into empty lists, Jellyfin paging and fields are complete, and same-name albums merge by “album + artist” so tracks no longer cross over; Daoliyu libraries beyond 500 albums are fully listed.",
    v2_39_22: "Landed 14 review findings: log rotation no longer silently fails on old TVs, crash recovery stops marking half-downloaded files complete, high-quality vocal separation works on long tracks, and Baidu Netdisk indexes no longer save partial results; eight low-severity issues were fixed too.",
    v2_39_21: "Gitee becomes the authoritative repository: optional Tencent location-service key for IP geolocation with a keyless fallback; weather radio uses backend search so songs deep in large libraries can match; the “External storage” download location really takes effect and older downloads stay visible; README download entry and badges moved to Gitee Releases.",
    v2_39_20: "Added a Gitee China mirror (GitHub-to-Gitee pull mirror, triggered on demand with scripts to trigger / check status / verify); fixed weather radio on old TVs by embedding the ISRG Root X1 trust anchor (trust added, verification not loosened) and the too-short log retention window (dedicated E-level quota + high-frequency W dedup), so real errors are no longer drowned out",
    v2_39_19: "Added Gitee mirror setup guide and one-command sync scripts: an on-demand GitHub → Gitee pull mirror plus a push-based fallback; when the GitHub account is flagged, sync switches to username + personal access token credentials with no OAuth required",
    v2_39_18: "Photo wall adds 33 transitions and removes 6 broken tile effects, settling at 70; capture-date watermarks and NAS scan status added; the Arcade Collection is now publicly distributed, taking selectable effects from 26 to 27; TV-driven fixes cover FLAC crashes, line-by-line lyric scrolling, cramped settings values and 40+ more, plus 59 findings from the full-codebase review",
    v2_39_17: "New visualizer effect “Arcade Collection”: an embedded Contra auto-play bot that clears all 8 stages in an endless loop, with 489 frames packed into a single 1024×1024 atlas (about 56 KB) — no remote input needed",
    v2_39_16: "154 findings from the full-codebase review landed in one pass: album transitions crashing hardware rendering on API < 26, missing host allow-listing for Bilibili MV URLs, emoji split by String.length in word-by-word lyrics and more",
    v2_39_14: "New visualizer effect “Eco Earth”: 150 trees / 19 animals / mountains / tornadoes / three cloud layers / aurora / meteors and a four-season cycle, with song energy driving rotation and cloud speed — page and models fully offline",
    v2_39_13: "New visualizer effect “Lyric Stage”: one theme holding 5 switchable sub-modes (dot matrix / word light / full overview / tilted rhythm / split guide), switched with the remote's up / down keys or a phone swipe, persisted across tracks",
    v2_39_10: "New visualizer effect “Open Road”: a native OpenGL ES night highway with terrain / sky / fog / three LOD vegetation layers / an autopilot camera, a low-quality tier and automatic downgrade on sustained low FPS; Pixel Cities completes all 57 cities",
    v2_39_8: "LX Music source scripts added for higher-quality playback URLs with per-platform verification; per-source master switches cover NAS / online / Baidu / Jamendo / local — a disabled source disappears site-wide and is never requested",
    v2_39_6: "Light theme added (follow system / dark / light), remote focus highlight on by default, K-song goes full screen; fixed low contrast in light mode and the phone status / navigation bars staying black",
  },
  effects: {
    names: {
      ARCADE_GAMES: "Arcade Collection",
      BEAT_FIREWORK: "Beat Fireworks",
      BIRDS_FLOCK: "Flock of Birds",
      CASSETTE_TAPE: "Cassette Tape",
      CIRCULAR_RING: "Spectrum Ring",
      CONCENTRIC_GEARS: "Gears",
      CONSTELLATION: "Constellation",
      DESERT_SMOKE: "Desert Smoke",
      DNA: "DNA Helix",
      ECO_GLOBE: "Eco Earth",
      HIGHWAY: "Open Road",
      HYPNOTIC_FUNCTION: "Hypnotic",
      LIGHT_BEAMS: "Light Beams",
      LIQUID_GRID: "Liquid Grid",
      LIQUID_RIPPLE: "Liquid Ripple",
      LOFI_CITY: "Pixel City",
      LYRICS_STAGE: "Lyric Stage",
      MATRIX_RAIN: "Matrix Rain",
      MOLECULE: "Molecule",
      MOONLIT: "Moonlit",
      ORBITAL_RINGS: "Solar System",
      PHOTO_WALL: "Photo Wall",
      QIANLI_SCROLL: "A Thousand Li of Rivers and Mountains",
      RADAR_GRID: "Radar",
      SEASIDE: "Seaside",
      SNOW_CEDAR: "Snow Cedar",
      STAR_TRAILS: "Star Trails",
      TRIPOD_FOG: "Fog of War",
      VINTAGE_TV: "Vintage TV",
      WORLD: "3D World Globe",
    },
  },
};
