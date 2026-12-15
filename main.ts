// Dua Senja di Dermaga — spot-the-difference entry hand-in (Node 22+, stdlib only).
// Copies game/ and screenshots/ beside this file into MAKEFUN_OUTPUT_DIR (or /output
// in the grader) and writes dossier.json with the vendored make.fun library.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail loudly before copying if the hand-in is incomplete: the game page and
// 3-4 screenshots must sit beside this file (the dossier caps check the rest).
const shotCount = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((n) => /\.(png|jpe?g)$/i.test(n)).length
  : 0;
if (!existsSync(join(here, 'game', 'index.html')) || shotCount < 3 || shotCount > 4) {
  console.error('incomplete entry: need game/index.html and 3-4 screenshots, found ' + shotCount);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

try {
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log('dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) console.error('dossier refused: ' + err.message);
  else throw err;
  process.exitCode = 1;
}
