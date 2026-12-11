// Render the hand-in screenshots from the real dashboard in out/ with
// headless Chromium at 1440x900. The three frames are composed through
// deep links so each one closes inside the frame: the board cover with
// the full stack, the filter toolbar above the table and all 20 rows of
// page 1 above its pager (#shot=board), the top case file with all nine
// farm steps visible (#shot=detail), and the Model & validation view
// carrying the full per-term tables (#shot=model). A fourth capture —
// the board under an active Farm-now filter — is saved as an extra repo
// file; it is not one of the three submitted frames. Fails if any page
// logs a console error or a frame exceeds 512 KiB after quality stepping.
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
const topSlug = 'stellar-amm'; // best Farm-now case ($77.21/hr), not the top-EV Skip case
const dashUrl = pathToFileURL(join(outDir, 'dashboard', 'index.html')).href;

const frames = [
  { name: '01-board.jpg', url: `${dashUrl}#shot=board`, label: 'board cover, filter toolbar above the table, 20 rows of page 1 above the pager' },
  { name: '02-case-detail.jpg', url: `${dashUrl}#case=${encodeURIComponent(topSlug)}&shot=detail`, label: `case file for ${topSlug}, nine-step plan in frame` },
  { name: '03-model-validation.jpg', url: `${dashUrl}#tab=model&shot=model`, label: 'model & validation — full per-term tables' },
  { name: 'extra-farm-filtered.jpg', url: `${dashUrl}#chip=${encodeURIComponent('Farm now')}&shot=board`, label: 'extra (not a submitted frame): board filtered to Farm now' },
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
    // Quality ladder starts at 72 (round 3): at 85 the three frames pushed
    // dossier.json past token-radar-01's 1,572,864-byte dossier_size cap.
    for (const q of [72, 65, 58, 50, 45]) {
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
