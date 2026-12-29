(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      pageTitle: 'MoStream — Watch Everywhere',
      skipToContent: 'Skip to main content',
      navShowcase: 'Highlights',
      navPlatforms: 'Apps',
      navArchitecture: 'How It Works',
      navEngineering: 'Features',
      navVerification: 'Quality',
      headerCta: 'Explore Apps',
      heroTitle: 'Watch everywhere. Built for every screen.',
      heroLead:
        'One fast streaming app for Samsung TV, Windows, and Android. Start on any device and pick up right where you left off.',
      heroPrimaryCta: 'Explore the Apps',
      heroSecondaryCta: 'See How It Works',
      proofTestsLabel: 'Platforms',
      proofTestsSub: 'TV · PC · Phone',
      proofBinariesLabel: 'App Size',
      proofCatalogLabel: 'Ready Offline',
      proofCatalogSub: 'titles',
      proofReleaseLabel: 'Tests Passing',
      inspectFull: 'View full screen',
      heroBannerTitle: 'MoStream on TV, PC, and Phone',
      heroBannerCaption:
        'Samsung Smart TV, Windows Desktop with floating trailers, and Android Mobile — all synced in real time.',
      capTv: 'Samsung Smart TV',
      capPc: 'Windows Desktop',
      capMob: 'Android Mobile',

      promoTitle: 'One experience. Every screen.',
      promoLead: 'Made to feel fast and familiar on your TV, laptop, and phone.',
      promoSyncTitle: 'Start on TV. Resume anywhere.',
      promoSyncCap: 'Your watchlist and progress stay synced across every device.',
      promoTvTitle: 'Made for the big screen.',
      promoTvCap: 'Fast on Samsung TVs, built for your remote, with instant subtitles.',
      promoPcTitle: 'Watch trailers while you browse.',
      promoPcCap: 'A floating mini-player lets you keep exploring without stopping.',
      promoMobTitle: 'Cinema in your pocket.',
      promoMobCap: 'Lightweight and smooth on every phone — even Android 9.',

      platformsTitle: 'Choose your screen.',
      platformsLead: 'Every app is built natively for its device — fast, light, and clutter-free.',
      tabTv: 'Smart TV',
      tabDesktop: 'Windows PC',
      tabMobile: 'Android',
      tabWorker: 'Cloud Sync',
      specVersion: 'Version',
      specArtifact: 'Size',
      specTests: 'Tests',
      specDatabase: 'Sync',
      specCrypto: 'Security',

      tvTitle: 'Samsung Smart TV',
      tvSummary:
        'Built specifically for Samsung TVs and remotes. Opens instantly, stays ultra-light on memory, and brings smooth 1080p browsing to the living room.',
      tvShotHudTitle: 'All-in-One Player Menu',
      tvShotHudCap: 'Pick servers, sync Arabic subtitles, and fit the screen without leaving the video.',
      tvShotDetailsTitle: 'Movie Series Grouped Together',
      tvShotDetailsCap: 'Multi-part movies appear together, newest first — just like TV seasons.',
      tvShotHomeTitle: 'Clean Living-Room Home',
      tvShotHomeCap: 'Instant start with color-button shortcuts and one-click Arabic mode.',
      tvShotSearchTitle: 'Find Anything Fast',
      tvShotSearchCap: 'Filter by year, rating, genre, country, or anime in seconds.',
      tvCap1: 'Opens in a blink on any Samsung TV — only 1.05 MB total.',
      tvCap2: 'Smooth remote navigation with quick color-key shortcuts.',
      tvCap3: 'Link your TV with a 6-digit code — no typing passwords on a remote.',
      tvCap4: 'Clear badges for upcoming episodes so you always know what is out.',

      pcTitle: 'Windows Desktop',
      pcSummary:
        'A lightweight native Windows app with a floating trailer player, instant Ctrl+K search, and built-in automatic updates.',
      pcShotPipTitle: 'Floating Trailer Player',
      pcShotPipCap: 'Keep watching trailers in the corner while you explore more movies.',
      pcShotHudTitle: 'Smart Servers & Subtitles',
      pcShotHudCap: 'Auto-picks the fastest server, skips slow ones, and loads custom subtitles.',
      pcShotDetailsTitle: 'Trailers, Cast & Seasons',
      pcShotDetailsCap: 'Browse every trailer and switch cleanly between seasons.',
      pcShotSearchTitle: 'Instant Search (Ctrl+K)',
      pcShotSearchCap: 'Search thousands of movies and shows with zero delay.',
      pcCap1: 'Watch trailers in a floating mini-window while browsing.',
      pcCap2: 'Blocks popups and unwanted redirects automatically.',
      pcCap3: 'Full keyboard shortcuts (F11 fullscreen, Ctrl+K search) and fast poster caching.',
      pcCap4: 'Updates right inside the app with automatic safety checks.',

      mobTitle: 'Android Mobile',
      mobSummary:
        'Fast, native Android app under 3.5 MB. Designed for smooth scrolling, offline posters, Arabic & English support, and rock-solid stability even on older phones.',
      mobShotHomeTitle: 'Home & Top 10',
      mobShotHomeCap: 'Trending picks, franchise badges, and Continue Watching.',
      mobShotDetailsTitle: 'Full Movie Collections',
      mobShotDetailsCap: 'All movie parts together, newest first, with cast and trailers.',
      mobShotBrowseTitle: 'Smart Browse',
      mobShotBrowseCap: 'Explore 6,800+ titles by genre, year, rating, and anime.',
      mobShotSearchTitle: 'Instant Search',
      mobShotSearchCap: 'Fast results with crisp covers and zero scroll flicker.',
      mobCap1: 'Runs smoothly even on older Android 9 phones with 45% less memory.',
      mobCap2: 'Saves covers offline so pages load instantly without wasting data.',
      mobCap3: 'Full Arabic (RTL) and English (LTR) experience everywhere.',
      mobCap4: 'One-tap in-app updates plus PIN-protected Kids profile.',

      wkTitle: 'Cloud Sync',
      wkSummary:
        'Keeps your Continue Watching, My List, and preferences in sync across TV, PC, and Phone — privately and at zero monthly cost.',
      wkRoutesTitle: 'What Stays Synced',
      wkRoute1: 'Private account sign-in protected with strong encryption',
      wkRoute2: 'View signed-in devices and remove any device anytime',
      wkRoute3: 'Link your Samsung TV in seconds with a 6-digit code',
      wkRoute4: 'Exact watch time, episode progress, and My List everywhere',
      wkRoute5: 'Backup Arabic & English subtitles delivered fast',
      wkRoute6: 'Direct in-app updates across Mobile, PC, and TV',
      wkGuaranteesTitle: 'Smart Sync Rules',
      wkCap1: '<strong>Never loses your place:</strong> Resumes 5 seconds earlier for context and moves to the next episode automatically.',
      wkCap2: '<strong>Clean history everywhere:</strong> Clearing watch history removes it across all your devices.',
      wkCap3: '<strong>Per-episode memory:</strong> Watch one episode on TV and the next on your phone seamlessly.',
      wkCap4: '<strong>Private by design:</strong> Built strictly for your personal account with zero third-party tracking.',

      archTitle: 'Fast servers. Zero waiting.',
      archLead:
        'MoStream picks the fastest server automatically—and lets you skip a slow one with a single click.',
      topoTitle: 'How Everything Connects',
      topoClients: 'Your Devices',
      topoEdge: 'MoStream Cloud',
      topoExternal: 'Movies & Playback',
      topoWorkerDesc: 'Syncs watch progress, My List, TV pairing & app updates',
      topoD1Desc: 'Fast edge storage keeping every device up to date',
      topoCoreDesc: '7,451 titles, movie collections & Kids safety rules',
      topoTmdbDesc: 'Daily new releases, cast & episode dates',
      topoSubTitle: 'Subtitles',
      topoSubDesc: 'Instant Arabic & English with live sync',
      topoMeshTitle: '4 Smart Servers',
      topoMeshDesc: 'Server 1 · Server 2 · Server 3 · Server 4',

      simTitle: 'Try the Server Switcher',
      simSub:
        'Click Skip to see how MoStream moves forward to the next server without restarting—while keeping the video timer frozen until playback starts.',
      simSkipBtn: 'Skip Slow Server',
      simResetBtn: 'Reset',
      simLegacyOff: 'Android 9 Mode: Off',
      simLegacyOn: 'Android 9 Mode: On',
      simTimelineFrozen: 'Timer paused at 00:00 while loading',
      simTimelinePlaying: 'Playing smoothly',
      simTimelineExhausted: 'All servers checked · Clear help message shown',
      simNoteModern: 'Starts on the fastest server (Server 1 → 4). Press Skip anytime to try the next one.',
      simNoteLegacy: 'Older Android detected: puts compatible Server 3 & Server 4 first automatically.',
      simNoteSkipped: 'Skipped forward to {provider} ({mirror}) — never loops back.',
      simNoteExhausted: 'Checked every server once and shows a clear reason if your network is blocking the stream.',

      strengthsTitle: 'Built to just work.',
      strengthsLead: 'Every detail is tuned for speed, clarity, and effortless watching.',
      str1Title: 'Instant Server Switching',
      str1Tag: 'Server 1 · Server 2 · Server 3 · Server 4',
      str1Body:
        'Tests speed automatically, skips slow servers forward with one click, pauses the timer until video actually plays, and explains any issue in plain language.',
      str2Title: 'Smooth on Older Phones',
      str2Body:
        'Automatically adapts to older Android 9 devices, uses 45% less RAM, and recovers quietly if the video player ever stumbles.',
      str3Title: 'Offline Poster Cache',
      str3Body:
        'Keeps posters saved on your device so browsing feels instant without redownloading covers or filling up your storage.',
      str4Title: 'Effortless Arabic & English Subtitles',
      str4Body:
        'Loads Arabic and English subtitles automatically with one-tap timing sync, adjustable text size, and custom subtitle files.',
      str5Title: 'Safe for the Whole Family',
      str5Body:
        'Blocks ads and popups, protects Kids mode with a PIN, and verifies every app update before installing.',

      verifyTitle: 'Tested on every platform.',
      verifyLead: 'Every release is verified automatically across TV, Windows, Android, and Cloud Sync.',
      verifyTableCaption: 'MoStream quality verification summary',
      colSuite: 'Platform',
      colRunner: 'Built With',
      colResult: 'Verified',
      colCoverage: 'Key Checks',
      rowTv: 'Samsung Smart TV',
      rowTvDesc: 'Remote navigation, server switching, filters, and ultra-light 1.05 MB TV package',
      rowDesktop: 'Windows Desktop',
      rowDesktopDesc: 'Floating trailer player, movie collections, popup blocking, and verified updates',
      rowMobile: 'Android Mobile',
      rowMobileDesc: 'Smooth scrolling, offline covers, cloud sync, and live Android 9 playback',
      rowWorker: 'Cloud Sync',
      rowWorkerDesc: 'Private sign-in, 6-digit TV pairing, progress sync, and update delivery',
      rowSupply: 'Privacy & Security',
      rowSupplyPass: '100% Clean',
      rowSupplyDesc: 'Zero exposed keys, strict popup blocking, and verified release files',

      footerCopy: 'Built by Mohamed Reda — MoStream Showcase.',
      footerGithub: 'GitHub',
      footerPlatforms: 'Apps',
      footerArch: 'How It Works',
      footerTop: 'Back to Top',
    },

    ar: {
      pageTitle: 'MoStream — شاهد على كل شاشاتك',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      navShowcase: 'العرض',
      navPlatforms: 'التطبيقات',
      navArchitecture: 'كيف يعمل',
      navEngineering: 'المميزات',
      navVerification: 'الجودة',
      headerCta: 'استكشف التطبيقات',
      heroTitle: 'شاهد في كل مكان. مصمم لكل شاشة.',
      heroLead:
        'تطبيق واحد سريع لتلفزيون سامسونج وويندوز وأندرويد. ابدأ المشاهدة على أي جهاز وكمل من نفس الثانية على جهازك التاني.',
      heroPrimaryCta: 'استكشف التطبيقات',
      heroSecondaryCta: 'شاهد كيف يعمل',
      proofTestsLabel: 'المنصات',
      proofTestsSub: 'تلفزيون · كمبيوتر · موبايل',
      proofBinariesLabel: 'حجم التطبيق',
      proofCatalogLabel: 'متاح أوفلاين',
      proofCatalogSub: 'فيلم ومسلسل',
      proofReleaseLabel: 'اختبار ناجح',
      inspectFull: 'عرض بالحجم الكامل',
      heroBannerTitle: 'MoStream على التلفزيون والكمبيوتر والموبايل',
      heroBannerCaption:
        'تلفزيون سامسونج الذكي، وويندوز مع مشغل التريلر العائم، وموبايل أندرويد — كلهم متزامنين لحظياً.',
      capTv: 'تلفزيون سامسونج',
      capPc: 'ويندوز Desktop',
      capMob: 'موبايل أندرويد',

      promoTitle: 'تجربة واحدة. على كل شاشة.',
      promoLead: 'مصمم ليكون سريعاً وبسيطاً على التلفزيون واللابتوب والموبايل.',
      promoSyncTitle: 'ابدأ على التلفزيون. كمل في أي مكان.',
      promoSyncCap: 'قائمتك وتوقيت مشاهدتك متزامنين تلقائياً بين كل أجهزتك.',
      promoTvTitle: 'مصمم للشاشة الكبيرة.',
      promoTvCap: 'سريع على تلفزيونات سامسونج، سهل بالريموت، وبترجمة عربية فورية.',
      promoPcTitle: 'شاهد الإعلان وأنت تتصفح.',
      promoPcCap: 'نافذة مصغّرة عائمة تخليك تشوف التريلر وتكمّل اكتشاف أفلام جديدة.',
      promoMobTitle: 'السينما في جيبك.',
      promoMobCap: 'خفيف وسلس على كل الموبايلات — حتى أجهزة أندرويد 9.',

      platformsTitle: 'اختر شاشتك.',
      platformsLead: 'كل تطبيق مبني مخصوص لجهازه — سريع، خفيف، وبدون أي تعقيد.',
      tabTv: 'التلفزيون',
      tabDesktop: 'ويندوز',
      tabMobile: 'أندرويد',
      tabWorker: 'المزامنة السحابية',
      specVersion: 'الإصدار',
      specArtifact: 'الحجم',
      specTests: 'الاختبارات',
      specDatabase: 'المزامنة',
      specCrypto: 'الأمان',

      tvTitle: 'تلفزيون سامسونج الذكي',
      tvSummary:
        'مصمم خصيصاً لتلفزيونات سامسونج والريموت. يفتح فوراً، خفيف جداً على الجهاز، ويعرض المكتبة بسلاسة بدقة 1080p.',
      tvShotHudTitle: 'قائمة تشغيل شاملة',
      tvShotHudCap: 'بدّل السيرفرات واضبط الترجمة العربية ومقاس الشاشة من مكان واحد.',
      tvShotDetailsTitle: 'سلاسل الأفلام مجمّعة',
      tvShotDetailsCap: 'كل أجزاء الفيلم مع بعض من الأحدث للأقدم زي حلقات المسلسل.',
      tvShotHomeTitle: 'واجهة مريحة للريموت',
      tvShotHomeCap: 'إقلاع فوري مع اختصارات ألوان الريموت وواجهة عربية كاملة.',
      tvShotSearchTitle: 'اوصل لأي فيلم في ثوانٍ',
      tvShotSearchCap: 'فلتر بالسنة والتقييم والنوع والبلد والأنمي بسهولة.',
      tvCap1: 'يفتح في لحظة على تلفزيونات سامسونج بحجم 1.05 MB فقط.',
      tvCap2: 'تنقّل سلس بريموت التلفزيون مع اختصارات سريعة للأقسام.',
      tvCap3: 'اربط التلفزيون بكود من 6 أرقام — من غير ما تكتب باسورد بالريموت.',
      tvCap4: 'علامات واضحة للحلقات الجديدة والقادمة عشان تعرف إيه نزل.',

      pcTitle: 'تطبيق ويندوز',
      pcSummary:
        'تطبيق ويندوز خفيف وسريع، فيه مشغل تريلر عائم، وبحث فوري بـ Ctrl+K، وتحديثات تلقائية من داخل التطبيق.',
      pcShotPipTitle: 'مشغل التريلر العائم',
      pcShotPipCap: 'شغّل الإعلان في الزاوية وكمل تصفح بقية الأفلام والمسلسلات.',
      pcShotHudTitle: 'سيرفرات ذكية وترجمة',
      pcShotHudCap: 'يختار أسرع سيرفر تلقائياً ويتخطى البطيء ويدعم ملفات الترجمة.',
      pcShotDetailsTitle: 'إعلانات ومواسم منظمة',
      pcShotDetailsCap: 'شاهد كل الإعلانات وتنقل بسهولة بين كل المواسم.',
      pcShotSearchTitle: 'بحث لحظي (Ctrl+K)',
      pcShotSearchCap: 'ابحث في آلاف الأفلام والمسلسلات فوراً بدون أي تأخير.',
      pcCap1: 'شاهد التريلر في نافذة عائمة وأنت بتتصفح المكتبة.',
      pcCap2: 'يمنع الإعلانات المنبثقة والتحويلات المزعجة تلقائياً.',
      pcCap3: 'اختصارات كيبورد كاملة (F11 للشاشة الكاملة وCtrl+K للبحث).',
      pcCap4: 'تحديثات مباشرة من داخل التطبيق مع فحص أمان تلقائي.',

      mobTitle: 'تطبيق أندرويد',
      mobSummary:
        'تطبيق أندرويد أصلي بحجم أقل من 3.5 MB. تصفح سلس، غلافات محفوظة أوفلاين، دعم كامل للعربية، وثبات ممتاز حتى على الأجهزة القديمة.',
      mobShotHomeTitle: 'الرئيسية وTop 10',
      mobShotHomeCap: 'أهم الأعمال اليومية، شارات الأجزاء، ومتابعة المشاهدة.',
      mobShotDetailsTitle: 'أجزاء السلسلة معاً',
      mobShotDetailsCap: 'كل أجزاء الفيلم مرتبة من الأحدث للأقدم مع طاقم العمل.',
      mobShotBrowseTitle: 'تصفح سريع',
      mobShotBrowseCap: 'استكشف أكثر من 6,800 عمل بالنوع والسنة والتقييم والأنمي.',
      mobShotSearchTitle: 'بحث فوري',
      mobShotSearchCap: 'نتائج سريعة بغلافات واضحة وسكرول سلس.',
      mobCap1: 'يشتغل بسلاسة حتى على أندرويد 9 مع استهلاك رام أقل بـ 45%.',
      mobCap2: 'يحفظ الغلافات أوفلاين عشان يفتح بسرعة ويوفر الإنترنت.',
      mobCap3: 'دعم كامل للغة العربية والإنجليزية بضغطة واحدة.',
      mobCap4: 'تحديث فوري من داخل التطبيق وبروفايل أطفال محمي برقم سري.',

      wkTitle: 'المزامنة السحابية',
      wkSummary:
        'تحفظ "متابعة المشاهدة" وقائمتك وإعداداتك متزامنة بين التلفزيون والكمبيوتر والموبايل — بخصوصية تامة وبدون تكلفة.',
      wkRoutesTitle: 'إيه اللي بيتزامن؟',
      wkRoute1: 'تسجيل دخول خاص ومشفر لحسابك فقط',
      wkRoute2: 'تحكم كامل في الأجهزة المتصلة وإلغاء أي جهاز بضغطة',
      wkRoute3: 'ربط التلفزيون بكود من 6 أرقام في ثوانٍ',
      wkRoute4: 'توقيت المشاهدة بالثانية وحلقات المسلسلات وقائمتك في كل مكان',
      wkRoute5: 'ترجمة عربية وإنجليزية احتياطية سريعة',
      wkRoute6: 'تحديثات مباشرة لكل الأجهزة من داخل التطبيق',
      wkGuaranteesTitle: 'مزامنة ذكية',
      wkCap1: '<strong>مش هتضيع مكانك أبداً:</strong> يرجع 5 ثوانٍ لتذكيرك بالمشهد وينقل للحلقة التالية تلقائياً.',
      wkCap2: '<strong>سجل نظيف في كل الأجهزة:</strong> مسح السجل يمسحه تلقائياً من كل أجهزتك.',
      wkCap3: '<strong>حفظ لكل حلقة:</strong> شاهد حلقة على التلفزيون واللي بعدها على الموبايل بسلاسة.',
      wkCap4: '<strong>خصوصية كاملة:</strong> حسابك الشخصي فقط بدون أي تتبع خارجي.',

      archTitle: 'سيرفرات سريعة. بدون انتظار.',
      archLead:
        'يختار MoStream أسرع سيرفر تلقائياً — وتقدر تتخطى أي سيرفر بطيء بضغطة واحدة.',
      topoTitle: 'كيف يتصل كل شيء معاً',
      topoClients: 'أجهزتك',
      topoEdge: 'سحابة MoStream',
      topoExternal: 'المحتوى والتشغيل',
      topoWorkerDesc: 'مزامنة المشاهدة وقائمتك وربط التلفزيون والتحديثات',
      topoD1Desc: 'تخزين سحابي سريع يحدّث كل أجهزتك لحظياً',
      topoCoreDesc: '7,451 عمل، سلاسل الأفلام، وحماية الأطفال',
      topoTmdbDesc: 'أحدث الإصدارات اليومية والممثلين ومواعيد الحلقات',
      topoSubTitle: 'الترجمة',
      topoSubDesc: 'عربي وإنجليزي تلقائياً مع ضبط التوقيت',
      topoMeshTitle: '4 سيرفرات ذكية',
      topoMeshDesc: 'سيرفر 1 · سيرفر 2 · سيرفر 3 · سيرفر 4',

      simTitle: 'جرّب تبديل السيرفرات',
      simSub:
        'اضغط Skip وشوف إزاي التطبيق ينتقل للسيرفر اللي بعده فوراً بدون ما يعيد من الأول — مع إيقاف عدّاد الوقت لحد ما الفيديو يشتغل.',
      simSkipBtn: 'تخطي السيرفر (Skip)',
      simResetBtn: 'إعادة',
      simLegacyOff: 'وضع أندرويد 9: معطّل',
      simLegacyOn: 'وضع أندرويد 9: مفعّل',
      simTimelineFrozen: 'العدّاد متوقف عند 00:00 أثناء التحميل',
      simTimelinePlaying: 'الفيديو يعمل بسلاسة',
      simTimelineExhausted: 'تم فحص كل السيرفرات · رسالة مساعدة واضحة',
      simNoteModern: 'يبدأ بأسرع سيرفر تلقائياً (سيرفر 1 ← 4). اضغط Skip في أي وقت للانتقال للتالي.',
      simNoteLegacy: 'تم رصد أندرويد قديم: تقديم سيرفر 3 وسيرفر 4 المتوافقين أولاً تلقائياً.',
      simNoteSkipped: 'تم التخطي للأمام إلى {provider} ({mirror}) — بدون رجوع للبداية.',
      simNoteExhausted: 'تمت تجربة كل السيرفرات مرة واحدة مع عرض سبب واضح لو في مشكلة في الشبكة.',

      strengthsTitle: 'مصمم عشان يشتغل بسلاسة.',
      strengthsLead: 'كل تفصيلة معمول حسابها عشان تستمتع بالمشاهدة بدون أي تعقيد.',
      str1Title: 'تبديل فوري للسيرفرات',
      str1Tag: 'سيرفر 1 · سيرفر 2 · سيرفر 3 · سيرفر 4',
      str1Body:
        'يختار الأسرع تلقائياً، ويتخطى السيرفر البطيء بضغطة واحدة، ويوقف عدّاد الوقت حتى يبدأ الفيديو فعلياً.',
      str2Title: 'سلس على الأجهزة القديمة',
      str2Body:
        'يتكيّف تلقائياً مع أجهزة أندرويد 9، يستهلك رام أقل بنسبة 45%، ويعالج أي توقف للمشغّل بهدوء.',
      str3Title: 'غلافات سريعة أوفلاين',
      str3Body:
        'يحفظ البوسترات بذكاء على جهازك عشان التصفح يكون فوري من غير استهلاك نت أو مساحة كبيرة.',
      str4Title: 'ترجمة عربية وإنجليزية مضبوطة',
      str4Body:
        'يجلب الترجمة تلقائياً مع ضبط فوري للتوقيت بضغطة، وتغيير حجم الخط، ودعم ملفاتك الخاصة.',
      str5Title: 'آمن لكل العائلة',
      str5Body:
        'يمنع الإعلانات المنبثقة، ويحمي بروفايل الأطفال برقم سري، ويتأكد من أمان كل تحديث قبل تثبيته.',

      verifyTitle: 'مُختبر على كل منصة.',
      verifyLead: 'كل إصدار يمر باختبارات آلية كاملة على التلفزيون وويندوز وأندرويد والمزامنة.',
      verifyTableCaption: 'ملخص اختبارات الجودة لمنظومة MoStream',
      colSuite: 'المنصة',
      colRunner: 'التقنية',
      colResult: 'النتيجة',
      colCoverage: 'أبرز الفحوصات',
      rowTv: 'تلفزيون سامسونج',
      rowTvDesc: 'التنقل بالريموت، تبديل السيرفرات، الفلاتر، وحجم 1.05 MB فقط',
      rowDesktop: 'تطبيق ويندوز',
      rowDesktopDesc: 'مشغل التريلر العائم، سلاسل الأفلام، منع النوافذ المنبثقة، والتحديث الآمن',
      rowMobile: 'تطبيق أندرويد',
      rowMobileDesc: 'سكرول سلس، غلافات أوفلاين، مزامنة سحابية، وتشغيل فعلي على أندرويد 9',
      rowWorker: 'المزامنة السحابية',
      rowWorkerDesc: 'دخول خاص، ربط التلفزيون بـ 6 أرقام، حفظ التقدم، وتوصيل التحديثات',
      rowSupply: 'الخصوصية والأمان',
      rowSupplyPass: '100% آمن',
      rowSupplyDesc: 'صفر مفاتيح مكشوفة، حظر كامل للنوافذ المزعجة، وتحديثات موثّقة',

      footerCopy: 'تطوير محمد رضا — معرض أعمال MoStream.',
      footerGithub: 'GitHub',
      footerPlatforms: 'التطبيقات',
      footerArch: 'كيف يعمل',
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

  // Interactive 4-Server Failover Simulator (anonymized server labels)
  const MODERN_PROVIDERS = [
    { id: 'server-1', nameEn: 'Server 1', nameAr: 'سيرفر 1', latency: '14ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-2', nameEn: 'Server 2', nameAr: 'سيرفر 2', latency: '19ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-3', nameEn: 'Server 3', nameAr: 'سيرفر 3', latency: '22ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-4', nameEn: 'Server 4', nameAr: 'سيرفر 4', latency: '26ms', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
  ];

  const LEGACY_PROVIDERS = [
    { id: 'server-3', nameEn: 'Server 3', nameAr: 'سيرفر 3', latency: '22ms · Ready', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-4', nameEn: 'Server 4', nameAr: 'سيرفر 4', latency: '26ms · Ready', mirrors: ['Auto', 'Node 1', 'Node 2'], legacyDemoted: false },
    { id: 'server-2', nameEn: 'Server 2', nameAr: 'سيرفر 2', latency: '28ms · Compat', mirrors: ['Auto', 'Node 2', 'Node 3'], legacyDemoted: false },
    { id: 'server-1', nameEn: 'Server 1', nameAr: 'سيرفر 1', latency: 'Backup', mirrors: ['Node 1', 'Node 2', 'Node 3'], legacyDemoted: true },
  ];

  let simLegacyMode = false;
  let simStep = 0;
  let simStatusKind = 'init';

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

  // Language Toggle
  const langToggle = document.getElementById('lang-toggle');
  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // Smooth scroll to top on logo & Back to Top click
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
