// HomeLedger — the hand-in program for the household budget site.
// Node 22, standard library only. It takes the site in app/ and the four
// screenshots in screenshots/, copies both into the output directory the
// grader gives it (or $MAKEFUN_OUTPUT_DIR when run by hand), and writes
// /output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads: screenshots, first-load files and bytes, source.
//
// The site itself needs nothing built: app/index.html opens straight in
// desktop Chrome and on a phone, with no network requests at all.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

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

// The scorer's caps for a frontend entry: at most 4 screenshots, each at
// most 256 KiB; app/ at most 993 files and directories and 16 MiB in all;
// the dossier's text budget is 160 KiB. These are the same limits the
// starter shipped with, kept here so a local run refuses what the grader
// would refuse.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
