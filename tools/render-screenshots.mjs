// Render the three hand-in screenshots from the real dashboard in out/ with
// headless Chromium at 1440x900: the board cover, the top case file, and the
// board under an active Farm-now filter. Fails if any page logs a console
// error or a frame exceeds 512 KiB after quality stepping.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { launchChrome, openPage } from './cdp.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const repo = join(here, '..');
const outDir = process.argv[2] ?? join(repo, 'out');
const shotsDir = process.argv[3] ?? join(repo, 'screenshots');
const MAX_BYTES = 512 * 1024;

const board = JSON.parse(readFileSync(join(outDir, 'board.json'), 'utf8'));
const topSlug = board.rows[0].slug;
const dashUrl = pathToFileURL(join(outDir, 'dashboard', 'index.html')).href;

const frames = [
  { name: '01-board.jpg', url: dashUrl, label: 'board cover' },
  { name: '02-case-detail.jpg', url: `${dashUrl}#case=${encodeURIComponent(topSlug)}`, label: `case file for ${topSlug}` },
  { name: '03-farm-now-filter.jpg', url: `${dashUrl}#chip=${encodeURIComponent('Farm now')}`, label: 'board filtered to Farm now' },
];

mkdirSync(shotsDir, { recursive: true });
const { cdp, proc } = await launchChrome();
let failed = false;
try {
  for (const frame of frames) {
    // A fresh page per frame: same-document hash navigations do not reload,
    // and the dashboard reads its deep link only at init.
    const page = await openPage(cdp);
    await page.navigate(frame.url);
    await page.evaluate('window.scrollTo(0, 0)');
    if (page.errors.length > 0) {
      console.error(`FAIL ${frame.name}: ${page.errors.length} console error(s): ${page.errors.join(' | ')}`);
      failed = true;
      continue;
    }
    let buf = null;
    for (const q of [85, 75, 65, 55, 45]) {
      buf = await page.screenshotJpeg(q);
      if (buf.length <= MAX_BYTES) break;
    }
    if (buf === null || buf.length > MAX_BYTES) {
      console.error(`FAIL ${frame.name}: still ${buf?.length ?? 0} bytes after quality stepping`);
      failed = true;
      continue;
    }
    writeFileSync(join(shotsDir, frame.name), buf);
    console.log(`ok ${frame.name} (${frame.label}): ${buf.length} bytes`);
  }
} finally {
  proc.kill('SIGKILL');
}
if (failed || frames.some((f) => !existsSync(join(shotsDir, f.name)))) process.exit(1);
console.log('screenshots rendered with 0 console errors');
