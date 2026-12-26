(() => {
  'use strict';

  const supported = ['no', 'en', 'sv', 'da', 'de', 'pl', 'nl', 'fi'];
  const manualLanguageKey = 'cc-language';
  const botPattern =
    /bot|crawl|spider|slurp|bingpreview|googlebot|duckduckbot|yandex|baidu|facebookexternalhit|twitterbot|linkedinbot|applebot|semrush|ahrefs|lighthouse/i;

  function normalizeLanguageTag(tag) {
    if (typeof tag !== 'string') return null;
    const base = tag.trim().toLowerCase().split(/[-_]/)[0];
    if (base === 'nb' || base === 'nn' || base === 'no') return 'no';
    return supported.includes(base) ? base : null;
  }

  function resolveBrowserLanguage() {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language];
    for (const candidate of candidates) {
      const matched = normalizeLanguageTag(candidate);
      if (matched) return matched;
    }
    return 'en';
  }

  function readManualLanguage() {
    try {
      const stored = localStorage.getItem(manualLanguageKey);
      return supported.includes(stored) ? stored : null;
    } catch {
      return null;
    }
  }

  function saveManualLanguage(language) {
    try {
      if (language && supported.includes(language)) {
        localStorage.setItem(manualLanguageKey, language);
      } else {
        localStorage.removeItem(manualLanguageKey);
      }
    } catch {
      // Ignore storage errors (e.g. private mode / blocked storage).
    }
  }

  function homePathFor(language) {
    return language === 'en' ? '/' : `/${language}/`;
  }

  function routeFor(language, pagePath) {
    const target = supported.includes(language) ? language : 'en';
    if (!pagePath) return homePathFor(target);
    const prefix = target === 'no' ? '' : `/${target}`;
    return `${prefix}/${pagePath}/`;
  }

  // Automatic language selection on root domain "/" only.
  // Direct links to language-specific pages (e.g. /en/privacy/, /de/faq/, /no/) are always respected.
  const pathname = location.pathname;
  const isRootHome = pathname === '/' || pathname === '/index.html';
  if (isRootHome && !botPattern.test(navigator.userAgent || '')) {
    const manual = readManualLanguage();
    const preferred = manual || resolveBrowserLanguage();
    if (preferred !== 'en') {
      const targetUrl = `${homePathFor(preferred)}${location.search}${location.hash}`;
      if (targetUrl !== `${pathname}${location.search}${location.hash}`) {
        location.replace(targetUrl);
        return;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const match = pathname.match(/^\/(no|en|sv|da|de|pl|nl|fi)(\/|$)/);
    const lang = normalizeLanguageTag(document.documentElement.lang) || (match ? match[1] : 'en');
    const stripped = match ? pathname.slice(match[0].length - 1) : pathname;
    const page = stripped === '/' || stripped === '/index.html'
      ? ''
      : stripped.replace(/^\/|\/$/g, '');
    const suffix = `${location.search}${location.hash}`;

    // Language picker: always reflects the actual displayed page language.
    const select = document.querySelector('.language-picker select');
    if (select) {
      if (Array.from(select.options).some((opt) => opt.value === lang)) {
        select.value = lang;
      }

      select.addEventListener('change', () => {
        const chosen = select.value;

        if (chosen === 'auto') {
          saveManualLanguage(null);
          const browserLang = resolveBrowserLanguage();
          if (typeof window.ccTrack === 'function') {
            window.ccTrack('language_change', {
              from_language: lang,
              to_language: browserLang,
              mode: 'auto',
            });
          }
          if (browserLang !== lang) {
            location.href = `${routeFor(browserLang, page)}${suffix}`;
          } else {
            select.value = lang;
          }
          return;
        }

        const selected = supported.includes(chosen) ? chosen : 'en';
        saveManualLanguage(selected);

        if (typeof window.ccTrack === 'function') {
          window.ccTrack('language_change', {
            from_language: lang,
            to_language: selected,
            mode: 'manual',
          });
        }

        const nextUrl = `${routeFor(selected, page)}${suffix}`;
        if (nextUrl !== `${pathname}${suffix}`) {
          location.href = nextUrl;
        }
      });
    }

    // Accessible mobile menu toggle
    const toggle = document.querySelector('.nav-toggle');
    const panel = document.getElementById('site-nav-panel');
    if (toggle && panel) {
      const setOpen = (open) => {
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        panel.classList.toggle('is-open', open);
      };

      toggle.addEventListener('click', () => {
        setOpen(!panel.classList.contains('is-open'));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && panel.classList.contains('is-open')) {
          setOpen(false);
          toggle.focus();
        }
      });

      document.addEventListener('click', (event) => {
        if (
          panel.classList.contains('is-open') &&
          !panel.contains(event.target) &&
          !toggle.contains(event.target)
        ) {
          setOpen(false);
        }
      });
    }

    if (/\/privacy\/$/.test(pathname)) {
      const privacyScript = document.createElement('script');
      privacyScript.src = '/privacy-ga4.js?v=20260829';
      document.head.appendChild(privacyScript);
    }
  });
})();
