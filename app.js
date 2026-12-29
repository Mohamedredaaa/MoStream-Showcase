(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      pageTitle: 'MoStream — Cross-Platform Streaming Ecosystem Showcase',
      skipToContent: 'Skip to main content',
      navShowcase: 'Showcase',
      navPlatforms: 'Platforms',
      navArchitecture: 'Architecture',
      navEngineering: 'Engineering',
      navVerification: 'Verification',
      headerCta: 'Explore Suite',
      heroTitle: 'One streaming suite. Built natively for every screen.',
      heroLead:
        'Four production runtimes from one unified monorepo—zero-framework Vanilla JS for Samsung Tizen TVs, Rust & Tauri v2 for Windows PCs, Kotlin & Jetpack Compose for Android phones, synchronized on Cloudflare Workers & D1.',
      heroPrimaryCta: 'Explore All 4 Platforms',
      heroSecondaryCta: 'Inspect Architecture',
      proofTestsLabel: 'Automated Tests',
      proofTestsSub: '+ 13 E2E',
      proofBinariesLabel: 'Shipped Footprint',
      proofCatalogLabel: 'Offline Catalog',
      proofCatalogSub: 'titles',
      proofReleaseLabel: 'Unified Release',
      inspectFull: 'Inspect full view',
      heroBannerTitle: 'MoStream Unified Multi-Device Suite (v2.4.4)',
      heroBannerCaption:
        'Samsung Tizen Smart TV (1080p), Windows Desktop PC with Floating Trailer PiP, and native Android Jetpack Compose sharing one catalog and edge sync layer.',
      capTv: 'Samsung Tizen TV v1.5.3',
      capPc: 'Windows Tauri v2 v1.3.3',
      capMob: 'Android Compose v2.3.4',
      promoTitle: 'Built as One Connected Cinema Suite',
      promoLead:
        'Promotional showcase plates capturing how Smart TV, Windows Desktop, Android Mobile, and Cloudflare Edge Sync work together—click any plate to inspect in full resolution.',
      promoSyncTitle: 'Cross-Device Continuity & 6-Digit TV Pairing',
      promoSyncCap: 'Start on Smart TV, resume on Android or Windows PC at the exact second via Cloudflare D1.',
      promoTvTitle: '10-Foot Living Room Cinema Engine',
      promoTvCap: 'Zero-framework Vanilla JS for Samsung Tizen TVs with 3×2 HUD, 4-Server failover & 1.05 MB .wgt footprint.',
      promoPcTitle: 'Native Rust Shell & Floating Trailer PiP',
      promoPcCap: 'Watch trailers in a floating click-through PiP player while browsing, backed by Rust origin hardening.',
      promoMobTitle: 'Native Android Compose · Hardened 9 to 16',
      promoMobCap: '3.48 MB R8 APK with WebP 3-bucket artwork cache, Movie Franchise Parts, and −45% RAM on legacy devices.',
      platformsTitle: 'Hardware-Tuned Clients, One Ecosystem',
      platformsLead:
        'Each screen runs its own purpose-built runtime instead of a single bloated cross-platform wrapper. Switch platforms below to inspect live screenshots, native capabilities, and binary specs.',
      tabTv: 'Samsung Smart TV',
      tabDesktop: 'Windows Desktop',
      tabMobile: 'Android Mobile',
      tabWorker: 'Cloud Sync Edge',
      specVersion: 'Version',
      specArtifact: 'Package',
      specTests: 'Tests',
      specDatabase: 'Database',
      specCrypto: 'Crypto',

      tvTitle: 'Samsung Tizen Smart TV Runtime',
      tvSummary:
        'Zero-framework ES2020 Vanilla JS engineered for low-RAM Samsung TVs (Tizen 2.3+). Boots from a < 65 KB critical catalog slice, navigates every screen via deterministic 2D D-pad spatial focus, and packages cleanly into a 1.05 MB signed .wgt widget.',
      tvShotHudTitle: '3×2 Player Settings HUD',
      tvShotHudCap: 'Live provider speed probing (20ms · Fast), 50+ sub-servers, 1-click Skip, Wyzie subtitles & Screen Fit.',
      tvShotDetailsTitle: 'Movie Franchise Collections',
      tvShotDetailsCap: 'Multi-part franchises grouped newest-first with cast pills and watchlist sync.',
      tvShotHomeTitle: '10-Foot Home & Remote Shortcuts',
      tvShotHomeCap: 'Two-stage boot hydration with TV color-key bindings and RTL/LTR switch.',
      tvShotSearchTitle: 'Pro Discovery & Multi-Facet Search',
      tvShotSearchCap: 'Exact years, rating 10–5, multi-select genres, 18 bilingual topics & Anime split.',
      tvShotSettingsTitle: 'Playback, 6-Digit Pairing & Safety',
      tvShotSettingsCap: 'Auto-Fastest routing, per-title server memory, GuardianPin & ContentShield.',
      tvCap1: 'Two-stage catalog hydration (<code>catalog-boot.js</code> &lt; 65 KB + idle full merge) staying strictly under the 2,500 KB Tizen unpacked budget.',
      tvCap2: 'Enter-to-Edit 2D D-pad stepper locks for Subtitle Font Size, Brightness, Volume, and Screen Fit without losing focus.',
      tvCap3: '6-digit AES-256-GCM pairing links a Smart TV to your personal Cloud Sync account in seconds without remote password typing.',
      tvCap4: 'Unreleased TV episode badges, season release counters, Next-Episode guard, and 2-press force-try gate.',

      pcTitle: 'Windows Desktop PC (Rust + Tauri v2)',
      pcSummary:
        'Native Windows application compiled with Rust Tauri v2, WebView2, and LTO strip optimization. Features an exclusive floating click-through Trailer Picture-in-Picture player, zero-crate Rust origin hardening, Pinned IndexedDB artwork caching, and SHA-256 verified in-app updates.',
      pcShotPipTitle: 'Floating Click-Through Trailer PiP',
      pcShotPipCap: 'Keep trailers playing in a draggable floating window while browsing shelves or opening other titles.',
      pcShotHudTitle: '3×2 HUD & Local .SRT / .VTT Support',
      pcShotHudCap: 'Hedged dual-race startup, real-time speed badges, forward-only Skip, and custom subtitle files.',
      pcShotDetailsTitle: 'Multi-Trailer Carousel & Wrapped Seasons',
      pcShotDetailsCap: 'Official trailers, teasers, cast credits, and wrapped 10+ season episode navigation.',
      pcShotSearchTitle: 'Instant Search (Ctrl+K) & Filter Index',
      pcShotSearchCap: 'Sub-millisecond local QueryIndex paired with live TMDB discovery.',
      pcShotSettingsTitle: 'Pinned Cache, Sync & SHA-256 Updater',
      pcShotSettingsCap: 'Permanent Top-250/2026+ poster cache, storage meter, and verified Rust installer updates.',
      pcCap1: 'Rust <code>navigation_policy.rs</code> enforces a strict origin/scheme allowlist and feeds subframe HTTP/network failures into Stream Diagnostics.',
      pcCap2: 'Zero-dependency FIPS 180-4 SHA-256 + <code>MZ</code>/OLE magic-byte verification inside Rust before launching downloaded NSIS/MSI updates.',
      pcCap3: 'Native fullscreen (<code>F11</code> / <code>F</code>), <code>Ctrl+K</code> quick search, mouse shelf chevrons, and portable 4.58 MB single-file <code>.exe</code> build.',
      pcCap4: '3-bucket IndexedDB cache separating permanent Pinned <code>w185</code> posters from bounded temporary posters and <code>w780</code> backdrops.',

      mobTitle: 'Android Mobile (Kotlin + Jetpack Compose + Media3)',
      mobSummary:
        'Native Android client crafted in Kotlin and Jetpack Compose with R8 full-mode shrinking (3.48 MB APK), 3-bucket WebP artwork storage (~50% smaller), a clean 4-tab Settings architecture, and automatic Android 9 / Huawei EMUI WebView compatibility & crash recovery.',
      mobShotHomeTitle: 'Home & Top 10',
      mobShotHomeCap: 'Hero poster card, franchise part badges, and daily delta sync.',
      mobShotDetailsTitle: 'Franchise Parts Sheet',
      mobShotDetailsCap: 'Multi-part movies grouped newest-first with server selector and cast.',
      mobShotBrowseTitle: 'Pro Browse Cockpit',
      mobShotBrowseCap: 'Instant filtering across 6,831+ titles by year, rating, topic & format.',
      mobShotSearchTitle: 'Instant Search',
      mobShotSearchCap: 'Offline-first instant search with WebP cached posters and zero flicker.',
      mobShotSettingsTitle: '4-Tab Settings & Sync',
      mobShotSettingsCap: 'General, Playback, Storage & Updates, Safety, and instant RTL/LTR switch.',
      mobCap1: '<code>WebViewCompatPolicy</code> auto-detects Android 9 / Huawei WebView (Chromium &lt; 105), injects ES5 polyfills, prioritizes compatible providers, and auto-recovers renderer crashes up to 2×.',
      mobCap2: '<code>onTrimMemory</code> eviction + 40 MB bitmap RAM cap on Android ≤ 10 cut verified Home RAM by 45% (206 MB → 114 MB) on physical Huawei hardware.',
      mobCap3: '3-bucket native WebP artwork cache (~50% storage savings) + compressed <code>.jgz</code> boot/full catalog with 24-hour delta refresh and zero background drain.',
      mobCap4: 'In-app private-repo APK updater with SHA-256 + <code>PK</code> header verification, <code>FileProvider</code> install flow, and salted PBKDF2 <code>GuardianPin</code>.',

      wkTitle: 'Cloudflare Workers + D1 Edge Sync & Proxy',
      wkSummary:
        'Zero-cost serverless edge backend synchronizing Continue Watching, per-episode TV progress, My List, preferred servers, and portable preferences across all 3 platforms—plus 6-digit AES-256-GCM Smart TV pairing, SubSource ZIP subtitle extraction, and authenticated private-repo OTA release proxying.',
      wkRoutesTitle: 'Edge API Surface',
      wkRoute1: 'PBKDF2-SHA256 (100k iter) + allowlist',
      wkRoute2: 'SHA-256 hashed bearer tokens & instant revoke',
      wkRoute3: '300s 6-digit TV code, AES-256-GCM handoff',
      wkRoute4: 'Monotonic seq delta log, LWW & watermarks',
      wkRoute5: 'Authenticated backup search + server-side ZIP extract',
      wkRoute6: 'Private GitHub Releases OTA proxy (zero client PATs)',
      wkGuaranteesTitle: 'Merge & Security Guarantees',
      wkCap1: '<strong>&lt; 5s Clobber Guard:</strong> Opening a title briefly on another device never overwrites deep playback progress; resuming rewinds 5s for context and auto-advances past 95%.',
      wkCap2: '<strong>History Clear Watermarks:</strong> Clearing watch history stamps <code>profile_watermarks.history_cleared_at</code> so offline devices syncing later never resurrect deleted entries.',
      wkCap3: '<strong>Per-Episode Map Union:</strong> Watching S02E04 on TV and S02E05 on Mobile merges cleanly without dropping either episode\'s timestamp.',
      wkCap4: '<strong>Zero Exposed Credentials:</strong> GitHub PATs, pairing secrets, and SubSource keys live strictly in Wrangler Secrets—never inside client binaries or git history.',

      archTitle: 'System Architecture & Live Failover Flow',
      archLead:
        'Every app draws from one canonical catalog core, synchronizes through Cloudflare Edge, and plays streams through an intelligent fastest-first 4-provider mesh with forward-only sub-server skipping.',
      topoTitle: 'Cross-Platform Data & Sync Topology',
      topoClients: 'Hardware-Tuned Clients',
      topoEdge: 'Cloudflare Edge & Core',
      topoExternal: 'Media & Metadata Mesh',
      topoWorkerDesc: 'PBKDF2 Auth · 6-Digit AES-GCM Pair · Delta LWW · SubSource & OTA Proxy',
      topoD1Desc: '10 Tables · Monotonic seq · Tombstones · Watermarks',
      topoCoreDesc: '7,451 Titles · Movie Collections · ContentShield · FilterEngine',
      topoTmdbDesc: '24h Delta Refresh · Cast · Air Dates',
      topoMeshTitle: '4-Server Streaming Mesh',
      topoMeshDesc: 'Server 1 · Server 2 · Server 3 · Server 4',

      simTitle: 'Interactive Failover & Sub-Server Skip',
      simSub:
        'Test how MoStream probes latency, freezes the timeline until real frames render, and skips slow sub-servers forward-only without relooping.',
      simSkipBtn: 'Skip Slow Sub-Server',
      simResetBtn: 'Reset Probe',
      simLegacyOff: 'Android 9 Mode: Off',
      simLegacyOn: 'Android 9 Mode: Active',
      simTimelineFrozen: 'Timeline Frozen at 00:00 (handshaking)',
      simTimelinePlaying: 'Playback Locked · Timeline Resumed',
      simTimelineExhausted: 'All 12 slots tried · 8-Scenario Diagnostics Shown',
      simNoteModern: 'Fastest-first order: Server 1 → Server 2 → Server 3 → Server 4. Click Skip to advance without restarting the loop.',
      simNoteLegacy: 'Legacy WebView detected (Chromium < 105): ES2020-safe Server 3 & Server 4 promoted first; Server 2 routed to legacy-safe mirror.',
      simNoteSkipped: 'Skipped slow mirror forward-only — now testing {provider} ({mirror}). Zero reloop.',
      simNoteExhausted: 'Every untried sub-server swept once. Displaying human-readable bilingual Stream Diagnostics.',

      strengthsTitle: 'Engineering Decisions That Set MoStream Apart',
      strengthsLead:
        'Every architectural feature solved a real production failure observed on actual living-room TVs, mid-range Android 9 phones, and Windows laptops.',
      str1Title: 'Smart 4-Server Playback & 8-Scenario Diagnostics',
      str1Tag: 'Server 1 · Server 2 · Server 3 · Server 4',
      str1Body:
        'Probes latency across all 4 providers, runs a natural per-provider sub-server sweep across 50+ mirrors with hedged dual-race startup on Desktop & Mobile, freezes the timeline until confirmed playback, and translates DNS blocks, timeouts, or offline embeds into human-readable bilingual recovery diagnostics.',
      str2Title: 'Android 9 & Huawei EMUI WebView Hardening',
      str2Body:
        'Automatically detects legacy OEM engines (<code>com.huawei.webview</code> / Chromium &lt; 105), promotes ES2020-safe providers first, injects lightweight ES5 polyfills (<code>Object.hasOwn</code>, <code>Array/String.prototype.at</code>), recovers renderer crashes up to 2× in <code>onRenderProcessGone</code>, and trims Home RAM from 206 MB down to 114 MB.',
      str3Title: '3-Bucket WebP & Permanent Pinned Artwork Cache',
      str3Body:
        'Eliminates repetitive cover redownloads without bloating storage: permanently pins posters for Top 250 classics, 2026+ releases, Trending, My List, and watched titles, isolates large <code>w780</code> backdrops into a capped bucket, compresses Android images to WebP, and exposes a live storage meter in Settings.',
      str4Title: 'Wyzie-First Bilingual Subtitles & Live Dialogue Sync',
      str4Body:
        'Prioritizes Wyzie and SubDL with an authenticated Worker-proxied SubSource backup (automatic ZIP extraction), paired with one-press Auto-Sync to Dialogue, ±0.5s / ±1.0s offset steppers, custom <code>.SRT/.VTT</code> loading, and full RTL Arabic rendering across all 3 screens.',
      str5Title: 'Defense-in-Depth Security & Private-Repo SHA-256 OTA',
      str5Body:
        'Blocks popups and off-origin escapes in Rust (<code>navigation_policy.rs</code>), Android (<code>RedirectGuard</code>), and TV (<code>AdShield</code>); isolates Kids profiles behind salted PBKDF2 <code>GuardianPin</code>; and delivers in-app private-repo updates verified against <code>SHA256SUMS.txt</code> and binary magic headers before launch.',

      verifyTitle: 'Verified Across Every Build & Device',
      verifyLead:
        'Release <code>v2.4.4</code> shipped with green GitHub Actions pipelines, zero secret leaks across all 40 changed files, and live end-to-end verification on Chromium 1080p and physical Android 9 hardware.',
      verifyTableCaption: 'Automated verification suites for MoStream v2.4.4',
      colSuite: 'Suite / Surface',
      colRunner: 'Framework & Target',
      colResult: 'Passing',
      colCoverage: 'What It Guards',
      rowTv: 'Samsung Smart TV',
      rowTvDesc: 'Failover cascade, 2D D-pad focus, FilterEngine, and &lt; 2,500 KB Tizen unpacked <code>.wgt</code> budget',
      rowDesktop: 'Windows Desktop PC',
      rowDesktopDesc: 'Trailer PiP, Movie Collections, Rust origin allowlist, FIPS 180-4 SHA-256 updater, subtitle sync',
      rowMobile: 'Android Mobile',
      rowMobileDesc: '<code>WebViewCompatPolicy</code>, <code>StreamDiagnostics</code>, <code>CloudSyncPolicy</code>, <code>AppUpdatePolicy</code>, live Android 9 playback',
      rowWorker: 'Cloudflare Sync Worker',
      rowWorkerDesc: 'PBKDF2 auth, AES-256-GCM TV pairing, monotonic LWW merge, watermarks, SubSource & OTA proxy',
      rowSupply: 'Supply Chain & Secrets',
      rowSupplyPass: '0 Leaks',
      rowSupplyDesc: 'Zero API keys or live Worker URLs in git history; every release binary verified by SHA-256 digest',

      footerCopy: 'Designed & engineered by Mohamed Reda — Cross-Platform Portfolio Showcase.',
      footerGithub: 'GitHub Profile',
      footerPlatforms: 'Platforms',
      footerArch: 'Architecture',
      footerTop: 'Back to Top',
    },

    ar: {
      pageTitle: 'MoStream — معرض منظومة البث متعددة المنصات',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      navShowcase: 'العرض المرئي',
      navPlatforms: 'المنصات',
      navArchitecture: 'المعمارية',
      navEngineering: 'نقاط القوة',
      navVerification: 'الاختبارات',
      headerCta: 'استكشف المنظومة',
      heroTitle: 'منظومة بث واحدة. مبنية أصلياً لكل شاشة.',
      heroLead:
        'أربع بيئات تشغيل حقيقية من مستودع موحّد — JavaScript خالصة بدون أُطر لتلفزيونات Samsung Tizen، ولغة Rust مع Tauri v2 لويندوز، وKotlin مع Jetpack Compose لأندرويد، متزامنة لحظياً عبر Cloudflare Workers و D1.',
      heroPrimaryCta: 'استكشف المنصات الأربع',
      heroSecondaryCta: 'استعرض المعمارية',
      proofTestsLabel: 'الاختبارات الآلية',
      proofTestsSub: '+ 13 اختبار E2E',
      proofBinariesLabel: 'حجم التطبيقات',
      proofCatalogLabel: 'كتالوج أوفلاين',
      proofCatalogSub: 'عمل سينمائي',
      proofReleaseLabel: 'الإصدار الموحّد',
      inspectFull: 'تكبير العرض',
      heroBannerTitle: 'منظومة MoStream الموحّدة عبر ثلاث منصات (v2.4.4)',
      heroBannerCaption:
        'تلفزيون Samsung Smart TV بدقة 1080p، وتطبيق Windows Desktop مع مشغل التريلر العائم PiP، وتطبيق Android Compose الأصلي بكتالوج ومزامنة سحابية موحّدة.',
      capTv: 'تلفزيون Samsung Tizen v1.5.3',
      capPc: 'ويندوز Tauri v2 v1.3.3',
      capMob: 'أندرويد Compose v2.3.4',
      promoTitle: 'منظومة سينمائية واحدة متكاملة عبر أجهزتك',
      promoLead:
        'لوحات عرض ترويجية مخصصة تجمع التلفزيون والكمبيوتر والموبايل والمزامنة السحابية معاً — اضغط على أي لوحة لمعاينتها بالدقة الكاملة.',
      promoSyncTitle: 'استكمال فوري بين الأجهزة وربط التلفزيون بـ 6 أرقام',
      promoSyncCap: 'ابدأ المشاهدة على التلفزيون واستكمل من نفس الثانية على الموبايل أو الكمبيوتر عبر Cloudflare D1.',
      promoTvTitle: 'محرك سينمائي لتلفزيونات Samsung Tizen',
      promoTvCap: 'تطبيق Vanilla JS خفيف بدون أُطر مع قائمة 3×2 وتبديل 4 سيرفرات وحزمة .wgt بحجم 1.05 MB فقط.',
      promoPcTitle: 'تطبيق ويندوز بـ Rust ومشغل التريلر العائم PiP',
      promoPcCap: 'شاهد الإعلان في نافذة عائمة أثناء تصفح المكتبة مع حماية Rust للروابط وتحديثات SHA-256.',
      promoMobTitle: 'تطبيق أندرويد Compose أصلي · محصّن من أندرويد 9 إلى 16',
      promoMobCap: 'حجم 3.48 MB بضغط R8 مع كاش WebP وتجميع أجزاء الأفلام وخفض استهلاك الرام بنسبة 45%.',
      platformsTitle: 'تطبيقات مضبوطة لكل جهاز داخل منظومة واحدة',
      platformsLead:
        'كل شاشة تعمل بمحرك مصمّم خصيصاً لإمكاناتها بدلاً من غلاف واحد بطيء. بدّل بين المنصات بالأسفل لمعاينة لقطات حقيقية ومواصفات الأداء والحجم.',
      tabTv: 'تلفزيون Samsung TV',
      tabDesktop: 'ويندوز Desktop',
      tabMobile: 'موبايل Android',
      tabWorker: 'سيرفر المزامنة Edge',
      specVersion: 'الإصدار',
      specArtifact: 'الحزمة',
      specTests: 'الاختبارات',
      specDatabase: 'قاعدة البيانات',
      specCrypto: 'التشفير',

      tvTitle: 'تطبيق تلفزيونات Samsung Tizen الذكية',
      tvSummary:
        'مبني بـ Vanilla JS ES2020 بدون أُطر ثقيلة ليناسب التلفزيونات محدودة الرام (Tizen 2.3+). يقلع من شريحة كتالوج أصغر من 65 KB، مع تنقّل رباعي الاتجاهات بالريموت، وحزمة .wgt بحجم 1.05 MB فقط.',
      tvShotHudTitle: 'قائمة إعدادات الفيديو 3×2 الموحّدة',
      tvShotHudCap: 'قياس سرعة السيرفرات لحظياً (20ms · Fast)، أكثر من 50 سيرفر فرعي، تخطي بضغطة، وترجمة Wyzie العربية.',
      tvShotDetailsTitle: 'تجميع سلاسل الأفلام تلقائياً',
      tvShotDetailsCap: 'جمع أجزاء الأفلام من الأحدث للأقدم مع طاقم العمل والإعلانات وقائمتي.',
      tvShotHomeTitle: 'واجهة 10-Foot واختصارات الريموت',
      tvShotHomeCap: 'إقلاع فوري على مرحلتين مع أزرار ألوان الريموت وتبديل فوري للعربية.',
      tvShotSearchTitle: 'البحث المتقدم والفلاتر الاحترافية',
      tvShotSearchCap: 'فلترة بالسنوات الدقيقة، التقييم 10–5، التصنيفات المتعددة، 18 موضوعاً وفصل الأنمي.',
      tvShotSettingsTitle: 'التشغيل والربط بـ 6 أرقام والأمان',
      tvShotSettingsCap: 'اختيار أسرع سيرفر تلقائياً، تذكر السيرفر لكل فيلم، قفل PIN ودرع المحتوى.',
      tvCap1: 'تحميل الكتالوج على مرحلتين (<code>catalog-boot.js</code> &lt; 65 KB ثم دمج 7,451 عمل في الخلفية) ضمن حد حزمة Tizen البالغ 2,500 KB.',
      tvCap2: 'قفل تعديل ذكي بريموت التلفزيون (Enter-to-Edit) لضبط حجم الترجمة والسطوع والصوت ومقاس الشاشة بدون ضياع التركيز.',
      tvCap3: 'ربط التلفزيون بحساب المزامنة السحابية عبر كود من 6 أرقام مشفر بـ AES-256-GCM بدون كتابة كلمة المرور بالريموت.',
      tvCap4: 'تمييز الحلقات غير الصادرة بعد مع عدّاد الحلقات المتاحة، ومنع الانتقال التلقائي لحلقة لم تُعرض.',

      pcTitle: 'تطبيق ويندوز المكتبي (Rust + Tauri v2)',
      pcSummary:
        'تطبيق ويندوز أصلي مبني بـ Rust وTauri v2 وWebView2 مع ضغط LTO. يتميز بمشغل تريلر عائم Picture-in-Picture يسمح بمواصلة التصفح، وحماية أصلية للروابط في Rust، وكاش دائم للغلافات، وتحديث داخلي موثّق بـ SHA-256.',
      pcShotPipTitle: 'مشغل التريلر العائم (Trailer PiP)',
      pcShotPipCap: 'شاهد الإعلان في نافذة عائمة قابلة للسحب أثناء تصفح بقية الأفلام والمسلسلات.',
      pcShotHudTitle: 'قائمة 3×2 ودعم ملفات .SRT / .VTT',
      pcShotHudCap: 'سباق مزدوج لتسريع التشغيل، قياس سرعة السيرفرات، تخطي فوري، وتحميل ترجمة محلية.',
      pcShotDetailsTitle: 'الإعلانات الرسمية وتنظيم المواسم الكثيرة',
      pcShotDetailsCap: 'تبديل بين كل الإعلانات الرسمية مع عرض سلس لمسلسلات تفوق 10 مواسم.',
      pcShotSearchTitle: 'بحث فوري (Ctrl+K) وفهرس محلي فائق السرعة',
      pcShotSearchCap: 'فلترة محلية بأجزاء من الملي ثانية مدمجة مع نتائج TMDB المباشرة.',
      pcShotSettingsTitle: 'الكاش الدائم والمزامنة والتحديث الداخلي',
      pcShotSettingsCap: 'تثبيت دائم لغلافات أفضل 250 عمل وإصدارات 2026+ مع عداد مساحة وتحديث موثّق.',
      pcCap1: 'سياسة أمان في Rust (<code>navigation_policy.rs</code>) تمنع النوافذ المنبثقة وتراقب أخطاء الإطارات الفرعية لعرض تشخيص واضح.',
      pcCap2: 'تحقق داخلي خالص في Rust ببصمة FIPS 180-4 SHA-256 وترويسة الملف <code>MZ</code> قبل تشغيل مثبّت NSIS أو MSI.',
      pcCap3: 'ملء شاشة أصلي (<code>F11</code> / <code>F</code>)، بحث سريع <code>Ctrl+K</code>، أسهم تمرير بالماوس، ونسخة محمولة بحجم 4.58 MB.',
      pcCap4: 'كاش IndexedDB ثلاثي الأقسام يفصل الغلافات المثبتة دائماً عن الخلفيات الكبيرة <code>w780</code> مع زر تنظيف فوري.',

      mobTitle: 'تطبيق أندرويد الأصلي (Kotlin + Jetpack Compose + Media3)',
      mobSummary:
        'تطبيق أندرويد أصلي مكتوب بـ Kotlin وJetpack Compose بحجم 3.48 MB فقط بعد ضغط R8 الكامل، مع كاش صور WebP يوفر ~50% من المساحة، وإعدادات منظمة في 4 تبويبات، وتوافق تلقائي يحمي أجهزة أندرويد 9 وهواوي من الانهيار.',
      mobShotHomeTitle: 'الرئيسية وTop 10',
      mobShotHomeCap: 'بطاقة عرض سينمائية، شارات أجزاء السلاسل، ومزامنة يومية خفيفة.',
      mobShotDetailsTitle: 'أجزاء السلسلة والتفاصيل',
      mobShotDetailsCap: 'تجميع أجزاء الأفلام من الأحدث للأقدم مع اختيار السيرفر وطاقم التمثيل.',
      mobShotBrowseTitle: 'تصفح متقدم (+6,831 عمل)',
      mobShotBrowseCap: 'فلاتر احترافية بالنوع والسنة والتقييم والمواضيع والأنمي.',
      mobShotSearchTitle: 'بحث لحظي سريع',
      mobShotSearchCap: 'نتائج فورية أوفلاين وأونلاين بغلافات WebP بدون وميض أثناء السكرول السريع.',
      mobShotSettingsTitle: 'إعدادات 4 تبويبات ومزامنة',
      mobShotSettingsCap: 'عام، التشغيل، التخزين والتحديثات، الأمان، وتبديل فوري بين العربية والإنجليزية.',
      mobCap1: 'سياسة <code>WebViewCompatPolicy</code> تكشف أندرويد 9 ومحرك هواوي تلقائياً، تحقن polyfills خفيفة، وتستعيد WebView عند أي تعثر حتى مرتين.',
      mobCap2: 'تفريغ الذاكرة عبر <code>onTrimMemory</code> وحد 40 MB للصور على أندرويد ≤ 10 خفض استهلاك الرام بنسبة 45% (من 206 إلى 114 MB) على جهاز هواوي فعلي.',
      mobCap3: 'كاش WebP ثلاثي الأقسام (~50% توفير مساحة) مع كتالوج <code>.jgz</code> مضغوط وتحديث دلتا كل 24 ساعة بدون استنزاف للبطارية.',
      mobCap4: 'تحديث APK داخلي من الريبو الخاص مع تحقق SHA-256 و<code>FileProvider</code> وحماية ملف الأطفال بـ <code>GuardianPin</code> المشفر بـ PBKDF2.',

      wkTitle: 'سيرفر المزامنة والوسيط السحابي (Cloudflare Workers + D1)',
      wkSummary:
        'باك-إند serverless مجاني على شبكة Cloudflare يزامن "متابعة المشاهدة" بالثانية وخريطة حلقات المسلسلات وقائمتي والسيرفر المفضل بين الأجهزة الثلاثة — مع ربط التلفزيون بـ 6 أرقام، وفك ضغط ترجمة SubSource، وتحديثات الريبو الخاص.',
      wkRoutesTitle: 'نقاط الاتصال البرمجية (Edge API)',
      wkRoute1: 'تشفير PBKDF2-SHA256 (100 ألف دورة) وقائمة مسموح بها',
      wkRoute2: 'توكنات مخزنة كبصمة SHA-256 وإلغاء فوري لأي جهاز',
      wkRoute3: 'كود 6 أرقام لمدة 5 دقائق وتغليف AES-256-GCM لمرة واحدة',
      wkRoute4: 'مزامنة تفاضلية بتسلسل تصاعدي وحل تعارضات LWW',
      wkRoute5: 'بحث وتحميل ترجمة SubSource الاحتياطية وفك ZIP على السيرفر',
      wkRoute6: 'توصيل تحديثات GitHub الخاصة بدون أي مفاتيح داخل التطبيقات',
      wkGuaranteesTitle: 'ضمانات المزامنة والأمان',
      wkCap1: '<strong>حماية من الكتابة الخاطئة (&lt; 5 ثوانٍ):</strong> فتح فيديو بالخطأ على جهاز آخر لا يمسح تقدمك الحقيقي، والاستكمال يرجع 5 ثوانٍ للسياق وينتقل تلقائياً بعد 95%.',
      wkCap2: '<strong>علامات مسح السجل (Watermarks):</strong> مسح سجل المشاهدة يسجل طابعاً زمنياً يمنع أي جهاز أوفلاين من إعادة إحياء السجل القديم لاحقاً.',
      wkCap3: '<strong>دمج الحلقات الذكي:</strong> مشاهدة حلقة على التلفزيون وحلقة أخرى على الموبايل تُدمج معاً بدقة دون فقدان توقيت أي حلقة.',
      wkCap4: '<strong>صفر أسرار مكشوفة:</strong> كل مفاتيح GitHub والترجمة والتشفير محفوظة داخل Wrangler Secrets بعيداً عن الكود وملفات التطبيق.',

      archTitle: 'المعمارية الشاملة ومحاكاة تبديل السيرفرات',
      archLead:
        'تشترك التطبيقات الثلاثة في نواة كتالوج موحّدة، وتتزامن عبر Cloudflare Edge، وتعمل بشبكة تشغيل ذكية من 4 مزودين بترتيب الأسرع وتخطي أمامي للسيرفر البطيء.',
      topoTitle: 'ترابط المنصات والبيانات والمزامنة',
      topoClients: 'التطبيقات الأصلية',
      topoEdge: 'سحابة Cloudflare والنواة المشتركة',
      topoExternal: 'المصادر والوسائط والترجمة',
      topoWorkerDesc: 'مصادقة PBKDF2 · ربط TV بـ 6 أرقام · مزامنة دلتا · وسيط الترجمة والتحديثات',
      topoD1Desc: '10 جداول SQLite · تسلسل تصاعدي · علامات الحذف ومسح السجل',
      topoCoreDesc: '7,451 عمل · تجميع السلاسل · ContentShield · محرك الفلترة',
      topoTmdbDesc: 'تحديث دلتا يومي · الممثلين · مواعيد عرض الحلقات',
      topoMeshTitle: 'شبكة البث (4 سيرفرات)',
      topoMeshDesc: 'سيرفر 1 · سيرفر 2 · سيرفر 3 · سيرفر 4',

      simTitle: 'محاكي التبديل الذكي وتخطي السيرفر البطيء',
      simSub:
        'جرّب كيف يرتّب MoStream السيرفرات من الأسرع للأبطأ، ويجمد التايم لاين حتى يبدأ العرض الفعلي، ويتخطى السيرفر الفرعي البطيء للأمام بدون رجوع لبداية اللوب.',
      simSkipBtn: 'تخطي السيرفر البطيء (Skip)',
      simResetBtn: 'إعادة الفحص',
      simLegacyOff: 'وضع أندرويد 9: معطّل',
      simLegacyOn: 'وضع أندرويد 9: مفعّل',
      simTimelineFrozen: 'التايم لاين مجمد عند 00:00 حتى يبدأ الفيديو',
      simTimelinePlaying: 'الفيديو يعمل بثبات · التايم لاين مفعّل',
      simTimelineExhausted: 'تم فحص الـ 12 سيرفر · عرض تشخيص الأخطاء',
      simNoteModern: 'ترتيب الأسرع تلقائياً: سيرفر 1 ← سيرفر 2 ← سيرفر 3 ← سيرفر 4. اضغط Skip للانتقال للسيرفر الفرعي التالي بدون إعادة اللوب.',
      simNoteLegacy: 'تم رصد محرك WebView قديم (Chromium < 105): تقديم سيرفر 3 وسيرفر 4 المتوافقين أولاً وتحويل سيرفر 2 لمسار متوافق.',
      simNoteSkipped: 'تم تخطي السيرفر البطيء للأمام — جاري التشغيل على {provider} ({mirror}) بدون إعادة من البداية.',
      simNoteExhausted: 'تم المرور على جميع السيرفرات الفرعية مرة واحدة، ويعرض التطبيق الآن تشخيصاً واضحاً لسبب العطل (DNS / حظر / توقف السيرفر).',

      strengthsTitle: 'نقاط القوة الهندسية في MoStream',
      strengthsLead:
        'كل قرار هندسي في المشروع جاء لحل تحدٍّ واقعي على أجهزة حقيقية: تلفزيونات برام محدودة، هواتف أندرويد 9، وأجهزة ويندوز.',
      str1Title: 'محرك تشغيل ذكي بـ 4 سيرفرات وتشخيص 8 سيناريوهات للأخطاء',
      str1Tag: 'سيرفر 1 · سيرفر 2 · سيرفر 3 · سيرفر 4',
      str1Body:
        'يقيس سرعة الاستجابة للمزودين الأربعة، يمر بسلاسة على أكثر من 50 سيرفر فرعي مع تشغيل مزدوج متسابق على الديسكتوب والموبايل، يجمد التايم لاين حتى تأكيد العرض الفعلي، ويترجم أعطال الـ DNS والحظر وتوقف السيرفر إلى رسائل واضحة قابلة للحل.',
      str2Title: 'تحصين أندرويد 9 ومحرك Huawei EMUI WebView',
      str2Body:
        'يكشف تلقائياً محركات WebView القديمة (<code>com.huawei.webview</code> / Chromium &lt; 105)، يقدّم المزودين المتوافقين مع ES2020 أولاً، يحقن polyfills خفيفة، يستعيد WebView تلقائياً حتى مرتين عند <code>onRenderProcessGone</code>، وخفض رام الواجهة الرئيسية من 206 MB إلى 114 MB.',
      str3Title: 'كاش غلافات ثلاثي الأقسام بضغط WebP وتثبيت دائم',
      str3Body:
        'يمنع إعادة تحميل الغلافات مع الحفاظ على المساحة: يثبّت دائماً بوسترات أفضل 250 عمل وإصدارات 2026+ والتريندينج وقائمتي والمُشاهَد، ويعزل الخلفيات الكبيرة <code>w780</code> بحد مستقل، ويضغط صور أندرويد بـ WebP مع عداد مساحة فعلي وزر مسح.',
      str4Title: 'منظومة ترجمة Wyzie أولاً مع مزامنة لحظية للحوار',
      str4Body:
        'تعتمد على Wyzie وSubDL مع SubSource كخيار احتياطي عبر الـ Worker (بفك ضغط ZIP تلقائي)، وتدعم المزامنة الفورية مع الجملة المنطوقة، وتقديم/تأخير التوقيت بـ ±0.5s و±1.0s، وتحميل ملفات <code>.SRT/.VTT</code> بدعم كامل للعربية RTL.',
      str5Title: 'أمان متعدد الطبقات وتحديثات SHA-256 للريبو الخاص',
      str5Body:
        'حظر النوافذ المنبثقة والتحويلات الخبيثة في Rust (<code>navigation_policy.rs</code>) وأندرويد (<code>RedirectGuard</code>) والتلفزيون (<code>AdShield</code>)، وعزل كامل لملف الأطفال بقفل PBKDF2، وتحديث داخلي موثّق ببصمة <code>SHA256SUMS.txt</code> وترويسة الملف قبل التثبيت.',

      verifyTitle: 'موثّق بالاختبارات عبر كل منصة وجهاز',
      verifyLead:
        'صدر التحديث الموحّد <code>v2.4.4</code> بـ GitHub Actions خضراء بالكامل، وصفر تسريبات أسرار عبر 40 ملفاً، واختبارات E2E حقيقية على المتصفح بدقة 1080p وعلى هاتف أندرويد 9 فعلي.',
      verifyTableCaption: 'جداول الاختبارات الآلية لإصدار MoStream v2.4.4',
      colSuite: 'الحزمة / المنصة',
      colRunner: 'الأداة والنطاق',
      colResult: 'النتيجة',
      colCoverage: 'ما يتم التحقق منه',
      rowTv: 'تلفزيون Samsung Smart TV',
      rowTvDesc: 'تبديل السيرفرات، تنقّل الريموت 2D، محرك الفلاتر، والالتزام بحد حزمة Tizen أقل من 2,500 KB',
      rowDesktop: 'تطبيق ويندوز Desktop PC',
      rowDesktopDesc: 'مشغل Trailer PiP، تجميع سلاسل الأفلام، حماية Rust للروابط، تحديث SHA-256، ومزامنة الترجمة',
      rowMobile: 'تطبيق أندرويد Mobile',
      rowMobileDesc: '<code>WebViewCompatPolicy</code>، تشخيص الأخطاء، المزامنة السحابية، تحديث الـ APK، وتشغيل فعلي على أندرويد 9',
      rowWorker: 'سيرفر Cloudflare Sync Worker',
      rowWorkerDesc: 'مصادقة PBKDF2، ربط TV بـ AES-256-GCM، دمج المزامنة LWW، علامات مسح السجل، ووسيط الترجمة والتحديثات',
      rowSupply: 'أمان الحزم وفحص الأسرار',
      rowSupplyPass: '0 تسريبات',
      rowSupplyDesc: 'صفر مفاتيح API أو روابط سيرفر في سجل Git، والتحقق من كل ملفات الإصدار ببصمة SHA-256',

      footerCopy: 'تصميم وتطوير محمد رضا — معرض أعمال منظومة MoStream متعددة المنصات.',
      footerGithub: 'حساب GitHub',
      footerPlatforms: 'المنصات',
      footerArch: 'المعمارية',
      footerTop: 'العودة للأعلى',
    },
  };

  let currentLang = 'en';

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (dict[key].includes('<')) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-lang-opt]').forEach((span) => {
      span.classList.toggle('active', span.getAttribute('data-lang-opt') === currentLang);
    });

    try {
      localStorage.setItem('mostream_showcase_lang', currentLang);
    } catch (_) {}

    renderSimulator();
  }

  // Accessible Platform Tabs (selection follows focus + ArrowLeft/Right/Home/End + find-in-page beforematch)
  const tabs = Array.from(document.querySelectorAll('[role="tab"][data-platform]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function selectTab(targetTab, focusIt = false) {
    const targetId = targetTab.getAttribute('id');
    tabs.forEach((tab) => {
      const active = tab === targetTab;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const matches = panel.getAttribute('aria-labelledby') === targetId;
      if (matches) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', 'until-found');
      }
    });
    if (focusIt) {
      targetTab.focus();
      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      const isRtl = document.documentElement.dir === 'rtl';
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + tabs.length) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        selectTab(tabs[nextIdx], true);
      }
    });
  });

  panels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const ownerId = panel.getAttribute('aria-labelledby');
      const ownerTab = tabs.find((t) => t.id === ownerId);
      if (ownerTab) selectTab(ownerTab, false);
    });
  });

  // Native <dialog> Screenshot Lightbox with gallery navigation & Safari closedby fallback
  const lightbox = document.getElementById('lightbox-dialog');
  const lbImg = document.getElementById('lightbox-img');
  const lbTitle = document.getElementById('lightbox-title');
  const lbCaption = document.getElementById('lightbox-caption');
  const lbCounter = document.getElementById('lightbox-counter');
  const lbPrev = document.getElementById('lightbox-prev');
  const lbNext = document.getElementById('lightbox-next');

  let activeLightboxItems = [];
  let activeLightboxIndex = 0;

  function renderLightboxItem() {
    const item = activeLightboxItems[activeLightboxIndex];
    if (!item) return;
    const dict = TRANSLATIONS[currentLang];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbTitle.textContent = dict[item.titleKey] || item.alt;
    lbCaption.textContent = dict[item.captionKey] || '';
    lbCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxItems.length}`;
    const multi = activeLightboxItems.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
    lbCounter.hidden = !multi;
  }

  function openLightboxFromButton(btn) {
    const scope = btn.closest('.platform-panel, [data-gallery]');
    const triggers = scope
      ? Array.from(scope.querySelectorAll('[data-lightbox-src]'))
      : [btn];

    activeLightboxItems = triggers.map((el) => ({
      src: el.getAttribute('data-lightbox-src') || '',
      titleKey: el.getAttribute('data-lightbox-title-key') || '',
      captionKey: el.getAttribute('data-lightbox-caption-key') || '',
      alt: el.querySelector('img')?.alt || '',
    }));
    activeLightboxIndex = Math.max(0, triggers.indexOf(btn));
    renderLightboxItem();
    lightbox.showModal();
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => openLightboxFromButton(btn));
  });

  function stepLightbox(delta) {
    if (activeLightboxItems.length <= 1) return;
    activeLightboxIndex = (activeLightboxIndex + delta + activeLightboxItems.length) % activeLightboxItems.length;
    renderLightboxItem();
  }

  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));

  lightbox.addEventListener('keydown', (e) => {
    const isRtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepLightbox(isRtl ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepLightbox(isRtl ? 1 : -1);
    }
  });

  lightbox.addEventListener('close', () => {
    lightbox.returnValue = '';
  });

  // Progressive fallback for browsers without native dialog closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    lightbox.addEventListener('pointerdown', (e) => {
      pressedOutside = outside(e, lightbox);
    });
    lightbox.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, lightbox)) lightbox.close();
    });
  }

  // Interactive 4-Server Failover & Android 9 Legacy Mode Simulator (anonymized server labels)
  const MODERN_PROVIDERS = [
    { id: 'server-1', nameEn: 'Server 1', nameAr: 'سيرفر 1', latency: '14ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-2', nameEn: 'Server 2', nameAr: 'سيرفر 2', latency: '19ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-3', nameEn: 'Server 3', nameAr: 'سيرفر 3', latency: '22ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-4', nameEn: 'Server 4', nameAr: 'سيرفر 4', latency: '26ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
  ];

  const LEGACY_PROVIDERS = [
    { id: 'server-3', nameEn: 'Server 3', nameAr: 'سيرفر 3', latency: '22ms · ES2020', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-4', nameEn: 'Server 4', nameAr: 'سيرفر 4', latency: '26ms · ES2020', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-2', nameEn: 'Server 2', nameAr: 'سيرفر 2', latency: '28ms · Compat', mirrors: ['Compat-1', 'Node 2', 'Node 3'], legacyDemoted: false },
    { id: 'server-1', nameEn: 'Server 1', nameAr: 'سيرفر 1', latency: 'Fallback', mirrors: ['Node 1', 'Node 2', 'Node 3'], legacyDemoted: true },
  ];

  let simLegacyMode = false;
  let simStep = 0; // 0..11 across 4 providers * 3 mirrors, 12 = exhausted
  let simStatusKind = 'init'; // 'init' | 'skipped' | 'exhausted'

  const simListEl = document.getElementById('sim-providers');
  const simTimelineBadge = document.getElementById('sim-timeline-badge');
  const simStatusText = document.getElementById('sim-status-text');
  const simSkipBtn = document.getElementById('sim-skip-btn');
  const simLegacyBtn = document.getElementById('sim-legacy-btn');
  const simResetBtn = document.getElementById('sim-reset-btn');

  function renderSimulator() {
    const dict = TRANSLATIONS[currentLang];
    const providers = simLegacyMode ? LEGACY_PROVIDERS : MODERN_PROVIDERS;
    const totalSlots = providers.length * 3;
    const exhausted = simStep >= totalSlots;
    const activeProviderIdx = exhausted ? -1 : Math.floor(simStep / 3);
    const activeMirrorIdx = exhausted ? -1 : simStep % 3;

    simLegacyBtn.setAttribute('aria-pressed', String(simLegacyMode));
    simLegacyBtn.textContent = simLegacyMode ? dict.simLegacyOn : dict.simLegacyOff;

    simListEl.innerHTML = '';
    providers.forEach((prov, pIdx) => {
      const slot = document.createElement('div');
      slot.className = 'provider-slot';
      if (pIdx === activeProviderIdx) slot.classList.add('is-active');
      else if (exhausted || pIdx < activeProviderIdx) slot.classList.add('is-skipped');

      const top = document.createElement('div');
      top.className = 'provider-slot-top';
      const name = document.createElement('span');
      name.className = 'provider-name';
      name.textContent = currentLang === 'ar' ? prov.nameAr : prov.nameEn;
      const pill = document.createElement('span');
      pill.className = 'latency-pill' + (prov.legacyDemoted ? ' is-legacy-demoted' : '');
      pill.textContent = prov.latency;
      top.append(name, pill);

      const mirrorsWrap = document.createElement('div');
      mirrorsWrap.className = 'provider-subservers';
      prov.mirrors.forEach((mName, mIdx) => {
        const chip = document.createElement('span');
        chip.className = 'subserver-chip';
        const flatIdx = pIdx * 3 + mIdx;
        if (flatIdx === simStep) chip.classList.add('is-current');
        else if (flatIdx < simStep) chip.classList.add('is-done');
        chip.textContent = mName;
        mirrorsWrap.appendChild(chip);
      });

      slot.append(top, mirrorsWrap);
      simListEl.appendChild(slot);
    });

    if (exhausted) {
      simTimelineBadge.textContent = dict.simTimelineExhausted;
      simTimelineBadge.classList.remove('is-playing');
      simStatusText.textContent = dict.simNoteExhausted;
    } else if (simStatusKind === 'skipped') {
      const prov = providers[activeProviderIdx];
      const provLabel = currentLang === 'ar' ? prov.nameAr : prov.nameEn;
      const mirror = prov.mirrors[activeMirrorIdx];
      simTimelineBadge.textContent = dict.simTimelineFrozen;
      simTimelineBadge.classList.remove('is-playing');
      simStatusText.textContent = dict.simNoteSkipped
        .replace('{provider}', provLabel)
        .replace('{mirror}', mirror);
    } else {
      simTimelineBadge.textContent = dict.simTimelinePlaying;
      simTimelineBadge.classList.add('is-playing');
      simStatusText.textContent = simLegacyMode ? dict.simNoteLegacy : dict.simNoteModern;
    }
  }

  simSkipBtn.addEventListener('click', () => {
    const totalSlots = (simLegacyMode ? LEGACY_PROVIDERS : MODERN_PROVIDERS).length * 3;
    if (simStep < totalSlots) {
      simStep += 1;
      simStatusKind = simStep >= totalSlots ? 'exhausted' : 'skipped';
      renderSimulator();
    }
  });

  simLegacyBtn.addEventListener('click', () => {
    simLegacyMode = !simLegacyMode;
    simStep = 0;
    simStatusKind = 'init';
    renderSimulator();
  });

  simResetBtn.addEventListener('click', () => {
    simStep = 0;
    simStatusKind = 'init';
    renderSimulator();
  });

  // Language Toggle Initialization
  const langToggle = document.getElementById('lang-toggle');
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // Ensure clicking the header logo or "Back to Top" always scrolls to y = 0 (even on repeated clicks)
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('a[href="#top"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
      });
      if (window.location.hash) {
        try {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (_) {}
      }
    });
  });

  let savedLang = 'en';
  try {
    const stored = localStorage.getItem('mostream_showcase_lang');
    if (stored === 'ar' || stored === 'en') savedLang = stored;
  } catch (_) {}

  applyLanguage(savedLang);
})();
