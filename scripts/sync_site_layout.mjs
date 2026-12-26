#!/usr/bin/env node
/**
 * Authoritative build-time layout generator for concretecutter.app.
 * Reads site-layout.config.json and injects the standardized <header> and <footer>
 * into all HTML pages (excluding Google verification files), keeping static HTML
 * self-contained without requiring JavaScript for navigation.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const config = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'site-layout.config.json'), 'utf8'),
);

const checkOnly = process.argv.includes('--check');

function escapeAttr(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderHeader(lang, isHomepage) {
  const meta = config.languages[lang] || config.languages.en;
  const { brand, languageOrder, languageNames } = config;
  const p = meta.subpagePrefix;
  const appHref = isHomepage ? '#screenshots' : `${meta.homeHref}#screenshots`;

  const navItems = [
    [appHref, meta.nav.app],
    [`${p}/manual/`, meta.nav.manual],
    [`${p}/field-guide/`, meta.nav.fieldGuide],
    [`${p}/privacy/`, meta.nav.privacy],
    [`${p}/support/`, meta.nav.support],
    [`${p}/faq/`, meta.nav.faq],
    [`${p}/contact/`, meta.nav.contact],
  ];

  const navHtml = navItems
    .map(([href, label]) => `<a href="${href}">${escapeAttr(label)}</a>`)
    .join('');

  const optionsHtml = [
    `<option value="auto">${escapeAttr(meta.autoOption)}</option>`,
    ...languageOrder.map((code) => {
      const sel = code === lang ? ' selected' : '';
      return `<option value="${code}"${sel}>${escapeAttr(languageNames[code])}</option>`;
    }),
  ].join('');

  return (
    `<header class="site-header">` +
    `<div class="container header-layout">` +
    `<a class="brand" href="${meta.homeHref}" aria-label="${escapeAttr(meta.homeAria)}">` +
    `<img src="${brand.logoSrc}" alt="${escapeAttr(brand.name)}" width="${brand.logoWidth}" height="${brand.logoHeight}">` +
    `</a>` +
    `<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav-panel" aria-label="${escapeAttr(meta.menuToggleLabel)}">` +
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 6h18v2H3V6Zm0 5h18v2H3v-2Zm0 5h18v2H3v-2Z"/></svg>` +
    `<span>${escapeAttr(meta.menuToggleLabel)}</span>` +
    `</button>` +
    `<div class="header-actions" id="site-nav-panel">` +
    `<nav aria-label="${escapeAttr(meta.mainMenuAria)}">${navHtml}</nav>` +
    `<div class="header-utilities">` +
    `<div class="header-contact-actions" aria-label="${escapeAttr(meta.socialAria)}">` +
    `<a class="header-icon-link" data-analytics-event="facebook_header_click" href="${brand.facebookUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(meta.facebookLabel)}" title="${escapeAttr(meta.facebookLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8.5V7c0-.8.5-1 1-1h2V3h-2.7C11.6 3 10 4.6 10 7v1.5H8V12h2v9h4v-9h2.7l.5-3.5H14Z"/></svg></a>` +
    `<a class="header-icon-link" data-analytics-event="messenger_header_click" href="${brand.messengerUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escapeAttr(meta.messengerLabel)}" title="${escapeAttr(meta.messengerLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.9 3 3 6.7 3 11.5c0 2.7 1.3 5.1 3.4 6.6V21l2.7-1.5c.9.3 1.9.5 2.9.5 5.1 0 9-3.7 9-8.5S17.1 3 12 3Zm.9 11.4-2.3-2.5-4.5 2.5 5-5.3 2.4 2.5 4.4-2.5-5 5.3Z"/></svg></a>` +
    `<a class="header-icon-link" data-analytics-event="email_header_click" href="mailto:${brand.email}" aria-label="${escapeAttr(meta.emailLabel)}" title="${escapeAttr(meta.emailLabel)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h18v14H3V5Zm2 2v.3l7 5.1 7-5.1V7H5Zm14 10V9.8l-7 5-7-5V17h14Z"/></svg></a>` +
    `</div>` +
    `<label class="language-picker">` +
    `<span class="sr-only">${escapeAttr(meta.languageLabel)}</span>` +
    `<select aria-label="${escapeAttr(meta.languageLabel)}">${optionsHtml}</select>` +
    `</label>` +
    `</div>` +
    `</div>` +
    `</div>` +
    `</header>`
  );
}

function renderFooter(lang) {
  const meta = config.languages[lang] || config.languages.en;
  const { brand } = config;
  const p = meta.subpagePrefix;

  const links = [
    [`${p}/manual/`, meta.nav.manual],
    [`${p}/field-guide/`, meta.nav.fieldGuide],
    [`${p}/privacy/`, meta.nav.privacy],
    [`${p}/support/`, meta.nav.support],
    [`${p}/faq/`, meta.nav.faq],
    [`${p}/contact/`, meta.nav.contact],
  ];

  const linksHtml = links
    .map(([href, label]) => `<a href="${href}">${escapeAttr(label)}</a>`)
    .join('');

  return (
    `<footer class="site-footer">` +
    `<div class="container footer-content">` +
    `<span class="footer-copy">${escapeAttr(meta.footer.copyright)}</span>` +
    `<nav class="footer-nav" aria-label="${escapeAttr(meta.mainMenuAria)}">${linksHtml}</nav>` +
    `<div class="footer-contact">` +
    `<a class="footer-social" data-analytics-event="facebook_footer_click" href="${brand.facebookUrl}" target="_blank" rel="noopener noreferrer">${escapeAttr(meta.footer.facebook)}</a>` +
    `<a class="footer-social" href="mailto:${brand.email}">${brand.email}</a>` +
    `</div>` +
    `</div>` +
    `</footer>`
  );
}

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'scripts' || entry.name === 'docs' || entry.name === 'assets') {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtml(full, out);
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      if (/^google[a-f0-9]+\.html$/i.test(entry.name)) continue;
      out.push(full);
    }
  }
  return out;
}

const files = walkHtml(rootDir).sort();
let updatedCount = 0;
let driftCount = 0;

for (const file of files) {
  const rel = path.relative(rootDir, file).replaceAll(path.sep, '/');
  const raw = fs.readFileSync(file, 'utf8');
  const langMatch = raw.match(/<html[^>]+lang="([^"]+)"/i);
  if (!langMatch) {
    throw new Error(`Missing <html lang="..."> in ${rel}`);
  }
  const lang = langMatch[1];
  if (!config.languages[lang]) {
    throw new Error(`Unsupported lang="${lang}" in ${rel}`);
  }

  const isHomepage =
    rel === 'index.html' ||
    /^(no|en|sv|da|de|pl|nl|fi)\/index\.html$/.test(rel);

  let next = raw;

  // Replace <header ...>...</header>
  const headerRe = /<header\b[^>]*>[\s\S]*?<\/header>/;
  if (!headerRe.test(next)) {
    throw new Error(`Missing <header> in ${rel}`);
  }
  next = next.replace(headerRe, renderHeader(lang, isHomepage));

  // Replace <footer ...>...</footer>
  const footerRe = /<footer\b[^>]*>[\s\S]*?<\/footer>/;
  if (!footerRe.test(next)) {
    throw new Error(`Missing <footer> in ${rel}`);
  }
  next = next.replace(footerRe, renderFooter(lang));

  // Centralize App Store and Google Play badge image references per page language
  const appleBadgeSrc = config.storeBadges.apple.srcTemplate.replace('{lang}', lang);
  const googleBadgeSrc = config.storeBadges.google.srcTemplate.replace('{lang}', lang);
  next = next.replace(
    /(<a\b[^>]*class="[^"]*store-badge-apple[^"]*"[^>]*>\s*<img\b[^>]*\bsrc=")([^"]+)(")/g,
    `$1${appleBadgeSrc}$3`,
  );
  next = next.replace(
    /(<a\b[^>]*class="[^"]*store-badge-google[^"]*"[^>]*>\s*<img\b[^>]*\bsrc=")([^"]+)(")/g,
    `$1${googleBadgeSrc}$3`,
  );

  // Bump styles.css, home-v2.css, and language.js cache versions
  next = next.replace(
    /href="\/styles\.css(?:\?v=[^"]*)?"/g,
    `href="/styles.css?v=${config.cssVersion}"`,
  );
  next = next.replace(
    /href="\/home-v2\.css(?:\?v=[^"]*)?"/g,
    `href="/home-v2.css?v=${config.homeCssVersion}"`,
  );
  next = next.replace(
    /src="\/language\.js(?:\?v=[^"]*)?"/g,
    `src="/language.js?v=${config.languageJsVersion}"`,
  );

  // Ensure language.js is included on every page
  if (!next.includes(`/language.js?v=${config.languageJsVersion}`)) {
    next = next.replace(
      '</head>',
      `  <script defer src="/language.js?v=${config.languageJsVersion}"></script>\n</head>`,
    );
  }

  if (next !== raw) {
    if (checkOnly) {
      driftCount += 1;
      console.error(`DRIFT: ${rel}`);
    } else {
      fs.writeFileSync(file, next, 'utf8');
      updatedCount += 1;
    }
  }
}

if (checkOnly) {
  if (driftCount > 0) {
    console.error(`Layout check failed: ${driftCount} file(s) out of sync.`);
    process.exit(1);
  }
  console.log(`Layout check passed: all ${files.length} HTML files match site-layout.config.json.`);
} else {
  console.log(`Synced ${updatedCount}/${files.length} HTML files from site-layout.config.json.`);
}
