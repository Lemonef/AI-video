// Gate for the ep02 card polish: every red circle / green tick that marks a card label starts only once
// that label (or map pin) is fully on screen, and finishes drawing before its shot ends.
// Timing comes from the real layout modules (bundled with esbuild) and, for split cards that have no
// layout module, from the constants in cards.tsx itself, so nothing here restates a frame count.
// Run after: python tools/ink/ep02_full_shots.py --draft
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {buildSync} from 'esbuild';

const ROOT = new URL('../../', import.meta.url);
const read = (p) => readFileSync(new URL(p, ROOT), 'utf8');
const FULL = 'engine/ink/parts/shots_ep02full/full.json';
const TIMELINE = 'videos/pastly-life/02-blackbeard-ink/assets/full-hybrid/timeline.json';
const LAYOUTS = 'engine/ink/parts/layouts/';
const CARDS = 'engine/ink/parts/cards.tsx';
const ELEMENTS = 'engine/ink/parts/elements.tsx';
const HOLD = 10; // contract: a finished label or mark stays fully on screen >= 1/3 s (30 fps) before the cut

// Card kind and its marks per card shot, keyed 'beatId:shotIndex' (timeline.json) so phrase-snapped cuts
// can move a shot's f0 without breaking the pin; pinned from the post-plate-wire build (75a2cdd) so a fix
// retimes marks instead of dropping or moving them. One planned change: the b1 hook card at f0 46 is too
// short (45 frames) for a transform, so it becomes a split with the same two sides and the same circle.
// min2 pass 2026-11-29 (Zen: no plate reuse, fewer cards, ~4-5 real photos): b10:1 split -> hero card, b15:0 map -> Spotswood portrait.
// min3 pass 2026-11-29: b23:1 split -> m2g stranded-crew plate; b22:2 flow -> transform (keeps min3 at 2 split/transform).
// min5 fix 2026-11-29 (e1d3209): b34:0 repeat Moseley map -> sandbar transform card, pinned here.
// min7-min10 pass 2026-11-30 (split-card lint: >= 2 split/transform per minute): b61:2 caption -> transform (min7);
// b82:1 GUILTY/PARDONED transform + b85:2 loot/promotion split (min9, after the min9b plates replaced two cards).
const PINNED = {'b61:2':'transform circle@1440', 'b82:1':'transform circle@1440', 'b85:2':'split circle@1440','b3:1':'split circle@1440', 'b34:0':'transform circle@1440', 'b9:0':'transform circle@1440', 'b12:1':'transform circle@1440', 'b13:1':'split circle@1440', 'b20:1':'transform circle@1440', 'b22:2':'transform circle@1440', 'b26:3':'split circle@1440', 'b27:1':'transform circle@1440', 'b38:0':'split circle@1440', 'b41:1':'transform circle@1440', 'b44:1':'split circle@1440', 'b47:1':'transform circle@1440', 'b54:0':'transform circle@1440', 'b58:1':'transform circle@480', 'b63:0':'split circle@1440', 'b67:0':'scale circle@960', 'b69:1':'map tick@310', 'b70:0':'split circle@480', 'b74:0':'transform circle@1440', 'b75:0':'split circle@1440', 'b86:1':'transform circle@1440'};

const load = async (file) => {
  const out = buildSync({entryPoints: [fileURLToPath(new URL(LAYOUTS + file, ROOT))], bundle: true, format: 'esm',
    platform: 'node', write: false, logLevel: 'silent'});
  return import(`data:text/javascript;base64,${Buffer.from(out.outputFiles[0].text).toString('base64')}`);
};
const constIn = (src, name) => {
  const m = src.match(new RegExp(`const ${name} = (\\d+);`));
  assert.ok(m, `${name} not found as a numeric const`);
  return Number(m[1]);
};
// draw length of a mark, read from its element (progress(f, 0, N))
const drawFrames = (src, comp) => {
  const m = src.match(new RegExp(`export const ${comp}[^\\n]*progress\\(f, 0, (\\d+)\\)`));
  assert.ok(m, `${comp} draw length not found in ${ELEMENTS}`);
  return Number(m[1]);
};

