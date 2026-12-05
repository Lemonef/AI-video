// Run the engine's own layout functions over every element of a part JSON, so a gate fails on exactly what the
// renderer would throw on (python gates cannot see TS layout validation; cardtest T5 grid cols=10 slipped through).
// Usage: node tests/ink/validate_part.mjs <part.json> [...]   -> exit 1 + one line per bad element.
import {build} from 'esbuild';
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const LAYOUTS = path.join(ROOT, 'engine/ink/parts/layouts');
// element type -> [module, export]; add a row when the engine gains a layout function.
const BY_TYPE = {
  grid: ['gridLayout', 'gridLayout'], doc: ['docLayout', 'docLayout'], map: ['mapLayout', 'mapLayout'],
  ring: ['ringLayout', 'ringLayout'], scale: ['scaleLayout', 'scaleLayout'], transform: ['transformLayout', 'transformLayout'],
};

const entry = Object.entries(BY_TYPE)
  .map(([t, [mod, fn]]) => `export {${fn} as ${t}} from ${JSON.stringify(path.join(LAYOUTS, mod).replace(/\\/g, '/'))};`)
  .join('\n');
const out = await build({stdin: {contents: entry, resolveDir: LAYOUTS, loader: 'ts'}, bundle: true, write: false,
  format: 'esm', platform: 'node', logLevel: 'silent', external: ['react', 'remotion'],
  // layouts never need font bytes; font files imported for the renderer load as empty modules here
  loader: {'.ttf': 'empty', '.otf': 'empty', '.woff': 'empty', '.woff2': 'empty'}});
// bundle lands under node_modules so its external imports (remotion, react) resolve from the repo
const CACHE = path.join(ROOT, 'node_modules/.cache/validate_part');
mkdirSync(CACHE, {recursive: true});
const BUNDLE = path.join(CACHE, 'layouts.mjs');
writeFileSync(BUNDLE, out.outputFiles[0].text);
const layouts = await import(pathToFileURL(BUNDLE).href);

const errors = [];
for (const file of process.argv.slice(2)) {
  const part = JSON.parse(readFileSync(file, 'utf8'));
  part.shots.forEach((shot, k) => shot.els.forEach((el, j) => {
    const fn = layouts[el.t];
    if (!fn) return;
    try { fn(el); } catch (e) { errors.push(`${path.basename(file)} shot ${k + 1} el ${j} (${el.t}): ${e.message}`); }
  }));
}
if (errors.length) { console.error('FAIL layout\n  ' + errors.join('\n  ')); process.exit(1); }
console.log('OK layout: every layout element passes the engine layout functions');
