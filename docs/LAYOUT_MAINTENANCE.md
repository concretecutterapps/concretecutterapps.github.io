# Sentralisert layout og kvalitetssikring (`concretecutter.app`)

Header, footer og lokaliserte App Store- / Google Play-badges på alle 177 statiske HTML-sider styres fra én autoritativ kilde uten eksterne rammeverk eller npm-avhengigheter.

## Autoritative kildefiler
- `site-layout.config.json` — menypunkter, footer-struktur, kontakt-/sosial-lenker, språknavn, `Auto`-alternativ, butikklenker, lokale badge-stier og cache-versjoner for alle 8 språk.
- `scripts/sync_site_layout.mjs` — deterministisk generator som oppdaterer `<header class="site-header">`, `<footer class="site-footer">` og lokale store-badge-referanser i alle HTML-sider.
- `styles.css` — eneste stilark for header, footer, mobilmeny (`nav-toggle`) og responsivitet.
- `language.js` — språkvelger, automatisk nettleserbasert språkvalg på `/`, direkte-URL-respekt og mobilmeny-toggle.
- `assets/badges/` — 16 offisielle, uendrede lokaliserte badges (`app-store-{lang}.svg` fra Apple Marketing Tools og `google-play-{lang}.png` fra Google Play).

## Arbeidsflyt ved endringer
1. Gjør endringer i `site-layout.config.json` (eller `scripts/sync_site_layout.mjs` ved strukturendringer).
2. Kjør generatoren lokalt:
   ```bash
   node scripts/sync_site_layout.mjs
   ```
3. Verifiser at alle 177 sider er i synk før commit/PR:
   ```bash
   node scripts/sync_site_layout.mjs --check
   ```

## Hvordan `--check` skal inngå i fremtidig kvalitetssikring
- **Obligatorisk sjekk før PR:** Kjør alltid `node scripts/sync_site_layout.mjs --check` lokalt før commit/push. Skriptet avslutter med exit-kode `1` og lister opp eksakte filer (`DRIFT: <fil>`) dersom noen HTML-side avviker fra `site-layout.config.json`.
- **Unngå manuelle enkeltredigeringer:** Ikke rediger `<header>`, `<footer>` eller store-badge-`src` manuelt i individuelle HTML-filer — endre i `site-layout.config.json` og kjør generatoren på nytt.
- **Fremtidig CI-integrasjon:** Når/hvis GitHub Actions aktiveres for nettsiderepoet (uten å belaste appens Actions-kvote), kan `node scripts/sync_site_layout.mjs --check` legges inn som et raskt (<1 s) PR-steg uten `npm install`.
