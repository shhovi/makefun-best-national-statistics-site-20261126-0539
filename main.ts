// Indonesia in Numbers — hand-in program.
//
// The site itself is the plain static folder app/ beside this file. This
// program copies app/ and screenshots/ into the output directory and writes
// dossier.json with the vendored make.fun library, so the dossier the judge
// reads is exactly the one the scorer rebuilds. Node standard library only;
// nothing here touches the network, and two runs write the same bytes.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyFolder(name: string): void {
  const from = join(repoDir, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) {
    cpSync(from, to, { recursive: true });
  }
}

mkdirSync(outputDir, { recursive: true });
copyFolder('app');
copyFolder('screenshots');

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});

writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`hand-in complete: dossier.json (${dossier.length} bytes) in ${outputDir}`);
