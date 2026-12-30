(() => {
  'use strict';

  const TRANSLATIONS = {
    en: {
      pageTitle: 'MoStream — Watch Everywhere',
      skipToContent: 'Skip to main content',
      navDemo: 'Try Demo',
      navShowcase: 'Highlights',
      navFeatures: 'Why MoStream',
      navQuality: 'Quality',
      headerCta: 'Try Demo',
      heroTitle: 'Watch everywhere. Built for every screen.',
      heroLead:
        'One fast streaming app for Samsung TV, Windows, and Android. Start on any device and pick up right where you left off.',
      heroPrimaryCta: 'Scroll the Apps',
      heroSecondaryCta: 'Why MoStream',
      proofPlatformsLabel: 'Platforms',
      proofPlatformsSub: 'TV · PC · Phone',
      proofSizeLabel: 'App Size',
      proofCatalogLabel: 'Ready Offline',
      proofCatalogSub: 'titles',
      proofTestsLabel: 'Tests Passing',
      inspectFull: 'View full screen',
      heroBannerTitle: 'MoStream on TV, PC, and Phone',
      heroBannerCaption:
        'Samsung Smart TV, Windows Desktop with floating trailers, and Android Mobile — all synced in real time.',
      capTv: 'Samsung Smart TV',
      capPc: 'Windows Desktop',
      capMob: 'Android Mobile',

      demoTitle: 'Scroll through the real apps.',
      demoLead: 'Pick a device, then swipe or scroll inside the frame to explore MoStream’s real screens.',
      demoScrollHint: 'Scroll or swipe →',
      tabTv: 'Smart TV',
      tabDesktop: 'Windows PC',
      tabMobile: 'Android',

      tvTitle: 'Samsung Smart TV',
      tvSummary: 'Fast on Samsung TVs, built for your remote, with instant 1080p browsing.',
      pcTitle: 'Windows Desktop',
      pcSummary: 'Lightweight Windows app with a floating trailer player and instant Ctrl+K search.',
      mobTitle: 'Android Mobile',
      mobSummary: 'Ultra-light Android app under 3.5 MB with smooth scrolling and offline covers.',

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

      strengthsTitle: 'Built to just work.',
      strengthsLead: 'Every detail is tuned for speed, clarity, and effortless watching.',
      str1Title: 'Instant Server Switching',
      str1Tag: 'Server 1 · Server 2 · Server 3 · Server 4',
      str1Body:
        'Picks the fastest server automatically, lets you skip slow ones with one click, and pauses the video timer until playback actually starts.',
      str2Title: 'Start on TV. Resume on Phone.',
      str2Tag: 'Instant Sync · 6-Digit TV Link',
      str2Body:
        'Continue Watching, My List, and episode progress stay synced privately across TV, Windows, and Android — link your TV in seconds with a 6-digit code.',
      str3Title: 'Movie Collections & Floating Trailers',
      str3Tag: 'All Parts Together · Desktop PiP',
      str3Body:
        'Multi-part movies are grouped newest-first just like TV seasons, and Windows Desktop lets you keep watching trailers in a floating mini-window while browsing.',
      str4Title: 'Smooth on Older Phones',
      str4Tag: 'Android 9 – 16 · 45% Less RAM',
      str4Body:
        'Adapts automatically to older Android 9 devices, caches posters offline for instant scrolling, and recovers quietly if a player ever stumbles.',
      str5Title: 'Arabic Subtitles & Family Safety',
      str5Tag: 'Arabic & EN · Popup Shield · Kids PIN',
      str5Body:
        'Loads Arabic and English subtitles automatically with one-tap sync, blocks ads and popups across every screen, and locks Kids mode behind a PIN.',

      simTitle: 'Try the Server Switcher',
      simSub:
        'Click Skip to jump forward to the next server without restarting—while the timer stays paused until video plays.',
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

      verifyTitle: 'Tested on every platform.',
      verifyLead: 'Every release is verified automatically across TV, Windows, Android, and Cloud Sync.',
      testsWord: 'tests',
      rowTv: 'Samsung Smart TV',
      rowTvDesc: 'Remote navigation, server switching, filters, and instant startup.',
      rowDesktop: 'Windows Desktop',
      rowDesktopDesc: 'Floating trailer player, movie collections, popup blocking, and auto updates.',
      rowMobile: 'Android Mobile',
      rowMobileDesc: 'Smooth scrolling, offline covers, cloud sync, and live Android 9 playback.',
      rowWorker: 'Cloud Sync',
      rowWorkerDesc: 'Private sign-in, 6-digit TV pairing, progress sync, and secure updates.',

      footerCopy: 'Built by Mohamed Reda — MoStream Showcase.',
      footerGithub: 'GitHub',
      footerWhatsapp: 'WhatsApp',
      footerEmail: 'Email',
      footerTop: 'Back to Top',
    },

    ar: {
      pageTitle: 'MoStream — شاهد على كل شاشاتك',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
      navDemo: 'جرّب التطبيق',
      navShowcase: 'العرض',
      navFeatures: 'ليه MoStream',
      navQuality: 'الجودة',
      headerCta: 'جرّب التطبيق',
      heroTitle: 'شاهد في كل مكان. مصمم لكل شاشة.',
      heroLead:
        'تطبيق واحد سريع لتلفزيون سامسونج وويندوز وأندرويد. ابدأ المشاهدة على أي جهاز وكمل من نفس الثانية على جهازك التاني.',
      heroPrimaryCta: 'تصفح التطبيقات',
      heroSecondaryCta: 'ليه MoStream',
      proofPlatformsLabel: 'المنصات',
      proofPlatformsSub: 'تلفزيون · كمبيوتر · موبايل',
      proofSizeLabel: 'حجم التطبيق',
      proofCatalogLabel: 'متاح أوفلاين',
      proofCatalogSub: 'فيلم ومسلسل',
      proofTestsLabel: 'اختبار ناجح',
      inspectFull: 'عرض بالحجم الكامل',
      heroBannerTitle: 'MoStream على التلفزيون والكمبيوتر والموبايل',
      heroBannerCaption:
        'تلفزيون سامسونج الذكي، وويندوز مع مشغل التريلر العائم، وموبايل أندرويد — كلهم متزامنين لحظياً.',
      capTv: 'تلفزيون سامسونج',
      capPc: 'ويندوز Desktop',
      capMob: 'موبايل أندرويد',

      demoTitle: 'اسكرول وشوف التطبيقات بنفسك.',
      demoLead: 'اختار الجهاز واسحب أو اسكرول جوا الشاشة عشان تتصفح واجهات MoStream الحقيقية.',
      demoScrollHint: '← اسحب أو اسكرول',
      tabTv: 'التلفزيون',
      tabDesktop: 'ويندوز',
      tabMobile: 'أندرويد',

      tvTitle: 'تلفزيون سامسونج الذكي',
      tvSummary: 'سريع على تلفزيونات سامسونج ومصمم خصيصاً للريموت بدقة 1080p.',
      pcTitle: 'تطبيق ويندوز',
      pcSummary: 'تطبيق خفيف فيه مشغل تريلر عائم وبحث لحظي بـ Ctrl+K.',
      mobTitle: 'تطبيق أندرويد',
      mobSummary: 'حجم أقل من 3.5 MB مع سكرول سلس وغلافات محفوظة أوفلاين.',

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

      strengthsTitle: 'مصمم عشان يشتغل بسلاسة.',
      strengthsLead: 'كل تفصيلة معمول حسابها عشان تستمتع بالمشاهدة بدون أي تعقيد.',
      str1Title: 'تبديل فوري للسيرفرات',
      str1Tag: 'سيرفر 1 · سيرفر 2 · سيرفر 3 · سيرفر 4',
      str1Body:
        'يختار الأسرع تلقائياً، ويتخطى السيرفر البطيء بضغطة واحدة، ويوقف عدّاد الوقت حتى يبدأ الفيديو فعلياً.',
      str2Title: 'ابدأ على التلفزيون. كمل على الموبايل.',
      str2Tag: 'مزامنة فورية · ربط بـ 6 أرقام',
      str2Body:
        'متابعة المشاهدة وقائمتك وتقدم الحلقات متزامنين تلقائياً بين أجهزتك — واربط التلفزيون بكود من 6 أرقام في ثوانٍ.',
      str3Title: 'سلاسل الأفلام ومشغل التريلر العائم',
      str3Tag: 'كل الأجزاء معاً · نافذة عائمة للكمبيوتر',
      str3Body:
        'أجزاء الفيلم بتتجمع مع بعض من الأحدث للأقدم زي المسلسل، وعلى ويندوز تقدر تشوف الإعلان في نافذة عائمة وأنت بتتصفح.',
      str4Title: 'سلس على الأجهزة القديمة',
      str4Tag: 'أندرويد 9 – 16 · رام أقل 45%',
      str4Body:
        'يتكيّف تلقائياً مع أجهزة أندرويد 9، يحفظ البوسترات أوفلاين لسرعة التصفح، ويعالج أي توقف للمشغّل بهدوء.',
      str5Title: 'ترجمة عربية وأمان للعائلة',
      str5Tag: 'عربي وإنجليزي · حظر الإعلانات · قفل للأطفال',
      str5Body:
        'يجلب الترجمة تلقائياً مع ضبط فوري للتوقيت بضغطة، ويمنع النوافذ المنبثقة، ويحمي بروفايل الأطفال برقم سري.',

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

      verifyTitle: 'مُختبر على كل منصة.',
      verifyLead: 'كل إصدار يمر باختبارات آلية كاملة على التلفزيون وويندوز وأندرويد والمزامنة.',
      testsWord: 'اختبار',
      rowTv: 'تلفزيون سامسونج',
      rowTvDesc: 'التنقل بالريموت، تبديل السيرفرات، الفلاتر، وإقلاع فوري.',
      rowDesktop: 'تطبيق ويندوز',
      rowDesktopDesc: 'مشغل التريلر العائم، سلاسل الأفلام، منع النوافذ المنبثقة، والتحديث التلقائي.',
      rowMobile: 'تطبيق أندرويد',
      rowMobileDesc: 'سكرول سلس، غلافات أوفلاين، مزامنة سحابية، وتشغيل فعلي على أندرويد 9.',
      rowWorker: 'المزامنة السحابية',
      rowWorkerDesc: 'دخول خاص، ربط التلفزيون بـ 6 أرقام، حفظ التقدم، وتحديثات آمنة.',

      footerCopy: 'تطوير محمد رضا — معرض أعمال MoStream.',
      footerGithub: 'GitHub',
      footerWhatsapp: 'واتساب',
      footerEmail: 'البريد الإلكتروني',
      footerTop: 'العودة للأعلى',
    },
  };

  // Interactive Scrollable Device Demo Data (pure app UI — zero Video Settings / Settings screens!)
  const DEMO_DEVICES = {
    tv: {
      titleKey: 'tvTitle',
      descKey: 'tvSummary',
      chromeEn: 'MoStream · Samsung Smart TV (1080p)',
      chromeAr: 'MoStream · تلفزيون سامسونج (1080p)',
      slides: [
        {
          src: 'assets/img/tv/home.png',
          pillEn: 'Home',
          pillAr: 'الرئيسية',
          titleEn: 'Living-Room Home',
          titleAr: 'الواجهة الرئيسية',
          subEn: 'Hero spotlight, trending shelves, and remote color-button shortcuts.',
          subAr: 'عرض سينمائي مباشر مع قوائم التريندينج واختصارات ألوان الريموت.',
        },
        {
          src: 'assets/img/tv/details.png',
          pillEn: 'Collections',
          pillAr: 'السلاسل',
          titleEn: 'Movie Series Grouped Together',
          titleAr: 'سلاسل الأفلام مجمّعة',
          subEn: 'All parts of a movie franchise sorted newest-first with cast and trailers.',
          subAr: 'كل أجزاء الفيلم مع بعض من الأحدث للأقدم مع طاقم العمل والإعلانات.',
        },
        {
          src: 'assets/img/tv/search.png',
          pillEn: 'Search',
          pillAr: 'البحث',
          titleEn: 'Fast Multi-Filter Search',
          titleAr: 'بحث وفلاتر سريعة',
          subEn: 'Filter by year, rating, genre, country, or anime in seconds.',
          subAr: 'فلتر بالسنة والتقييم والنوع والبلد والأنمي في ثوانٍ.',
        },
      ],
    },
    desktop: {
      titleKey: 'pcTitle',
      descKey: 'pcSummary',
      chromeEn: 'MoStream · Windows Desktop',
      chromeAr: 'MoStream · تطبيق ويندوز',
      slides: [
        {
          src: 'assets/img/desktop/trailer-pip.png',
          pillEn: 'Trailer PiP',
          pillAr: 'تريلر عائم',
          titleEn: 'Floating Trailer Mini-Player',
          titleAr: 'مشغل التريلر العائم',
          subEn: 'Watch trailers in a draggable corner window while browsing the catalog.',
          subAr: 'شاهد الإعلان في نافذة عائمة وأنت بتتصفح بقية الأفلام والمسلسلات.',
        },
        {
          src: 'assets/img/desktop/home.png',
          pillEn: 'Home',
          pillAr: 'الرئيسية',
          titleEn: 'Clean Desktop Home',
          titleAr: 'واجهة ويندوز السريعة',
          subEn: 'Instant startup with cached covers, fullscreen mode, and keyboard navigation.',
          subAr: 'فتح فوري بغلافات محفوظة ووضع ملء الشاشة واختصارات الكيبورد.',
        },
        {
          src: 'assets/img/desktop/details.png',
          pillEn: 'Seasons',
          pillAr: 'المواسم',
          titleEn: 'Trailers, Cast & Seasons',
          titleAr: 'إعلانات ومواسم منظمة',
          subEn: 'Switch smoothly between official trailers and multi-season episode lists.',
          subAr: 'تنقل بسهولة بين كل الإعلانات الرسمية وحلقات المواسم.',
        },
        {
          src: 'assets/img/desktop/search.png',
          pillEn: 'Search',
          pillAr: 'البحث',
          titleEn: 'Instant Search (Ctrl+K)',
          titleAr: 'بحث فوري (Ctrl+K)',
          subEn: 'Search thousands of movies and shows with zero delay.',
          subAr: 'ابحث في آلاف الأفلام والمسلسلات فوراً بدون أي تأخير.',
        },
      ],
    },
    mobile: {
      titleKey: 'mobTitle',
      descKey: 'mobSummary',
      chromeEn: 'MoStream · Android Mobile',
      chromeAr: 'MoStream · تطبيق أندرويد',
      slides: [
        {
          src: 'assets/img/mobile/home.png',
          pillEn: 'Home',
          pillAr: 'الرئيسية',
          titleEn: 'Home & Top 10',
          titleAr: 'الرئيسية وTop 10',
          subEn: 'Trending picks, franchise part badges, and Continue Watching.',
          subAr: 'أهم الأعمال اليومية، شارات الأجزاء، ومتابعة المشاهدة.',
        },
        {
          src: 'assets/img/mobile/details.png',
          pillEn: 'Collections',
          pillAr: 'السلاسل',
          titleEn: 'Full Movie Collections',
          titleAr: 'أجزاء السلسلة معاً',
          subEn: 'Every part of the series grouped newest-first with cast and trailers.',
          subAr: 'كل أجزاء الفيلم مرتبة من الأحدث للأقدم مع طاقم العمل.',
        },
        {
          src: 'assets/img/mobile/browse.png',
          pillEn: 'Browse',
          pillAr: 'التصفح',
          titleEn: 'Smart Browse (6,800+ Titles)',
          titleAr: 'تصفح سريع (+6,800 عمل)',
          subEn: 'Explore movies, series, and anime with instant filter pills.',
          subAr: 'استكشف الأفلام والمسلسلات والأنمي بفلاتر فورية.',
        },
        {
          src: 'assets/img/mobile/search.png',
          pillEn: 'Search',
          pillAr: 'البحث',
          titleEn: 'Instant Search',
          titleAr: 'بحث فوري',
          subEn: 'Fast results with offline cached covers and smooth scrolling.',
          subAr: 'نتائج سريعة بغلافات محفوظة أوفلاين وسكرول سلس.',
        },
      ],
    },
  };

  let currentLang = 'en';
  let currentDevice = 'tv';
  let currentSlideIdx = 0;

  const deviceTabs = Array.from(document.querySelectorAll('[role="tab"][data-device]'));
  const deviceStage = document.getElementById('device-stage');
  const deviceTitleEl = document.getElementById('demo-device-title');
  const deviceDescEl = document.getElementById('demo-device-desc');
  const deviceChromeTitle = document.getElementById('device-chrome-title');
  const demoScroller = document.getElementById('demo-scroller');
  const demoPillsEl = document.getElementById('demo-screen-pills');
  const demoSlideTitle = document.getElementById('demo-slide-title');
  const demoSlideSub = document.getElementById('demo-slide-sub');
  const demoPrevBtn = document.getElementById('demo-prev-btn');
  const demoNextBtn = document.getElementById('demo-next-btn');
  const demoZoomBtn = document.getElementById('demo-zoom-btn');

  function updateDemoSlideMeta(idx) {
    const dev = DEMO_DEVICES[currentDevice];
    const safeIdx = Math.max(0, Math.min(idx, dev.slides.length - 1));
    currentSlideIdx = safeIdx;
    const slide = dev.slides[safeIdx];
    const isAr = currentLang === 'ar';
    demoSlideTitle.textContent = isAr ? slide.titleAr : slide.titleEn;
    demoSlideSub.textContent = isAr ? slide.subAr : slide.subEn;

    demoPillsEl.querySelectorAll('.demo-pill').forEach((btn, i) => {
      btn.setAttribute('aria-pressed', String(i === safeIdx));
    });
  }

  function scrollToDemoSlide(idx, smooth = true) {
    const dev = DEMO_DEVICES[currentDevice];
    const safeIdx = Math.max(0, Math.min(idx, dev.slides.length - 1));
    const slideEl = demoScroller.children[safeIdx];
    if (slideEl) {
      slideEl.scrollIntoView({
        behavior: smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto',
        inline: 'start',
        block: 'nearest',
      });
    }
    updateDemoSlideMeta(safeIdx);
  }

  function renderDemoDevice(deviceKey, resetSlide = true) {
    currentDevice = DEMO_DEVICES[deviceKey] ? deviceKey : 'tv';
    const dev = DEMO_DEVICES[currentDevice];
    const dict = TRANSLATIONS[currentLang];
    const isAr = currentLang === 'ar';

    deviceStage.setAttribute('data-device', currentDevice);
    deviceTitleEl.textContent = dict[dev.titleKey];
    deviceDescEl.textContent = dict[dev.descKey];
    deviceChromeTitle.textContent = isAr ? dev.chromeAr : dev.chromeEn;

    deviceTabs.forEach((tab) => {
      const active = tab.getAttribute('data-device') === currentDevice;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    // Build screen jump pills
    demoPillsEl.innerHTML = '';
    dev.slides.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'demo-pill';
      btn.textContent = isAr ? s.pillAr : s.pillEn;
      btn.setAttribute('aria-pressed', String(i === (resetSlide ? 0 : currentSlideIdx)));
      btn.addEventListener('click', () => scrollToDemoSlide(i, true));
      demoPillsEl.appendChild(btn);
    });

    // Build scrollable slides
    demoScroller.innerHTML = '';
    dev.slides.forEach((s, i) => {
      const slideDiv = document.createElement('div');
      slideDiv.className = 'demo-slide';
      const img = document.createElement('img');
      img.src = s.src;
      img.alt = isAr ? s.titleAr : s.titleEn;
      img.loading = i === 0 ? 'eager' : 'lazy';
      slideDiv.appendChild(img);
      demoScroller.appendChild(slideDiv);
    });

    const targetIdx = resetSlide ? 0 : Math.min(currentSlideIdx, dev.slides.length - 1);
    demoScroller.scrollLeft = 0;
    updateDemoSlideMeta(targetIdx);
    if (!resetSlide && targetIdx > 0) {
      scrollToDemoSlide(targetIdx, false);
    }
  }

  // Sync active pill while user scrolls/swipes inside the device frame
  let scrollRaf = 0;
  demoScroller.addEventListener('scroll', () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      const w = demoScroller.clientWidth || 1;
      const rawIdx = Math.round(Math.abs(demoScroller.scrollLeft) / w);
      if (rawIdx !== currentSlideIdx) updateDemoSlideMeta(rawIdx);
    });
  }, { passive: true });

  // Pointer drag-to-scroll on desktop mouse for effortless interaction
  let isDragging = false;
  let dragStartX = 0;
  let dragStartScroll = 0;
  demoScroller.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') return;
    isDragging = true;
    dragStartX = e.clientX;
    dragStartScroll = demoScroller.scrollLeft;
  });
  window.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    demoScroller.scrollLeft = dragStartScroll - (e.clientX - dragStartX);
  });
  window.addEventListener('pointerup', () => {
    isDragging = false;
  });

  demoPrevBtn.addEventListener('click', () => {
    const dev = DEMO_DEVICES[currentDevice];
    scrollToDemoSlide((currentSlideIdx - 1 + dev.slides.length) % dev.slides.length, true);
  });
  demoNextBtn.addEventListener('click', () => {
    const dev = DEMO_DEVICES[currentDevice];
    scrollToDemoSlide((currentSlideIdx + 1) % dev.slides.length, true);
  });

  deviceTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => renderDemoDevice(tab.getAttribute('data-device'), true));
    tab.addEventListener('keydown', (e) => {
      const isRtl = document.documentElement.dir === 'rtl';
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + (isRtl ? -1 : 1) + deviceTabs.length) % deviceTabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx + (isRtl ? 1 : -1) + deviceTabs.length) % deviceTabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = deviceTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const target = deviceTabs[nextIdx];
        renderDemoDevice(target.getAttribute('data-device'), true);
        target.focus();
      }
    });
  });

  // Native <dialog> Lightbox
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
    lbTitle.textContent = item.titleDirect || dict[item.titleKey] || item.alt;
    lbCaption.textContent = item.captionDirect || dict[item.captionKey] || '';
    lbCounter.textContent = `${activeLightboxIndex + 1} / ${activeLightboxItems.length}`;
    const multi = activeLightboxItems.length > 1;
    lbPrev.hidden = !multi;
    lbNext.hidden = !multi;
    lbCounter.hidden = !multi;
  }

  demoZoomBtn.addEventListener('click', () => {
    const dev = DEMO_DEVICES[currentDevice];
    const isAr = currentLang === 'ar';
    activeLightboxItems = dev.slides.map((s) => ({
      src: s.src,
      alt: isAr ? s.titleAr : s.titleEn,
      titleDirect: isAr ? s.titleAr : s.titleEn,
      captionDirect: isAr ? s.subAr : s.subEn,
    }));
    activeLightboxIndex = currentSlideIdx;
    renderLightboxItem();
    lightbox.showModal();
  });

  document.querySelectorAll('[data-lightbox-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const scope = btn.closest('[data-gallery]');
      const triggers = scope ? Array.from(scope.querySelectorAll('[data-lightbox-src]')) : [btn];
      activeLightboxItems = triggers.map((el) => ({
        src: el.getAttribute('data-lightbox-src') || '',
        titleKey: el.getAttribute('data-lightbox-title-key') || '',
        captionKey: el.getAttribute('data-lightbox-caption-key') || '',
        alt: el.querySelector('img')?.alt || '',
      }));
      activeLightboxIndex = Math.max(0, triggers.indexOf(btn));
      renderLightboxItem();
      lightbox.showModal();
    });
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

  // Interactive 4-Server Skip Simulator (anonymized Server 1-4)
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
  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = TRANSLATIONS[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-lang-opt]').forEach((span) => {
      span.classList.toggle('active', span.getAttribute('data-lang-opt') === currentLang);
    });

    try {
      localStorage.setItem('mostream_showcase_lang', currentLang);
    } catch (_) {}

    renderDemoDevice(currentDevice, false);
    renderSimulator();
  }

  document.getElementById('lang-toggle').addEventListener('click', () => {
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
