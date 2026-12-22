// Builds the static multilingual site into website/public.
// Usage: node scripts/build.mjs
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'src');
const out = join(root, 'public');
const site = JSON.parse(readFileSync(join(src, 'site.json'), 'utf8'));
const layout = readFileSync(join(src, 'templates', 'layout.html'), 'utf8');

const flatten = (obj, prefix = '', acc = {}) => {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') flatten(v, key, acc);
    else acc[key] = String(v);
  }
  return acc;
};

const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const loadLocale = (code) => flatten(JSON.parse(readFileSync(join(src, 'locales', `${code}.json`), 'utf8')));
const fallback = loadLocale(site.defaultLang);
const link = (url) => url || '#';
const origin = site.domain ? site.domain.replace(/\/$/, '') : '';
const pagePath = (lang, page) => (page === 'index' ? `${lang}/` : `${lang}/${page}/`);
const pageUrl = (lang, page) => (origin ? `${origin}/${pagePath(lang, page)}` : null);

rmSync(out, { recursive: true, force: true });
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });
const cssPath = join(out, 'assets', 'css', 'site.css');
const minCss = readFileSync(cssPath, 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{}:;,>~])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
writeFileSync(cssPath, minCss);
// GitHub Pages: skip Jekyll processing; CNAME pins the custom domain when one is configured.
writeFileSync(join(out, '.nojekyll'), '');
const host = origin && new URL(origin).host;
if (host && !host.endsWith('github.io')) writeFileSync(join(out, 'CNAME'), `${host}\n`);

let missing = 0;
for (const { code, dir = 'ltr' } of site.languages) {
  const localeRaw = loadLocale(code);
  const strings = { ...fallback, ...localeRaw };
  for (const key of Object.keys(fallback)) {
    if (!(key in localeRaw) && code !== site.defaultLang) {
      missing++;
      console.info(`[site] ${code}: missing "${key}", using ${site.defaultLang}`);
    }
  }
  const shotLang = site.screenshotLangs.includes(code) ? code : site.defaultLang;

  for (const page of site.pages) {
    const isIndex = page === 'index';
    const relRoot = isIndex ? '../' : '../../';
    const langRoot = isIndex ? '' : '../';
    const canonicalUrl = pageUrl(code, page);
    const ogImage = origin
      ? `${origin}/assets/screenshots/${shotLang}/whatsapp.png`
      : `${relRoot}assets/screenshots/${shotLang}/whatsapp.png`;
    const faqLd = (prefix, count) => {
      const mainEntity = [];
      for (let i = 1; i <= count; i++) {
        const q = strings[`${prefix}.q${i}`];
        const a = strings[`${prefix}.a${i}`];
        if (q && a) mainEntity.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
      }
      return mainEntity.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity } : null;
    };
    const schemas = [];
    if (isIndex && origin) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'LangFlip',
        applicationCategory: 'BrowserApplication',
        operatingSystem: 'Chrome, Edge, Brave, Firefox',
        url: canonicalUrl,
        image: ogImage,
        description: strings[`${page}.meta.description`] || '',
        inLanguage: site.languages.map((l) => l.code),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      });
      const faq = faqLd('faq', 7);
      if (faq) schemas.push(faq);
    } else if (page === 'pricing') {
      const faq = faqLd('pricing.faq', 4);
      if (faq) schemas.push(faq);
    }
    const jsonLd = schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n  ');

    const specials = {
      lang: code,
      dir,
      root: relRoot,
      langRoot,
      homeHref: isIndex ? './' : '../',
      shotLang,
      shots: `${relRoot}assets/screenshots/${shotLang}`,
      title: escape(strings[`${page}.meta.title`] || ''),
      description: escape(strings[`${page}.meta.description`] || ''),
      chromeUrl: link(site.chromeUrl),
      firefoxUrl: link(site.firefoxUrl),
      edgeUrl: link(site.edgeUrl),
      bmcUrl: link(site.buyMeACoffeeUrl),
      kreosusUrl: link(site.kreosusUrl),
      ogImage,
      ogUrl: canonicalUrl ? `<meta property="og:url" content="${canonicalUrl}">` : '',
      emailLink: site.email ? ` · <a href="mailto:${escape(site.email)}">${escape(site.email)}</a>` : '',
      jsonLd,
      year: String(new Date().getFullYear()),
      canonical: canonicalUrl ? `<link rel="canonical" href="${canonicalUrl}">` : '',
      hreflang: [
        ...site.languages.map(
          (l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code, page) || `${relRoot}${pagePath(l.code, page)}`}">`
        ),
        origin
          ? `<link rel="alternate" hreflang="x-default" href="${pageUrl(site.defaultLang, page)}">`
          : ''
      ]
        .filter(Boolean)
        .join('\n  '),
      langOptions: site.languages
        .map(
          (l) =>
            `<option value="${relRoot}${pagePath(l.code, page)}" data-lang="${l.code}"${l.code === code ? ' selected' : ''}>${l.name}</option>`
        )
        .join('')
    };
    const body = readFileSync(join(src, 'pages', `${page}.html`), 'utf8');
    const html = layout
      .replace('{{@content}}', body)
      .replace(/\{\{@cur:(\w+)\}\}/g, (_, p) => (p === page ? 'aria-current="page"' : ''))
      .replace(/\{\{@(\w+)\}\}/g, (m, k) => (k in specials ? specials[k] : m))
      .replace(/\{\{([\w.]+)\}\}/g, (m, k) => {
        if (!(k in strings)) {
          console.info(`[site] unknown key "${k}" in ${page}.html`);
          return m;
        }
        return escape(strings[k]);
      });

    const destDir = isIndex ? join(out, code) : join(out, code, page);
    mkdirSync(destDir, { recursive: true });
    writeFileSync(join(destDir, 'index.html'), html);
  }
}

