// HomeLedger — hand-in program for the best-household-budget-site bounty
// (Node 22, standard library only).
//
// The entry itself is the static site in app/: plain HTML, CSS and ES
// modules that a browser opens at app/index.html with no build step and
// no network. This program's one job is to hand that site in the way the
// scorer expects: copy app/ and screenshots/ into the output directory,
// then write dossier.json there with the kit's vendored library
// (vendor/makefun-frontend.ts, left byte for byte as the kit shipped it,
// because the scorer rebuilds the dossier with its own copy and compares).
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Preview the site itself with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsIn = join(repoRoot, 'screenshots');
const shotsOut = join(outputDir, 'screenshots');
mkdirSync(shotsOut, { recursive: true });
if (existsSync(shotsIn)) {
  cpSync(shotsIn, shotsOut, { recursive: true });
}

// The caps below are the scorer's own (see the kit's gate description):
// at most 4 screenshots of 256 KiB each, at most 993 files and 16 MiB
// under app/, and the dossier text capped at 163,840 bytes. Passing them
// to buildDossier makes a local run fail the same way the grader's would.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
