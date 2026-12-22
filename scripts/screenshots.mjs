// Renders mockups to PNG with headless Chrome (no npm dependencies).
// Usage: node scripts/screenshots.mjs   (CHROME=/path/to/chrome to override)
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(readFileSync(join(root, 'src', 'site.json'), 'utf8'));
const chrome =
  process.env.CHROME ||
  ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (!chrome) throw new Error('Chrome not found; set CHROME=/path/to/chrome');

const SCENES = ['whatsapp', 'telegram', 'discord', 'instagram', 'messenger', 'x', 'facebook-mini', 'x-mini', 'teams', 'voice'];
const mockup = (file, query) => `${pathToFileURL(join(root, 'mockups', file)).href}?${new URLSearchParams(query)}`;

function shot(url, out, width, height, transparent = false) {
  mkdirSync(dirname(out), { recursive: true });
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--allow-file-access-from-files',
    '--force-device-scale-factor=1',
    `--window-size=${width},${height}`,
    '--virtual-time-budget=3000',
    `--screenshot=${out}`
  ];
  if (transparent) args.push('--default-background-color=00000000');
  execFileSync(chrome, [...args, url], { stdio: 'ignore' });
  console.log(`  ${out.replace(`${root}/`, '')}`);
}

const storeLangs = site.storeScreenshotLangs || site.screenshotLangs;
for (const lang of site.screenshotLangs) {
  const isStore = storeLangs.includes(lang);
  console.log(`[${lang}]${isStore ? ' (site + store)' : ' (site)'}`);
  SCENES.forEach((scene, i) => {
    shot(mockup('scene.html', { scene, lang, mode: 'site' }), join(root, 'src', 'assets', 'screenshots', lang, `${scene}.png`), 1200, 700);
    if (isStore) {
      const n = String(i + 1).padStart(2, '0');
      shot(mockup('scene.html', { scene, lang, mode: 'store' }), join(root, 'store', lang, `screenshot-${n}-${scene}-1280x800.png`), 1280, 800);
    }
  });
  if (isStore) {
    shot(mockup('promo.html', { type: 'small', lang }), join(root, 'store', lang, 'promo-small-440x280.png'), 440, 280);
    shot(mockup('promo.html', { type: 'marquee', lang }), join(root, 'store', lang, 'promo-marquee-1400x560.png'), 1400, 560);
  }
}

console.log('[icons]');
for (const size of [16, 32, 48, 128]) {
  shot(mockup('icon.html', { size }), join(root, 'store', 'icons', `icon-${size}.png`), size, size, true);
}
