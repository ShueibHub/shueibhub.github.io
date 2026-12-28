(function () {
  'use strict';

  const common = {
  "ar": {
    "uiforgeRole": "معرض واجهات للمطورين على أندرويد",
    "uiforgeShort": "تصفّح واجهات Compose وXML وHTML وغيرها، حمّل ملفاتها، وانشر تصاميمك.",
    "uiforgeKind": "واجهات",
    "navHome": "الرئيسية",
    "navProjects": "المشاريع",
    "navAbout": "حول",
    "mainNav": "التنقل الرئيسي",
    "brandAria": "ShueibHub",
    "downloadButton": "تنزيل APK",
    "repoLink": "عرض المستودع",
    "privacyLink": "سياسة الخصوصية",
    "screenshotsTitle": "صور من التطبيق",
    "screenshotAlt": "لقطة شاشة {n} من تطبيق {app}",
    "close": "إغلاق",
    "previous": "السابق",
    "next": "التالي",
    "copyright": "© 2026 ShueibHub",
    "viewAll": "عرض الكل",
    "homeProjects": "مشاريعي",
    "viewPage": "صفحة التطبيق",
    "otherProjects": "مشاريع أخرى",
    "featuresTitle": "المميزات",
    "keywordsTitle": "كلمات مفتاحية",
    "faqTitle": "الأسئلة الشائعة",
    "crumbsLabel": "مسار التنقل",
    "factVersion": "الإصدار",
    "factPlatform": "المنصة",
    "factPrice": "السعر",
    "factFree": "مجاني",
    "factAndroid": "أندرويد 8.0+",
    "factFeature": "الميزة",
    "aboutLabel": "حول",
    "keyforgeKind": "توقيع APK",
    "keyforgeRole": "أداة توقيع APK وإدارة Keystore للأندرويد",
    "keyforgeShort": "أنشئ ملفات Keystore ووقّع تطبيقات APK بنظم V1 وV2 وV3 وافحص الشهادات من جوالك مباشرة، دون إنترنت.",
    "keyforgeIconAlt": "أيقونة تطبيق KeyForge لنظام Android",
    "progforgeKind": "لوحة مفاتيح",
    "progforgeRole": "لوحة مفاتيح للمبرمجين والمطورين على أندرويد",
    "progforgeShort": "كيبورد برمجة بمفاتيح Tab وEsc وCtrl والأسهم والرموز، وتخطيطات جاهزة لـ Kotlin وXML وTermux، وتحكم كامل بالحجم مع ForgeFlex.",
    "progforgeIconAlt": "أيقونة تطبيق ProgForge لنظام Android",
    "win11forgeKind": "سطح مكتب",
    "win11forgeRole": "محاكي سطح مكتب ويندوز 11 للأندرويد",
    "win11forgeShort": "حوّل شاشة جوالك إلى سطح مكتب بستايل ويندوز 11 بنوافذ قابلة للسحب وشريط مهام وقائمة ابدأ ومستكشف ملفات وتطبيقات مدمجة.",
    "win11forgeIconAlt": "أيقونة تطبيق Win11Forge لنظام Android"
  },
  "en": {
    "uiforgeRole": "UI gallery for Android developers",
    "uiforgeShort": "Browse Compose, XML, HTML and more, download the files, and publish your designs.",
    "uiforgeKind": "UI gallery",
    "navHome": "Home",
    "navProjects": "Projects",
    "navAbout": "About",
    "mainNav": "Main navigation",
    "brandAria": "ShueibHub",
    "downloadButton": "Download APK",
    "repoLink": "View repository",
    "privacyLink": "Privacy policy",
    "screenshotsTitle": "App screenshots",
    "screenshotAlt": "{app} app screenshot {n}",
    "close": "Close",
    "previous": "Previous",
    "next": "Next",
    "copyright": "© 2026 ShueibHub",
    "viewAll": "View all",
    "homeProjects": "My projects",
    "viewPage": "App page",
    "otherProjects": "Other projects",
    "featuresTitle": "Features",
    "keywordsTitle": "Keywords",
    "faqTitle": "Frequently asked questions",
    "crumbsLabel": "Breadcrumb",
    "factVersion": "Version",
    "factPlatform": "Platform",
    "factPrice": "Price",
    "factFree": "Free",
    "factAndroid": "Android 8.0+",
    "factFeature": "Highlight",
    "aboutLabel": "About",
    "keyforgeKind": "APK signing",
    "keyforgeRole": "APK signing and Keystore management tool for Android",
    "keyforgeShort": "Create keystores, sign APKs with V1, V2 and V3, and inspect certificates right from your phone, fully offline.",
    "keyforgeIconAlt": "KeyForge Android app icon",
    "progforgeKind": "Code keyboard",
    "progforgeRole": "Keyboard for programmers and developers on Android",
    "progforgeShort": "A coding keyboard with Tab, Esc, Ctrl, arrows and symbols, ready layouts for Kotlin, XML and Termux, and full size control with ForgeFlex.",
    "progforgeIconAlt": "ProgForge Android app icon",
    "win11forgeKind": "Desktop UI",
    "win11forgeRole": "Windows 11 style desktop simulator for Android",
    "win11forgeShort": "Turn your phone screen into a Windows 11 style desktop with draggable windows, a taskbar, a Start menu, a file explorer and built-in apps.",
    "win11forgeIconAlt": "Win11Forge Android app icon"
  }
};
  const page = window.PAGE_I18N || { ar: {}, en: {} };
  const translations = {
    ar: Object.assign({}, common.ar, page.ar),
    en: Object.assign({}, common.en, page.en)
  };

  const languageButton = document.getElementById('language-toggle');
  let language = 'ar';

  function readLanguage() {
    try {
      return localStorage.getItem('language');
    } catch (error) {
      return null;
    }
  }

  function saveLanguage(value) {
    try {
      localStorage.setItem('language', value);
    } catch (error) {
      return;
    }
  }

  function setLanguage(next) {
    language = next;

    const isArabic = language === 'ar';
    const dictionary = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';

    [
      ['data-i18n', function (element, value) { element.textContent = value; }],
      ['data-i18n-aria', function (element, value) { element.setAttribute('aria-label', value); }],
      ['data-i18n-alt', function (element, value) { element.alt = value; }]
    ].forEach(function (entry) {
      document.querySelectorAll('[' + entry[0] + ']').forEach(function (element) {
        const key = element.getAttribute(entry[0]);

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
          entry[1](element, dictionary[key]);
        }
      });
    });

    const appName = document.querySelector('.app-name');

    if (appName) {
      document.querySelectorAll('.screenshot img').forEach(function (image, index) {
        image.alt = dictionary.screenshotAlt.replace('{app}', appName.textContent).replace('{n}', index + 1);
      });
    }

    if (dictionary.pageTitle) {
      document.title = dictionary.pageTitle;
    }

    if (languageButton) {
      languageButton.textContent = isArabic ? 'English' : 'العربية';
      languageButton.setAttribute('aria-label', isArabic ? 'Switch to English' : 'التبديل إلى العربية');
    }
  }

  const lightbox = document.getElementById('lightbox');

  if (lightbox) {
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCount = document.getElementById('lightbox-count');
    const stage = document.getElementById('lightbox-stage');
    const shots = Array.from(document.querySelectorAll('.screenshot'));
    let index = 0;
    let touchStart = null;

    function showShot(next) {
      index = (next + shots.length) % shots.length;

      const image = shots[index].querySelector('img');

      lightboxImage.src = shots[index].href;
      lightboxImage.alt = image.alt;
      lightboxCount.textContent = (index + 1) + ' / ' + shots.length;
    }

    shots.forEach(function (shot, position) {
      shot.addEventListener('click', function (event) {
        if (typeof lightbox.showModal !== 'function' || event.ctrlKey || event.metaKey) {
          return;
        }

        event.preventDefault();
        showShot(position);
        lightbox.showModal();
      });
    });

    document.getElementById('lightbox-close').addEventListener('click', function () { lightbox.close(); });
    document.getElementById('lightbox-prev').addEventListener('click', function () { showShot(index - 1); });
    document.getElementById('lightbox-next').addEventListener('click', function () { showShot(index + 1); });

    lightbox.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
        return;
      }

      const forwardKey = language === 'ar' ? 'ArrowLeft' : 'ArrowRight';

      showShot(index + (event.key === forwardKey ? 1 : -1));
    });

    stage.addEventListener('touchstart', function (event) {
      touchStart = event.touches.length === 1 ? event.touches[0].clientX : null;
    }, { passive: true });

    stage.addEventListener('touchend', function (event) {
      if (touchStart === null) {
        return;
      }

      const distance = event.changedTouches[0].clientX - touchStart;

      touchStart = null;

      if (Math.abs(distance) < 50) {
        return;
      }

      const forward = language === 'ar' ? distance > 0 : distance < 0;

      showShot(index + (forward ? 1 : -1));
    }, { passive: true });
  }

  if (languageButton) {
    languageButton.addEventListener('click', function () {
      setLanguage(language === 'ar' ? 'en' : 'ar');
      saveLanguage(language);
    });
  }

  const downloadsStat = document.getElementById('downloads-stat');

  if (downloadsStat) {
    const downloadsValue = document.getElementById('downloads-value');
    const downloadsUrl = 'https://raw.githubusercontent.com/ShueibHub/ShueibHub-Forge/main/downloads.json';
    const downloadsKey = 'downloadsCache';
    const dayMs = 24 * 60 * 60 * 1000;
    const retryMs = 60 * 60 * 1000;
    const numberFormat = new Intl.NumberFormat('en-US');
    let downloadsTimer = null;

    function readDownloadsCache() {
      try {
        const cached = JSON.parse(localStorage.getItem(downloadsKey));

        if (cached && Number.isFinite(cached.value) && Number.isFinite(cached.time)) {
          return cached;
        }
      } catch (error) {
        return null;
      }

      return null;
    }

    function saveDownloadsCache(value) {
      try {
        localStorage.setItem(downloadsKey, JSON.stringify({ value: value, time: Date.now() }));
      } catch (error) {
        return;
      }
    }

    function showDownloads(value) {
      downloadsValue.textContent = numberFormat.format(value);
      downloadsStat.hidden = false;
    }

    async function fetchDownloads() {
      try {
        const response = await fetch(downloadsUrl, { cache: 'no-store' });

        if (!response.ok) {
          return;
        }

        const data = await response.json();
        const value = Number(data.downloads);

        if (Number.isFinite(value) && value >= 0) {
          showDownloads(value);
          saveDownloadsCache(value);
        }
      } catch (error) {
        return;
      }
    }

    async function syncDownloads() {
      clearTimeout(downloadsTimer);

      const cached = readDownloadsCache();

      if (cached) {
        showDownloads(cached.value);
      }

      if (!cached || Date.now() - cached.time >= dayMs) {
        await fetchDownloads();
      }

      const latest = readDownloadsCache();
      const age = latest ? Date.now() - latest.time : dayMs;

      downloadsTimer = setTimeout(syncDownloads, age < dayMs ? dayMs - age : retryMs);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        syncDownloads();
      }
    });

    syncDownloads();
  }

  if (readLanguage() === 'en') {
    setLanguage('en');
  }
})();