const codes = site.languages.map((l) => l.code);
const rootOg = origin ? `${origin}/assets/screenshots/${site.defaultLang}/whatsapp.png` : `assets/screenshots/${site.defaultLang}/whatsapp.png`;
const rootTitle = escape(fallback['index.meta.title'] || 'LangFlip');
const rootDesc = escape(fallback['index.meta.description'] || '');
writeFileSync(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="${site.defaultLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${rootTitle}</title>
<meta name="description" content="${rootDesc}">
<meta property="og:title" content="${rootTitle}">
<meta property="og:description" content="${rootDesc}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="LangFlip">
${origin ? `<meta property="og:url" content="${origin}/">` : ''}
<meta property="og:image" content="${rootOg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="700">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${rootTitle}">
<meta name="twitter:description" content="${rootDesc}">
<meta name="twitter:image" content="${rootOg}">
${origin ? `<link rel="canonical" href="${origin}/">` : ''}
<link rel="icon" href="assets/img/favicon-32.png" type="image/png">
${site.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code, 'index') || `${l.code}/`}">`).join('\n')}
${origin ? `<link rel="alternate" hreflang="x-default" href="${origin}/${site.defaultLang}/">` : ''}
<script>
  const codes = ${JSON.stringify(codes)};
  const saved = localStorage.getItem('ct-site-lang');
  const pref = [saved, ...(navigator.languages || [navigator.language])]
    .filter(Boolean).map((l) => l.toLowerCase().split('-')[0]).find((l) => codes.includes(l));
  location.replace((pref || '${site.defaultLang}') + '/');
</script>
</head>
<body>
${site.languages.map((l) => `<a href="${l.code}/">${l.name}</a>`).join(' · ')}
</body>
</html>
`
);

if (origin) {
  writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
  const urls = [];
  for (const page of site.pages) {
    const alts = [
      ...site.languages.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code, page)}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${pageUrl(site.defaultLang, page)}"/>`
    ].join('\n');
    for (const l of site.languages) {
      urls.push(`  <url>\n    <loc>${pageUrl(l.code, page)}</loc>\n${alts}\n  </url>`);
    }
  }
  writeFileSync(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
  );
}

if (!existsSync(join(out, 'assets', 'screenshots'))) {
  console.info('[site] no screenshots yet — run: node scripts/screenshots.mjs');
}
console.log(`Site build: ${out} (${codes.length} languages, ${missing} missing strings)`);
