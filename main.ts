// Lowball, a black-friday-deal-finder-01 entry. This program hands the site in (Node 22, standard library only).
//
// The site is app/: plain static files (index.html, ES modules, one stylesheet) with no build step, and the deals
// held in app/data.js. Each deal links out to its store; nothing it runs, styles or shows loads over the network.
// This program copies app/ and screenshots/ into the output directory and writes dossier.json there with the
// vendored make.fun library, which must stay byte-for-byte as shipped.
//
// Run it:   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (In the grader the output directory is /output.)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The scorer's caps: only text_max_bytes shapes the dossier's bytes. The rest refuse what the scorer refuses:
// over 4 screenshots, one over 256 KiB, or app/ over 993 files and directories or 16 MiB.
try {
  writeFileSync(
    join(out, 'dossier.json'),
    buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
  );
} catch (err) {
  // Say what to fix (usually: take 3 or 4 screenshots, listed in shots.json, into screenshots/) and fail the run.
  console.error(`dossier.json was not written: ${err instanceof Error ? err.message : String(err)}`);
  console.error('Put 3 or 4 PNG or JPEG screenshots of the site in screenshots/ (see shots.json), then run again.');
  process.exitCode = 1;
}
