/**
 * 多语言体系 · English dictionary (en-US) · Screens
 *
 * 收录：界面预览页 / 首页 Screens 区的 20 个界面（含 3 张设置页分区补图）。
 * 文案按 v2.40.0 扁平化改版及 v2.40.1~v2.40.4 后续调整同步（2026-12-22）。
 */

export const enScreens = {
  screens: {
    dashboard: {
      name: "Home Dashboard",
      tag: "TV / Phone",
      desc: "The flat home screen: a status row and navigation on top (selection shown as a vector icon, primary-colored text and a 2dp underline), a Continue listening / Weather hero, then Recently played / Newly added / Favorites sections and a bottom stats row; “Shuffle mix” and “Smart radio” keep their own headings with a Shuffle again action. The top-right playback capsule truncates long titles to six characters (grapheme-safe, so emoji stay intact). On phone portrait the hero's Play button is icon-only with the Queue button removed; tapping it opens the player and makes sure the current track actually starts.",
      hint: "Move focus with the remote's up / down keys; press OK to open the player",
    },
    player: {
      name: "Player",
      tag: "TV / Phone",
      desc: "The player now uses flat colors and 1px hairlines — no gradient backdrop, no gradient progress track, no cover glow and no drawn shadows. Portrait uses a bottom five-key transport bar (no MiniPlayer) and “Quick pick” opens the semicircular queue dial; landscape / TV follows the prototype: a 380dp left column with a 300dp cover, a bold title row with favorite / download, an info row with ℹ / ↻ icon buttons, plain-text badges and a 1px hairline, parameter chips with a transparent background and a 2dp primary-colored underline for the selected one, and a 4dp hairline progress track (6dp focused) whose thumb appears only on focus. Lyrics sit on the right with a “Lyric source” dropdown that includes a “Re-search lyrics & cover” entry; online songs show a NET badge and can be re-resolved, with previews of 60 seconds or less upgraded to the full version automatically. The immersive player switches between plain cover / cover + vinyl / portrait, with a full-screen artwork-tinted blurred backdrop (a software box-blur fallback on older TVs).",
      hint: "Left / right keys change tracks; OK plays / pauses",
    },
    karaoke: {
      name: "K-Song",
      tag: "TV only",
      desc: "Full-screen immersive K-song: title and artist centered on top, two lines of word-by-word lyrics advancing in the middle (the current word highlighted), play / previous / next and a thin progress bar at the bottom, and one-tap switching for pitch shift, playback speed, original / backing track and quality lock on the right. Instant preview is supported: ←/→ changes the setting live in the dialog, only confirming saves it, and going back restores the previous setting. Settings can choose whether this page opens with backing track or original vocals. All icon slots are now vector icons with accessibility labels, and controls have no background fill with a 3dp primary focus outline; it pairs with the phone QR remote.",
      hint: "Left / right keys on the remote switch original / backing track",
    },
    mtv: {
      name: "MTV Player",
      tag: "TV / Phone",
      desc: "Full-screen immersive music video: the MV frame fills the entire screen with a clean title and word-by-word lyrics in the center, one-tap back in the bottom-left, previous / pause / next and a thin progress bar at the bottom, and “Lyrics” / “Switch” in the bottom-right to jump back to lyrics or change to another MV. Buttons use the flat icon tokens and show a 3dp primary outline on focus.",
      hint: "OK toggles lyrics; left / right keys switch to another MV",
    },
    visualizer: {
      name: "Visualizer Stage",
      tag: "TV / Phone",
desc: "32 selectable full-screen visualizer effects in the public build (the classic 26 plus the Arcade Collection, Cassette Tape, Lighthouse, Midnight Rain, Forest Cabin and Qingcheng Mountain — Lighthouse and Qingcheng are high-quality-tier only), alongside experimental Pixel Cities (57 cities), Open Road, A Thousand Li of Rivers and Mountains, Lyric Stage and Eco Earth; low / medium / high quality tiers, one-tap exit in the top-left, the current lyric line in the top pill, the song title and artist always visible bottom-left, and progress dots at the bottom; the effect you pick on the remote stays fixed, the cassette effect takes up / down to pick a transport key and OK to trigger it, particles pulse with the beat and the lyric dot matrix auto-scales its font; the Lighthouse's waves / whitecaps / clouds / rain / camera shake react to the music (brightness, beam fog and sun angle are now fixed), Midnight Rain maps rain volume / flashes / bokeh / wipe rhythm / droplet density to separate frequency bands, and Qingcheng Mountain drives rain, ripples and foliage from the music while cycling rain / clear / mist / drizzle on track changes.",
      hint: "Left / right keys instantly switch between the 32 effects",
    },
    "photo-wall": {
      name: "Photo Wall",
      tag: "TV / Phone",
      desc: "Full-screen photo slideshow visualizer: three mixed sources (gallery / external storage / Jellyfin), 70 random transitions, a red capture-date watermark in the bottom-right after each photo settles, slow Ken Burns push-in, optional audio reaction (beat pulse / bass breathing); full-screen or complete fit modes, on-device face detection showing only photos containing portraits, and automatic NAS scanning with status shown in Settings.",
    },
    library: {
      name: "Library",
      tag: "TV / Phone",
      desc: "The library is now five pages, opening on Artists by default. Page and top-nav selection use primary-colored text with a 2dp underline instead of teal filled pills. Search moved to a top-bar icon, with counts, an A–Z index and a cover grid using unified corner and spacing tokens. On phones, search terms are added to the semicircular quick-pick dial; once NAS connects, songs / albums load from a local cache first for an instant open.",
      hint: "Left / right to switch pages, OK to select",
    },
    discover: {
      name: "Discover",
      tag: "TV / Phone",
      desc: "Switch to the “Discover” page in the library: two rows of filter groups (style / theme) in one view (each row pairs a group name with flat filter chips), with the selected chip shown as primary-colored text plus a 2dp underline; results below aggregate NAS + online + Baidu + Jamendo cards and song rows.",
    },
    search: {
      name: "Search",
      tag: "TV / Phone",
      desc: "The top-bar search entry opens a global search dialog with source filters, recent searches (selecting one fills the input again) and one-tap clear; on TV, press OK to type via a phone QR code, and submitting filters the library by keyword. The result area offers “Play all” / “Add to queue” plus a hit count, and each row shows index, cover, title, source tag, artist, with duration and download / favorite / add to queue / add to playlist icons at the end; pinyin initials match too, and search terms are added to the library's quick-pick dial.",
    },
    "weather-radio": {
      name: "Weather Radio",
      tag: "TV / Phone",
      desc: "Rebuilt around a weather hero: location, a large temperature reading and humidity / wind speed, with “▶ Play all” and “Shuffle again”; mood chips below (sunny·light music / cloudy·folk / rainy·piano / snowy·warm / windy·upbeat / thunderstorm·epic) use primary-colored text with a 2dp underline when selected, default to the live weather and regenerate the queue on tap; the “Radio songs (N)” list shows index, cover, title, source tag, artist and a download button.",
    },
    detail: {
      name: "Detail Page",
      tag: "TV / Phone",
      desc: "Album / artist details: back key + large title, a circular artist avatar or album cover on the left, and a song list on the right (index, square cover, title, source tag, artist, duration and inline icons), with “Play all” / “Add to queue” and the total in the top-right. Artist pages gain album / song pagination and fallback album cards now carry artwork and track counts; navigation and selection use primary-colored text with a 2dp underline.",
    },
    queue: {
      name: "Play Queue",
      tag: "TV / Phone",
      desc: "The large “Play queue” title with a track count, a total duration in the header and a “Clear” button; a fixed large cover card for the current track on the left, and a queue list with index, title, artist and source / status tags on the right. The playing row is marked with primary-colored text and a left-side indicator instead of a full-row highlight, rows end with duration and download ↓ / move up ↑ / move down ∨ / remove × actions, touch taps no longer leave a focus ring behind, and the bottom “Quick pick” button opens the semicircular dial.",
    },
    mine: {
      name: "My Page",
      tag: "TV / Phone",
      desc: "The page opens with Favorites / Playlists / Downloads tabs (Playlists selected in the screenshot, with “Metadata cleanup” at top-right), using primary-colored text and a 2dp underline for the selected one, plus playlist management / new playlist entries. Playlist rows carry an “Imported” marker and track count, with play / rename / complete / delete actions inline. Download rows can be removed and the heart shows the real favorite state, with the list refreshing as soon as a download finishes; playlist “Complete” buttons show progress and a result message, and Favorites no longer repeat the “Add to queue” button.",
    },
    settings: {
      name: "Settings",
      tag: "TV / Phone",
      desc: "Split left / right: the settings sidebar is now three groups with twelve sections (Playback experience / Content & sources / System & maintenance, no longer just General / Playback / Download / Server), with a teal primary-colored label and a 3dp left indicator bar (plus a 2dp underline on the top bar) for the selection. One page manages language, theme (follow system / dark / light), playback mode, in-app volume, the auto-find-full-song and extended-resolve-scope switches, visualizer quality (low / medium / high), the local music master switch, lyric scaling, cover filters, the K-song default mode, lyric font size, log level, weather API key and endpoint configuration; a playlist card (server playlists / push to NAS) and a Baidu Netdisk “Browse netdisk” entry were added, and cache management groups NAS library cache with netdisk index overview / rebuild / clear and extraction progress. The old “Focus highlight” and “Interface animation” switches are gone; LX script entries are indented one level and disabled when the master switch is off.",
    },
    "settings-effects": {
      name: "Settings · Visual Effects",
      tag: "TV / Phone",
      desc: "The “Visual effects” settings section: “Visualizer” offers high / medium / low quality tiers to match device performance — High is maximum quality (350 particles / 3 glow layers / frame buffering allowed, may drop frames on low-end devices), Medium is the balanced default (64 columns / 150 particles / 2 glow layers), and Low saves power (32 columns / no particles / no trails, ULTRA effects unavailable). The selected sidebar item uses a teal primary-colored label and a 3dp indicator bar.",
      hint: "Left / right to change quality tier; OK to confirm",
    },
    "settings-cache": {
      name: "Settings · Cache",
      tag: "TV / Phone",
      desc: "The “Cache management” settings section: four stat cards at the top show total usage (135.1 MB in the screenshot), covers (97.5 MB), lyrics (19.3 KB) and free space (4.39 GB), grouping NAS library cache and netdisk index overview. “Cache strategy” below offers automatic lyric / cover caching toggles, plus rebuild / clear and extraction progress entries.",
      hint: "Move focus with the D-pad; OK toggles a switch",
    },
    "settings-network": {
      name: "Settings · Advanced Network",
      tag: "TV / Phone",
      desc: "The “Advanced network” settings section: a “Connectivity” network test entry and “Music search endpoints” configuration (a custom endpoint replaces the official address directly — a typo breaks connectivity — with preset endpoints and an “Expand all” action). The weather API key and other endpoint settings are managed here too.",
      hint: "OK to run the network test or expand endpoints",
    },
    connection: {
      name: "Connection",
      tag: "TV / Phone",
      desc: "The centered “Server configuration” card now offers a phone QR code to fill in server details and shows five backend types (Jellyfin / Navidrome / Subsonic / Daoliyu Music / fnOS Music) as focusable cards, with vector icons, primary-colored text and a 2dp underline for the selection. A server address field (example http://192.168.0.190:8096) sits above a “Test connection” button, and the default port switches with the type; fnOS Music also has an access code field that can be left empty when protection is off. Connection failures distinguish address / credentials / network / access code, and changing the address or type no longer leaves a stale test result behind.",
    },
    about: {
      name: "About",
      tag: "TV / Phone",
      desc: "Settings navigation on the left (three groups, twelve sections, with primary-colored text and a 2dp underline for the selection) and an “About” title on the right, with an info table of label-value rows: app name NAS Music TV, version v2.40.4, build type release, license GPL v3, supported backends Jellyfin / Navidrome / Subsonic / 道理鱼 / 飞牛, and real backend API versions and connection status viewable at runtime.",
    },
    remote: {
      name: "Phone Remote",
      tag: "Phone only",
      desc: "The remote page opened by scanning with your phone: “Play queue / Search” dual tabs at the top, a “Now playing” card showing the current track and source, queue rows supporting ↓ download / ↑↓ reorder / × remove, and search to add songs to the TV.",
    },
  },
  screenHintDefault: "Left / right to switch, OK to select",
};
