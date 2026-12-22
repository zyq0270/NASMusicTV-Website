/**
 * 多语言体系 · English dictionary (en-US) · Screens
 *
 * 收录：界面预览页 / 首页 Screens 区的 20 个界面（含 3 张设置页分区补图）。
 * 文案只描述这一屏呈现的内容与可完成的操作，不展开实现过程与技术细节。
 */

export const enScreens = {
  screens: {
    dashboard: {
      name: "Home Dashboard",
      tag: "TV / Phone",
      desc: "A connection status row and top navigation, a Continue listening / Weather hero, then Recently played / Newly added / Favorites sections and a bottom stats row; Shuffle mix and Smart radio each have their own heading with a “Shuffle again” action. A now-playing capsule keeps the current song in the top-right — tap to open the player. On phone portrait, the Play button starts the current track right away.",
      hint: "Move focus with the remote's up / down keys; press OK to open the player",
    },
    player: {
      name: "Player",
      tag: "TV / Phone",
      desc: "Cover, title, artist and source tags on the left; lyrics, sound, timer and volume controls along the top; previous / play / next / repeat and the Spectrum / K-song / MTV shortcuts at the bottom. The right side shows scrolling lyrics with a “Lyric source” menu to re-search lyrics and covers. Online songs can be re-resolved or upgraded to the full version; the immersive player switches between plain cover, vinyl and artist portrait, with a full-screen backdrop tinted from the artwork. Phone portrait uses a five-key transport bar and a “Quick pick” queue dial.",
      hint: "Left / right keys change tracks; OK plays / pauses",
    },
    karaoke: {
      name: "K-Song",
      tag: "TV only",
      desc: "Full-screen immersive K-song: title and artist centered on top, two lines of word-by-word lyrics advancing in the middle, play / previous / next and a thin progress bar at the bottom. On the right, switch pitch, playback speed, original / backing track and audio quality, with instant preview before confirming. Settings lets you choose whether this page opens in backing-track or original mode, and the phone QR remote makes requests effortless.",
      hint: "Left / right keys on the remote switch original / backing track",
    },
    mtv: {
      name: "MTV Player",
      tag: "TV / Phone",
      desc: "The MV fills the screen with a clean title and word-by-word lyrics in the center, one-tap back in the bottom-left, previous / pause / next and a thin progress bar at the bottom, plus “Lyrics” / “Switch” in the bottom-right to return to lyrics or choose another MV.",
      hint: "OK toggles lyrics; left / right keys switch to another MV",
    },
    visualizer: {
      name: "Visualizer Stage",
      tag: "TV / Phone",
      desc: "32 selectable full-screen effects in the public build — classic spectrum plus Arcade Collection, Cassette Tape, Lighthouse, Midnight Rain, Forest Cabin and Qingcheng Mountain, alongside Pixel Cities, Open Road, A Thousand Li of Rivers and Mountains, Lyric Stage and Eco Earth; Lighthouse and Qingcheng Mountain are high-quality-tier only. One-tap exit sits top-left, the current lyric line appears in a top pill, the song title and artist stay bottom-left, and progress dots line the bottom. The effect you pick stays fixed, cassette transport keys respond to up / down, and rain, forest and lighthouse scenes move with the music.",
      hint: "Left / right keys instantly switch between the 32 effects",
    },
    "photo-wall": {
      name: "Photo Wall",
      tag: "TV / Phone",
      desc: "Full-screen photo slideshow mixing phone gallery, external storage and Jellyfin photos, with 70 random transitions and the current lyric line and title overlaid; a red capture-date watermark appears bottom-right after each photo settles, with slow Ken Burns motion, optional beat response, full-screen or complete fit modes, portrait filtering, and automatic NAS scanning with status shown in Settings.",
    },
    library: {
      name: "Library",
      tag: "TV / Phone",
      desc: "Five pages — Albums, Artists, Songs, Discover and Radio — opening on Artists, with search in the top bar, entry counts, an A–Z index and tidy cover grids. Substring, full pinyin and initial search work across NAS, netdisk and local libraries; on phones, search terms feed the quick-pick dial, and the NAS library appears right away once connected.",
      hint: "Left / right to switch pages, OK to select",
    },
    discover: {
      name: "Discover",
      tag: "TV / Phone",
      desc: "The Discover page lays out Style and Theme filter rows in one view — folk, rock, ancient-style, rap, plus travel, driving, coffee, sports, rainy days, at home and more. Tap to filter, then play all or add to the queue from the NAS, online, Baidu Netdisk and Jamendo results below.",
    },
    search: {
      name: "Search",
      tag: "TV / Phone",
      desc: "The top-bar search entry opens a global search sheet: type “Search songs, albums, artists…”, filter by NAS / online / Baidu / Jamendo / local, revisit recent searches or clear them, and on TV press OK to type via a phone QR code. Submitting filters the library with a hit count, “Play all” / “Add to queue”, and download / favorite / queue / playlist actions on each row; pinyin initials match too.",
    },
    "weather-radio": {
      name: "Weather Radio",
      tag: "TV / Phone",
      desc: "A weather hero shows location, a large temperature, humidity and wind speed, with “▶ Play all” and “Shuffle again”. Six mood combinations (sunny·light music, cloudy·folk, rainy·piano, snowy·warm, windy·upbeat, thunderstorm·epic) auto-select from the live weather and regenerate the queue on tap; “Radio songs (N)” lists index, cover, title, source, artist and a download button.",
    },
    detail: {
      name: "Detail Page",
      tag: "TV / Phone",
      desc: "Album / artist details: a back key and large title on top, “Play all” / “Add to queue” and the total in the top-right, a circular artist avatar or album cover on the left, and a song list with index, square cover, title, source tag, artist, duration and inline actions on the right. Artist pages have Albums / Songs tabs with cover art and track counts.",
    },
    queue: {
      name: "Play Queue",
      tag: "TV / Phone",
      desc: "The large “Play queue” title with track count, total duration and “Clear” in the header; a fixed large cover card for the current track on the left, and queue rows with index, title, artist and source / status tags on the right. The playing row stands out in primary-colored text with a left indicator, rows end with duration and download ↓ / move up ↑ / move down ∨ / remove ×, and bottom “Quick pick” opens the semicircular dial.",
    },
    mine: {
      name: "My Page",
      tag: "TV / Phone",
      desc: "A now-playing bar stays at the top with cover, play button, title, artist, source tag and download / favorite / add to queue / add to playlist shortcuts. Below are Favorites / Playlists / Downloads tabs with playlist management and creation entries. Playlist rows show track counts and an “Imported” marker with play / rename / complete / delete actions; download rows can be removed and show the real favorite state.",
    },
    settings: {
      name: "Settings",
      tag: "TV / Phone",
      desc: "Split left / right: the sidebar groups twelve sections under Playback experience, Content & sources and System & maintenance. The right panel covers interface language, theme, playback mode, in-app volume, equalizer, visualizer quality, local music master switch, lyric scaling and font size, cover filters, K-song default mode, cache management, playlist card and netdisk browse entry, and endpoint / weather settings.",
    },
    "settings-effects": {
      name: "Settings · Visual Effects",
      tag: "TV / Phone",
      desc: "The “Visual effects” section offers High, Medium and Low visualizer quality tiers: High brings the richest detail for capable devices, Medium balances looks and smoothness, and Low keeps resources light so older devices stay fluid. Certain high-detail scenes are available in High only.",
      hint: "Left / right to change quality tier; OK to confirm",
    },
    "settings-cache": {
      name: "Settings · Cache",
      tag: "TV / Phone",
      desc: "The “Cache management” section: four stat cards show total usage, covers, lyrics and free space, bringing NAS library cache and netdisk index together. “Cache strategy” below offers automatic lyric / cover caching options, plus rebuild, clear and cover extraction progress.",
      hint: "Move focus with the remote's arrow keys; OK toggles a switch",
    },
    "settings-network": {
      name: "Settings · Advanced Network",
      tag: "TV / Phone",
      desc: "The “Advanced network” section: a “Connectivity” network test and “Music search endpoints” configuration with presets or custom addresses and an “Expand all” action. The weather API key and other endpoint settings are managed here too.",
      hint: "OK to run the network test or expand endpoints",
    },
    connection: {
      name: "Connection",
      tag: "TV / Phone",
      desc: "The centered “Server configuration” card offers a phone QR code to fill in server details and five backend cards — Jellyfin, Navidrome, Subsonic, Daoliyu Music and fnOS Music. Enter the server address and tap “Test connection”; the default port follows the chosen type, fnOS Music has an optional access code field, and failures clearly point to the address, credentials, network or access code.",
    },
    about: {
      name: "About",
      tag: "TV / Phone",
      desc: "Settings navigation on the left and an “About” info table on the right listing app name NAS Music TV, version, build type, GPL v3 license, the five supported backends, connection status and server version information.",
    },
    remote: {
      name: "Phone Remote",
      tag: "Phone only",
      desc: "The remote page opened by scanning with your phone: “Play queue / Search” dual tabs at the top, a “Now playing” card showing the current track and source, queue rows supporting ↓ download / ↑↓ reorder / × remove, and search results added straight to the TV queue.",
    },
  },
  screenHintDefault: "Left / right to switch, OK to select",
};
