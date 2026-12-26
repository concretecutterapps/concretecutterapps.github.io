# Concrete Cutter Website – Project status

## Current website release
The website now combines four layers:
1. a conversion-focused multilingual product homepage,
2. localized search/tool pages for concrete-cutting field tasks,
3. a multilingual authority hub that connects Concrete Cutter directly with concrete cutting and core drilling search intent,
4. original field-oriented editorial content intended to be useful even without installing the app.

## SEO/acquisition foundation — #25 / #26
- Public product name standardized as **Concrete Cutter** directly in HTML.
- Canonical URLs, hreflang clusters, Open Graph, Twitter metadata and crawl directives across the 8-language site.
- Structured data for Concrete Cutter Apps and the Android/iOS app.
- Explicit language switching without automatic first-visit redirect.
- GA4 events for store clicks, language changes, tool CTAs and web weight calculations.
- Five useful web entry pages in each of 8 languages.
- Functional browser-based concrete weight calculator in each language.
- Sitemap expanded from 40 to 80 URLs.

## Homepage visual V2 — #27 / #28 / #33
- Stronger conversion-focused hero across all 8 languages.
- Desktop hero fit refined after live review: smaller but still dominant H1, wider copy column, tighter vertical rhythm and viewport-height tuning so store CTAs remain visible on common laptop/desktop screens.
- Three-screen app presentation using existing screenshots.
- Industrial dark visual direction with Concrete Cutter orange accents.
- Larger App Store / Google Play calls to action.
- Upgraded feature cards, screenshot showcase and web-tool teaser.
- Localized final download CTA.
- Dedicated `home-v2.css` keeps the redesign isolated to homepages.
- `homepage_final_store_click` analytics event.

## Concrete cutting authority hub — #29 / #30 / #31
- Authority hub available in **NO, EN, SV, DA, DE, PL, NL and FI** at the same stable slug: `concrete-cutting-calculator-app/`.
- Every authority page has localized title, meta description, H1, field terminology and store CTA copy.
- Each page explains the difference between generic concrete-volume calculators and concrete-cutting field calculations.
- Each page links to localized concrete weight, core drilling, overcut, slab division and stitch-drilling content.
- Full 8-language hreflang cluster plus `x-default` on every authority page.
- Language selector works across the authority cluster because the slug is consistent in all locales.
- Each localized homepage links directly to its authority page.
- WebPage, MobileApplication and Breadcrumb structured data are present.
- Practical safety/field limitations are included; pages do not claim to replace engineering, lifting plans or professional judgement.
- `authority_store_click` measures store CTA activity.
- Sitemap expanded from **81 to 88 URLs**.

## Web monetization / calculator V2 — #35
- AdSense publisher account is enabled for web monetization (`ca-pub-2502421026163101`).
- Site ownership verification is prepared via root `ads.txt`, using the authorized Google seller entry already used by `app-ads.txt`.
- AdSense JavaScript is intentionally not loaded yet; web ad serving waits for site approval, a real ad-unit slot and the EEA/UK/Switzerland consent/CMP setup.
- Weight calculator V2 supports rectangle and core/cylinder geometry, metric/imperial inputs, editable density and kg/lb output.
- Manual ad placement is reserved but stays inactive until AdSense approval and a real ad-unit slot exist.
- EEA/UK/Switzerland consent/CMP setup is required before live web ad serving.

## AdSense content-quality remediation — #42
- 2026-09-15 AdSense review returned **Low value content**; ownership and `ads.txt` were accepted.
- Added a Norwegian standalone field guide covering real pre-cut/pre-drill workflow, weight, saw sequence, overcut, angled drilling, rig space, stitch drilling and slab division.
- The guide cross-links the existing specialist pages so the site has a clearer information architecture rather than isolated search landing pages.
- Norwegian homepage now exposes the field guide in primary navigation and the guide/tool section.
- Sitemap includes the new editorial page and refreshed modification dates for changed Norwegian content.
- Strategy is quality-first: do not create translated copies merely to increase URL count. Translate/expand only when each page remains useful and natural in its market.
- AdSense re-review remains a manual step after deployment and live verification.

