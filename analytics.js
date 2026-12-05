(() => {
  'use strict';
  const id = 'G-0SCE80VPX9';
  const key = 'cc-analytics-consent-v1';
  const lifetime = 180 * 86400 * 1000;
  const copy = {
  "no": [
    "Valgfri statistikk",
    "Vi bruker Google Analytics 4 til å måle besøk og bruk av nettstedet hvis du samtykker. Google kan da behandle tekniske data og bruke informasjonskapsler. Du kan bruke hele nettstedet uten å samtykke.",
    "Godta statistikk",
    "Avslå statistikk",
    "Personvern",
    "Statistikkinnstillinger",
    "Valget kunne ikke lagres. Statistikk er avslått."
  ],
  "en": [
    "Optional analytics",
    "With your permission, Google Analytics 4 measures visits and use of this website. Google may process technical data and use cookies. You can use the entire site without consenting.",
    "Accept analytics",
    "Reject analytics",
    "Privacy",
    "Analytics settings",
    "Your choice could not be saved. Analytics is disabled."
  ],
  "sv": [
    "Valfri statistik",
    "Med ditt samtycke mäter Google Analytics 4 besök och användning av webbplatsen. Google kan behandla tekniska uppgifter och använda cookies. Hela webbplatsen kan användas utan samtycke.",
    "Godkänn statistik",
    "Avvisa statistik",
    "Integritet",
    "Statistikinställningar",
    "Valet kunde inte sparas. Statistik är avstängd."
  ],
  "da": [
    "Valgfri statistik",
    "Med dit samtykke måler Google Analytics 4 besøg og brug af webstedet. Google kan behandle tekniske data og bruge cookies. Hele webstedet kan bruges uden samtykke.",
    "Acceptér statistik",
    "Afvis statistik",
    "Privatliv",
    "Statistikindstillinger",
    "Valget kunne ikke gemmes. Statistik er slået fra."
  ],
  "de": [
    "Optionale Statistik",
    "Mit Ihrer Einwilligung misst Google Analytics 4 Besuche und Nutzung der Website. Google kann technische Daten verarbeiten und Cookies verwenden. Die gesamte Website ist ohne Einwilligung nutzbar.",
    "Statistik akzeptieren",
    "Statistik ablehnen",
    "Datenschutz",
    "Statistikeinstellungen",
    "Die Auswahl konnte nicht gespeichert werden. Statistik ist deaktiviert."
  ],
  "pl": [
    "Opcjonalne statystyki",
    "Za Twoją zgodą Google Analytics 4 mierzy wizyty i korzystanie z witryny. Google może przetwarzać dane techniczne i używać plików cookie. Cała witryna jest dostępna bez zgody.",
    "Akceptuj statystyki",
    "Odrzuć statystyki",
    "Prywatność",
    "Ustawienia statystyk",
    "Nie udało się zapisać wyboru. Statystyki są wyłączone."
  ],
  "nl": [
    "Optionele statistieken",
    "Met je toestemming meet Google Analytics 4 bezoeken en gebruik van de website. Google kan technische gegevens verwerken en cookies gebruiken. De hele website is zonder toestemming bruikbaar.",
    "Statistieken accepteren",
    "Statistieken weigeren",
    "Privacy",
    "Statistiekinstellingen",
    "De keuze kon niet worden opgeslagen. Statistieken zijn uitgeschakeld."
  ],
  "fi": [
    "Valinnainen analytiikka",
    "Suostumuksellasi Google Analytics 4 mittaa sivuston käyntejä ja käyttöä. Google voi käsitellä teknisiä tietoja ja käyttää evästeitä. Koko sivusto toimii ilman suostumusta.",
    "Hyväksy analytiikka",
    "Hylkää analytiikka",
    "Tietosuoja",
    "Analytiikka-asetukset",
    "Valintaa ei voitu tallentaa. Analytiikka on pois käytöstä."
  ]
};
  const lang = document.documentElement.lang || 'en';
  const [title, message, accept, reject, privacy, settings, failure] = copy[lang] || copy.en;
  let active = false;
  let loaded = false;
  let openedFromSettings = false;
  let panel, opener, error;
  const withdrawal = {"no":"Du kan endre valget nederst på siden.","en":"Change your choice at the bottom of the page.","sv":"Du kan ändra valet längst ned på sidan.","da":"Du kan ændre valget nederst på siden.","de":"Sie können Ihre Auswahl am Seitenende ändern.","pl":"Możesz zmienić wybór u dołu strony.","nl":"Je kunt je keuze onderaan de pagina wijzigen.","fi":"Voit muuttaa valintaa sivun alareunassa."};
  const disabled = 'ga-disable-' + id;

  function readChoice() {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      const age = Date.now() - value?.at;
      if (value?.version === 1 && ['accepted','rejected'].includes(value.choice)
          && Number.isFinite(age) && age >= 0 && age < lifetime) return value.choice;
    } catch {}
    return null;
  }

  function saveChoice(choice) {
    try {
      localStorage.setItem(key, JSON.stringify({version:1, choice, at:Date.now()}));
      return readChoice() === choice;
    } catch { return false; }
  }

  function clearCookies() {
    try {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga(?:_[A-Za-z0-9]+)?$/.test(name)) continue;
      const expiry = name + '=; Max-Age=0; path=/; SameSite=Lax';
      document.cookie = expiry;
      document.cookie = expiry + '; domain=' + location.hostname;
      if (location.hostname.endsWith('.concretecutter.app')) {
        document.cookie = expiry + '; domain=concretecutter.app';
      }
    }
    } catch {}
  }

  function start() {
    if (active || readChoice() !== 'accepted') return;
    if (loaded) { location.reload(); return; }
    active = true;
    loaded = true;
    window[disabled] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'
    });
    window.gtag('consent', 'update', {analytics_storage:'granted'});
    window.gtag('js', new Date());
    window.gtag('config', id, {
      page_title: document.title,
      page_location: location.href,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: lifetime / 1000,
      cookie_update: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  function stop(reload = true) {
    window[disabled] = true;
    const wasActive = active;
    active = false;
    clearCookies();
    // A loaded third-party tag cannot be safely unloaded from a live document.
    if (wasActive && reload) location.reload();
  }

  window[disabled] = true;
  window.ccTrack = function (eventName, params = {}) {
    if (!active || readChoice() !== 'accepted' || typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, {
      page_path:location.pathname,
      page_language:lang,
      ...params
    });
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    const href = link.href;
    const params = {
      link_url:href,
      link_text:(link.textContent || link.getAttribute('aria-label') || '').trim().slice(0,100),
      tool:link.dataset.tool || undefined
    };
    if (link.dataset.analyticsEvent) window.ccTrack(link.dataset.analyticsEvent, params);
    if (href.includes('apps.apple.com')) window.ccTrack('app_store_click', params);
    else if (href.includes('play.google.com')) window.ccTrack('google_play_click', params);
    if (link.dataset.tool) window.ccTrack('tool_cta_click', params);
  });

  function button(label, handler) {
    const el = document.createElement('button');
    el.type = 'button';
    el.textContent = label;
    el.addEventListener('click', handler);
    return el;
  }

  function choose(choice) {
    const saved = saveChoice(choice);
    if (!saved) {
      // Never enable tracking if the decision cannot be persisted.
      try { localStorage.removeItem(key); } catch {}
      stop(false);
      error.textContent = failure;
      return;
    }
    if (choice === 'accepted') start();
    else stop();
    panel.hidden = true;
    error.textContent = '';
    if (openedFromSettings) opener.focus({preventScroll:true});
    openedFromSettings = false;
  }

  function show(moveFocus = false) {
    panel.hidden = false;
    if (moveFocus) { openedFromSettings = true; panel.querySelector('button').focus(); }
  }

  function setup() {
    const style = document.createElement('style');
    style.textContent = `
      .cc-consent-panel {position:fixed;z-index:1000;inset:auto 12px 12px;max-width:640px;margin:auto;background:#171a1d;color:#f5f5f5;border:1px solid #777;border-radius:12px;padding:16px;box-shadow:0 5px 22px #0009;max-height:65vh;overflow:auto;font:inherit;overflow-wrap:anywhere}
      .cc-consent-panel[hidden]{display:none}
      .cc-consent-panel h2{font-size:1.1rem;line-height:1.3;margin:0 0 8px;color:inherit}
      .cc-consent-panel p{font-size:.94rem;line-height:1.45;margin:0 0 10px;color:inherit}
      .cc-consent-panel a{color:#ffb267;text-decoration:underline}
      .cc-consent-actions{display:flex;gap:8px;flex-wrap:wrap}
      .cc-consent-actions button{flex:1 1 180px;min-width:0;background:#303438;border:1px solid #999;border-radius:6px;padding:10px;color:#fff;font:inherit;cursor:pointer;white-space:normal}
      .cc-consent-settings{display:block;background:none;border:0;color:inherit;font:inherit;text-decoration:underline;cursor:pointer;margin:8px auto;padding:8px}
      .cc-consent-panel button:focus-visible,.cc-consent-settings:focus-visible{outline:3px solid #ffb267;outline-offset:2px}
    `;
    document.head.append(style);
    panel = document.createElement('section');
    panel.className = 'cc-consent-panel';
    panel.hidden = true;
    panel.setAttribute('aria-labelledby','cc-consent-title');
    const heading = document.createElement('h2');
    heading.id = 'cc-consent-title';
    heading.textContent = title;
    const description = document.createElement('p');
    description.textContent = message + ' ' + (withdrawal[lang] || withdrawal.en) + ' ';
    const link = document.createElement('a');
    link.href = (lang === 'no' ? '' : '/' + lang) + '/privacy/';
    link.textContent = privacy;
    description.append(link);
    const actions = document.createElement('div');
    actions.className = 'cc-consent-actions';
    const yes = button(accept, () => choose('accepted'));
    yes.dataset.consent = 'accepted';
    const no = button(reject, () => choose('rejected'));
    no.dataset.consent = 'rejected';
    actions.append(no,yes);
    error = document.createElement('p');
    error.setAttribute('role','status');
    panel.append(heading,description,actions,error);
    opener = button(settings, () => show(true));
    opener.className = 'cc-consent-settings';
    (document.querySelector('footer') || document.body).append(opener);
    document.body.append(panel);
    const choice = readChoice();
    if (choice === 'accepted') start();
    else {
      clearCookies();
      if (!choice) show();
    }
  }

  function reconcile() {
    const choice = readChoice();
    if (active && choice !== 'accepted') { stop(); return; }
    if (!active && choice === 'accepted') { start(); panel.hidden = true; }
    else if (!choice) { clearCookies(); show(); }
    else if (choice === 'rejected') { clearCookies(); panel.hidden = true; }
  }
  setup();
  window.addEventListener('storage', event => { if (event.key === key || event.key === null) reconcile(); });
  window.addEventListener('pageshow', event => { if (event.persisted) reconcile(); });
  window.addEventListener('focus', () => { if (active && readChoice() !== 'accepted') stop(); });
  setInterval(() => { if (active && readChoice() !== 'accepted') stop(); }, 60000);
})();
