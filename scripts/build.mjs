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
const pageUrl = (lang, page) => (site.domain ? `${site.domain.replace(/\/$/, '')}/${lang}/${page}.html` : null);

rmSync(out, { recursive: true, force: true });
cpSync(join(src, 'assets'), join(out, 'assets'), { recursive: true });
// GitHub Pages: skip Jekyll processing; CNAME pins the custom domain when one is configured.
writeFileSync(join(out, '.nojekyll'), '');
const host = site.domain && new URL(site.domain).host;
if (host && !host.endsWith('github.io')) writeFileSync(join(out, 'CNAME'), `${host}\n`);

let missing = 0;
for (const { code, dir = 'ltr' } of site.languages) {
  const strings = { ...fallback, ...loadLocale(code) };
  for (const key of Object.keys(fallback)) {
    if (!(key in loadLocale(code)) && code !== site.defaultLang) {
      missing++;
      console.info(`[site] ${code}: missing "${key}", using ${site.defaultLang}`);
    }
  }
  const shotLang = site.screenshotLangs.includes(code) ? code : site.defaultLang;
  mkdirSync(join(out, code), { recursive: true });

  for (const page of site.pages) {
    const specials = {
      lang: code,
      dir,
      root: '../',
      shotLang,
      shots: `../assets/screenshots/${shotLang}`,
      title: escape(strings[`${page}.meta.title`] || ''),
      description: escape(strings[`${page}.meta.description`] || ''),
      chromeUrl: link(site.chromeUrl),
      firefoxUrl: link(site.firefoxUrl),
      edgeUrl: link(site.edgeUrl),
      bmcUrl: link(site.buyMeACoffeeUrl),
      kreosusUrl: link(site.kreosusUrl),
      ogImage: site.domain ? `${site.domain.replace(/\/$/, '')}/assets/screenshots/${shotLang}/whatsapp.png` : `../assets/screenshots/${shotLang}/whatsapp.png`,
      year: String(new Date().getFullYear()),
      canonical: pageUrl(code, page) ? `<link rel="canonical" href="${pageUrl(code, page)}">` : '',
      hreflang: site.languages
        .map((l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code, page) || `../${l.code}/${page}.html`}">`)
        .join('\n  '),
      langOptions: site.languages
        .map((l) => `<option value="../${l.code}/${page}.html" data-lang="${l.code}"${l.code === code ? ' selected' : ''}>${l.name}</option>`)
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
    writeFileSync(join(out, code, `${page}.html`), html);
  }
}

const codes = site.languages.map((l) => l.code);
writeFileSync(
  join(out, 'index.html'),
  `<!doctype html>
<html lang="${site.defaultLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LangFlip</title>
<link rel="icon" href="assets/img/favicon-32.png" type="image/png">
${site.languages.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${l.code}/index.html">`).join('\n')}
<script>
  const codes = ${JSON.stringify(codes)};
  const saved = localStorage.getItem('ct-site-lang');
  const pref = [saved, ...(navigator.languages || [navigator.language])]
    .filter(Boolean).map((l) => l.toLowerCase().split('-')[0]).find((l) => codes.includes(l));
  location.replace((pref || '${site.defaultLang}') + '/index.html');
</script>
</head>
<body>
${site.languages.map((l) => `<a href="${l.code}/index.html">${l.name}</a>`).join(' · ')}
</body>
</html>
`
);

if (!existsSync(join(out, 'assets', 'screenshots'))) {
  console.info('[site] no screenshots yet — run: node scripts/screenshots.mjs');
}
console.log(`Site build: ${out} (${codes.length} languages, ${missing} missing strings)`);