## International growth, technical SEO & GA4 consent — #72–#102 (Dec 2026)
- **Technical SEO & hreflang (#72/#73, #74/#75, #77/#78, #79/#80):** Full 177-page audit across all 8 languages; fixed missing hreflang clusters/returns, removed automatic IP/language redirect in `language.js`, optimized header WebP logo (−86.6%), replaced corrupt `social-card.png`, and standardized sharing metadata across all 177 pages.
- **Search Console baseline & localized product SEO (#81–#95):** Connected `sc-domain:concretecutter.app` (baseline 2026-09-02 to 2026-12-02: 3,723 impressions / 55 clicks / 1.48% CTR across 101 countries). Completed first manual-based product-SEO round across all 8 languages and fixed homepage horizontal overflow (`#88/#89`). Issues `#81` and `#82` closed 2026-12-26 after acceptance verification.
- **AdSense verification & optional GA4 consent (#96/#97, #98/#99, #100):** Normalized `ads.txt` to match `app-ads.txt`, fixed root HTML head metadata, updated all 8 privacy pages, and implemented optional 8-language GA4 consent (`analytics.js?v=20261205-consent1`) with no Google tag loaded before user acceptance (180-day choice, ad signals off, footer withdrawal). AdSense re-review submitted 2026-12-05 (`#100`, awaiting Google; no web ads loaded until approval and certified CMP).
- **FAQ & support platform parity (PR #102):** Aligned iPhone/Apple availability, Premium offer wording, and Premium restore/troubleshooting guidance across all 8 FAQ and 8 support pages (11 files updated in `da`, `de`, `fi`, `nl`, `pl`, `sv`). Merged `73bd8d1`, Pages run `51985304777` green, all 16 live pages verified HTTP 200 with intact consent behavior.
- **Centralized header, footer, local store badges & automatic language selection (PR #103):** Standardized `<header class="site-header">`, `<footer class="site-footer">`, and 208 localized App Store/Google Play badge references (`assets/badges/`) across all 177 HTML pages via `site-layout.config.json` + `scripts/sync_site_layout.mjs` (documented in `docs/LAYOUT_MAINTENANCE.md`). Consolidated header/footer CSS in `styles.css`, added compact mobile menu (`nav-toggle`), fixed `/pl/` desktop overflow and `/en/privacy/` language picker, and enabled automatic browser language selection on `/` with `Auto` picker option, regional variants, English fallback, and crawler exemption. Merged `b158921`, Pages run `52015256757` green, live verified across all 8 languages (desktop + mobile), consent persistence, and production `robots.txt` / `analytics.js`.
- **Active growth tracks:** `#76` (8-language ASO, Play submitted/pending live check, Apple locked metadata/age rating), `#100` (AdSense re-review pending), `#101` (editorial trade-press outreach drafts ready, awaiting approval).

## Tracking
GA4 (loaded only after optional user consent) distinguishes:
- `app_store_click`
- `google_play_click`
- `language_change`
- `tool_cta_click`
- `web_weight_calculation`
- `homepage_final_store_click`
- `authority_store_click`

## Search Console
- Google Search Console domain property (`sc-domain:concretecutter.app`) and URL-prefix property (`https://concretecutter.app/`).
- HTML verification file added at `/google35458b38325e0e63.html`.
- `sitemap.xml` should remain submitted after deployments; request indexing selectively for new high-value editorial pages.

## Search follow-up
- Monitor queries around concrete cutting app/calculator, core drilling calculator and localized equivalents.
- Use UTM-tagged links for trade-group sharing by market.
- Add future pages only when they answer a distinct field question rather than creating thin search pages.

## Change log
- 2026-08-29: #24 merged — mobile language picker.
- 2026-08-29: #26 merged — SEO/acquisition overhaul with 40 localized tool pages.
- 2026-08-29: #28 merged — homepage visual V2 across 8 languages.
- 2026-08-29: #30 merged — English concrete-cutting calculator app authority hub.
- 2026-08-29: #31 — authority hub localized across all 8 website languages.
- 2026-08-29: #33 — desktop homepage hero tightened after live viewport review.
- 2026-08-29: #35 — AdSense verification and web weight calculator V2.
- 2026-08-29: #37 — Google Search Console verification file.
- 2026-09-15: #42 — AdSense low-value-content remediation: original field guide, stronger internal linking and sitemap refresh.
- 2026-12-05: #73, #75, #78, #80, #83, #85, #87, #89, #91, #93, #95, #97, #99 merged — technical SEO, 8-language product SEO, homepage overflow fix, AdSense verification cleanup, and optional 8-language GA4 consent. AdSense re-review submitted (#100).
- 2026-12-26: PR #102 merged (`73bd8d1`, Pages `51985304777`) — iPhone, Premium and restore parity across 6 FAQ and 5 support pages; all 16 live pages and consent behavior verified. Closed completed issues #81 and #82.
- 2026-12-26: PR #103 merged (`b158921`, Pages `52015256757`) — centralized header/footer (`site-layout.config.json` + `scripts/sync_site_layout.mjs`), 16 official localized local store badges (`assets/badges/`), automatic/manual language selection on `/`, and live verification on `concretecutter.app` across all 8 languages.