test('every card finishes inside its shot; every circle/tick starts after the label it marks is fully visible, and ends inside its shot', async () => {
  const {transformLayout, A_X} = await load('transformLayout.ts');
  const {scaleLayout, CX} = await load('scaleLayout.ts');
  const {mapLayout, PIN_POP, PIN_LABEL_FADE} = await load('mapLayout.ts');
  const cards = read(CARDS), elements = read(ELEMENTS);
  const POP = constIn(cards, 'POP_FRAMES'), FADE = constIn(cards, 'LABEL_FADE');
  const DRAW = {circle: drawFrames(elements, 'CircleElement'), tick: drawFrames(elements, 'TickElement')};
  const shots = JSON.parse(read(FULL)).shots;
  const slotOf = {};
  for (const b of JSON.parse(read(TIMELINE)).beats) b.shots.forEach((x, i) => { slotOf[x.start] = `${b.id}:${i}`; });
  const bad = [];
  let marks = 0, cardCount = 0;
  for (const sh of shots) {
    const card = sh.els.find((e) => ['split', 'transform', 'scale', 'map'].includes(e.t));
    const got = card ? [card.t, ...sh.els.filter((e) => e.t === 'circle' || e.t === 'tick').map((e) => `${e.t}@${e.x}`)].join(' ') : undefined;
    const key = slotOf[sh.f0];
    if (got !== PINNED[key]) bad.push(`f0 ${sh.f0} (${key}): card+marks ${got} (pinned ${PINNED[key]})`);
    if (card) {
      cardCount++;
      const end = card.t === 'split' ? card.at + card.step + POP + FADE
        : (card.t === 'transform' ? transformLayout : card.t === 'scale' ? scaleLayout : mapLayout)(card).end;
      if (end + HOLD > sh.f1) bad.push(`f0 ${sh.f0} ${card.t}: card finishes at ${end}, shot ends ${sh.f1} (needs ${HOLD} frames on screen)`);
    }
    for (const m of sh.els.filter((e) => e.t === 'circle' || e.t === 'tick')) {
      marks++;
      assert.ok(card, `f0 ${sh.f0}: ${m.t} with no card to mark`);
      const left = m.x < CX; // marks sit over the left (a) or right (b) half, or centred (scale caption)
      let ready;
      if (card.t === 'split') ready = card.at + (left ? 0 : 1) * card.step + POP + FADE;
      else if (card.t === 'transform') { const L = transformLayout(card); ready = (m.x === A_X ? L.aLabelAt : L.bLabelAt) + FADE; }
      else if (card.t === 'scale') { const L = scaleLayout(card); ready = m.x === CX ? L.labelEnd : (left ? L.leftLabelEnd : L.rightLabelEnd); }
      else { const L = mapLayout(card); ready = L.toPinAt + Math.max(PIN_POP, PIN_LABEL_FADE); }
      assert.ok(Number.isFinite(ready), `f0 ${sh.f0}: no ready frame for ${card.t}`);
      if (m.at < ready) bad.push(`f0 ${sh.f0} ${card.t} ${m.t}@${m.at} x=${m.x}: label fully visible only at ${ready}`);
      if (m.at + DRAW[m.t] + HOLD > sh.f1) bad.push(`f0 ${sh.f0} ${card.t} ${m.t}@${m.at}: drawn by ${m.at + DRAW[m.t]}, shot ends ${sh.f1} (needs ${HOLD} frames on screen)`);
    }
  }
  assert.equal(cardCount, Object.keys(PINNED).length, 'card shot count changed (card slots must stay as pinned)');
  assert.ok(marks > 0 && cardCount > 0, 'no cards or marks found in full.json');
  assert.deepEqual(bad, [], `${bad.length} early or clipped marks:\n${bad.join('\n')}`);
});
