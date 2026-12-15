import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { makeLandscape, disposeLandscape, animateLandscape, worlds } from '../src/worlds.js';
import { makeModel } from '../scripts/model.mjs';
import {
  createSeededRandom,
  shuffle,
  buildArithmeticSequence,
  makeDistractors,
  selectTasks,
  validateTask,
} from '../src/task-engine.js';
import { containsSearchText } from '../src/accessibility-utils.js';

test('five world presets contain distinct three-dimensional layouts', () => {
  const layouts = Object.keys(worlds).map((id) => {
    const group = makeLandscape(id);
    assert.ok(group.children.every((mesh) => mesh.isMesh));
    const signature = group.children.map((mesh) => [mesh.geometry.type, ...mesh.position]);
    disposeLandscape(group);
    return JSON.stringify(signature);
  });
  assert.equal(new Set(layouts).size, 5);
});

test('all animated worlds return to their resting pose when reduced motion is enabled', () => {
  for (const id of Object.keys(worlds)) {
    const landscape = makeLandscape(id);
    const motionItems = landscape.userData.mausorbitMotion;
    assert.ok(motionItems.length > 0, `${id} has no animated scenery`);
    const resting = motionItems.map((item) => [item.baseY, item.baseRotationY, item.baseRotationZ]);
    animateLandscape(landscape, 2, false);
    assert.ok(
      motionItems.some((item, index) =>
        [item.mesh.position.y, item.mesh.rotation.y, item.mesh.rotation.z].some(
          (value, axis) => Math.abs(value - resting[index][axis]) > 1e-5,
        ),
      ),
      `${id} did not animate`,
    );
    animateLandscape(landscape, 2, true);
    motionItems.forEach((item, index) => {
      assert.deepEqual(
        [item.mesh.position.y, item.mesh.rotation.y, item.mesh.rotation.z],
        resting[index],
      );
    });
    disposeLandscape(landscape);
  }
});

test('generated learning crystal is a glTF 2.0 binary', async () => {
  const binary = Buffer.from(await makeModel());
  assert.equal(binary.toString('ascii', 0, 4), 'glTF');
  assert.equal(binary.readUInt32LE(4), 2);
  assert.equal(binary.readUInt32LE(8), binary.length);
  assert.equal(binary.readUInt32LE(16), 0x4e4f534a);
  const model = JSON.parse(binary.toString('utf8', 20, 20 + binary.readUInt32LE(12)));
  assert.equal(model.meshes.length, 1);
  assert.ok(model.buffers.every((buffer) => !buffer.uri));
});

test('every game in the catalogue has a unique key and a standalone source document', async () => {
  const root = new URL('../', import.meta.url);
  const catalogue = JSON.parse(await readFile(new URL('src/games.json', root), 'utf8'));
  assert.equal(catalogue.length, 17);
  assert.equal(new Set(catalogue.map((game) => game.id)).size, catalogue.length);
  for (const { file } of catalogue) {
    const source = await readFile(new URL(encodeURIComponent(file), root), 'utf8');
    assert.match(source, /<!doctype html>/i);
    assert.match(source, /<title>[^<]+<\/title>/);
  }
});

test('the offline World Explorer source embeds unique Natural Earth country targets', async () => {
  const root = new URL('../', import.meta.url);
  const map = JSON.parse(await readFile(new URL('assets/world-countries-110m.json', root), 'utf8'));
  const source = await readFile(new URL('world-explorer.html', root), 'utf8');
  const embedded = source.match(
    /<script id="world-country-data" type="application\/json">([\s\S]*?)<\/script>/,
  );
  assert.ok(embedded, 'World Explorer must carry its map data offline');
  assert.equal(embedded[1], JSON.stringify(map));
  assert.equal(map.features.length, 177);
  const ids = map.features.map((feature, index) =>
    feature.properties.iso_a3 && feature.properties.iso_a3 !== '-99'
      ? feature.properties.iso_a3
      : `country-${index}`,
  );
  assert.equal(new Set(ids).size, map.features.length);
  assert.ok(
    map.features.every(
      (feature) =>
        feature.properties.name &&
        feature.geometry &&
        ['Polygon', 'MultiPolygon'].includes(feature.geometry.type),
    ),
  );
});

test('short quiz sources have unique prompts, four choices, and an in-range answer key', async () => {
  const root = new URL('../', import.meta.url);
  const sources = [
    ['geometry-galaxy.html', 50],
    ['money-galaxy.html', 50],
    ['time-explorer.html', 50],
    ['body-explorer.html', 50],
    ['junior-science-lab.html', 50],
    ['ocean-explorer.html', 50],
    ['space-explorer.html', 50],
    ['tierdetektiv.html', 50],
    ['leseabenteuer.html', 50],
  ];
  for (const [file, count] of sources) {
    const source = await readFile(new URL(encodeURIComponent(file), root), 'utf8');
    const match = source.match(/const QUESTIONS\s*=\s*(\[[^\n]*\]);/);
    assert.ok(match, `${file} has a parseable question bank`);
    const questions = JSON.parse(match[1]);
    assert.equal(questions.length, count, `${file} inventory count`);
    assert.equal(
      new Set(questions.map((question) => question.q)).size,
      questions.length,
      `${file} duplicate prompts`,
    );
    assert.ok(
      questions.every(
        (question) =>
          question.q &&
          question.opts?.length === 4 &&
          Number.isInteger(question.ans) &&
          question.ans >= 0 &&
          question.ans < question.opts.length,
      ),
      `${file} answer schema`,
    );
  }
});

test('Feelings Island keeps reflective choices non-graded and uses only the selected grade', async () => {
  const source = await readFile(
    new URL('insel-der-gefuehle.html', new URL('../', import.meta.url)),
    'utf8',
  );
  const ids = [...source.matchAll(/\{id:'([^']+)',grade:\d,q:/g)].map((match) => match[1]);
  assert.equal(ids.length, 52);
  assert.equal(new Set(ids).size, 52);
  assert.match(source, /window\.__MAUSORBIT_GAME_SETUP__\?\.setting/);
  for (const grade of [1, 2, 3, 4]) {
    assert.equal(ids.filter((id) => id.startsWith(`g${grade}-`)).length, 13);
  }
  assert.match(source, /filter\(item=>item\.grade===learnerGrade\)/);
  assert.match(source, /shuffle\(profileSituations\)\.slice\(0,\s*requestedRounds\)/);
  assert.doesNotMatch(source, /otherSituations/);
  assert.doesNotMatch(source, /Richtig!\s*\+|Falsch!\s*-|wrong-answer/i);
});

test('all game sources leave browser zoom enabled for accessibility', async () => {
  const root = new URL('../', import.meta.url);
  const catalogue = JSON.parse(await readFile(new URL('src/games.json', root), 'utf8'));
  for (const { file } of catalogue) {
    const source = await readFile(new URL(encodeURIComponent(file), root), 'utf8');
    assert.match(
      source,
      /<meta name="viewport"[^>]*initial-scale=1\.0/i,
      `${file} has viewport scaling`,
    );
    assert.doesNotMatch(
      source,
      /user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:\.0+)?/i,
      `${file} must not disable zoom`,
    );
  }
});

test('shared task engine is deterministic and keeps arithmetic within the selected range', () => {
  assert.deepEqual(
    shuffle([1, 2, 3, 4], createSeededRandom(17)),
    shuffle([1, 2, 3, 4], createSeededRandom(17)),
  );
  for (let grade = 1; grade <= 4; grade++) {
    const maxValue = [20, 100, 1000, 10000][grade - 1];
    const sequence = buildArithmeticSequence({
      start: 1,
      length: 40,
      mode: { type: 'step', step: 1 },
      maxValue,
    });
    assert.ok(sequence.length > 0);
    assert.ok(
      sequence.every((value) => Number.isInteger(value) && value >= 0 && value <= maxValue),
    );
  }
  for (let seed = 0; seed < 1000; seed++) {
    const distractors = makeDistractors(12, {
      count: 4,
      min: 0,
      max: 20,
      random: createSeededRandom(seed),
    });
    assert.equal(new Set(distractors).size, distractors.length);
    assert.ok(distractors.every((value) => value >= 0 && value <= 20 && value !== 12));
  }
  assert.deepEqual(
    buildArithmeticSequence({
      start: 20,
      length: 5,
      mode: { type: 'step', step: 1 },
      maxValue: 20,
    }),
    [20],
  );
  assert.deepEqual(
    buildArithmeticSequence({ start: 12, length: 5, mode: { type: 'div2' }, maxValue: 20 }),
    [12, 6, 3],
  );
  assert.deepEqual(
    buildArithmeticSequence({ start: 10, length: 5, mode: { type: 'div2' }, maxValue: 20 }),
    [10, 5],
  );
  const sparse = makeDistractors(500_000_000, {
    count: 6,
    min: 0,
    max: 1_000_000_000,
    random: createSeededRandom(29),
  });
  assert.equal(sparse.length, 6);
  assert.equal(new Set(sparse).size, 6);
  assert.ok(
    sparse.every(
      (value) =>
        Number.isSafeInteger(value) &&
        value >= 0 &&
        value <= 1_000_000_000 &&
        value !== 500_000_000,
    ),
  );
});

test('curriculum selector requires an explicit matching grade and task validation rejects false verification', () => {
  const task = {
    id: 'a',
    subject: 'Mathematik',
    competency: 'Zahlen',
    topic: 'Zahlraum',
    grades: [2],
    prompt: '12 + 3',
    reviewStatus: 'draft',
    sources: [],
    answers: [{ correct: true }, { correct: false }],
    answerPolicy: 'single',
  };
  assert.deepEqual(selectTasks([task], { grade: 1 }), []);
  assert.deepEqual(
    selectTasks([task], { grade: 2 }).map((item) => item.id),
    ['a'],
  );
  assert.deepEqual(validateTask(task), []);
  assert.ok(
    validateTask({ ...task, reviewStatus: 'verified' }).some((error) =>
      error.includes('verified tasks require'),
    ),
  );
});

test('geometry wording removes the rectangle ambiguity and names polygons correctly', async () => {
  const source = await readFile(
    new URL('geometry-galaxy.html', new URL('../', import.meta.url)),
    'utf8',
  );
  const match = source.match(/const QUESTIONS\s*=\s*(\[[^\n]*\]);/);
  assert.ok(match);
  const questions = JSON.parse(match[1]);
  assert.ok(
    questions.some(
      (question) =>
        question.q ===
        'Welche Figur hat vier rechte Winkel und zwei längere sowie zwei kürzere, jeweils gegenüberliegende Seiten?',
    ),
  );
  assert.ok(questions.some((question) => question.q === 'Wie viele Seiten hat ein Dreieck?'));
  assert.ok(questions.some((question) => question.q === 'Wie viele Ecken hat ein Viereck?'));
  assert.ok(!questions.some((question) => /\b(dreieck|viereck)\b/.test(question.q)));
});

test('game search matches umlauts and common German transliterations', () => {
  for (const query of ['worter', 'wörter', 'woerter'])
    assert.equal(containsSearchText('Wörter Racer', query), true, query);
  assert.equal(containsSearchText('Wörter Racer', 'mathe'), false);
});

test('setup choices survive class changes and launcher dialogs preserve the isolated frame contract', async () => {
  const root = new URL('../', import.meta.url);
  const app = await readFile(new URL('src/app.js', root), 'utf8');
  const shell = await readFile(new URL('src/shell.html', root), 'utf8');
  assert.match(app, /manualGameSetup\.get\(game\.id\)/);
  assert.match(app, /manualGameSetup\.set\(pendingGameLaunch\.game\.id/);
  assert.match(app, /iframe\.setAttribute\('sandbox', 'allow-scripts'\)/);
  assert.doesNotMatch(app, /allow-same-origin/);
  assert.match(
    app,
    /event\.source === activeIframe\?\.contentWindow && event\.data\?\.type === 'mausorbit-escape'/,
  );
  assert.match(app, /function trapModalFocus/);
  assert.match(shell, /id="launcherCloseBtn"[^>]*>✕ Zurück zur Bibliothek/);
  assert.match(shell, /role="dialog" aria-modal="true"[^>]* inert/);
});

test('source package explicitly keeps font licensing and blocks internal artifacts', async () => {
  const packageScript = await readFile(
    new URL('scripts/package.py', new URL('../', import.meta.url)),
    'utf8',
  );
  assert.match(packageScript, /assets\/fonts\/caveat\/Caveat-Regular\.ttf/);
  assert.match(packageScript, /assets\/fonts\/caveat\/Caveat-Bold\.ttf/);
  assert.match(packageScript, /assets\/fonts\/caveat\/OFL\.txt/);
  assert.match(packageScript, /node_modules.*checkpoints/);
  assert.match(packageScript, /nested archive/);
  assert.match(packageScript, /copyfile\(target, dist \/ target\.name\)/);
  assert.match(packageScript, /hashlib\.sha256\(\)/);
  assert.match(packageScript, /\.sha256/);
});

test('quiz games render answer flight while reflection and map controls stay available', async () => {
  const root = new URL('../', import.meta.url);
  const runnerGames = [
    'body-explorer.html',
    'english-galaxy.html',
    'geometry-galaxy.html',
    'junior-science-lab.html',
    'leseabenteuer.html',
    'money-galaxy.html',
    'ocean-explorer.html',
    'space-explorer.html',
    'tierdetektiv.html',
    'time-explorer.html',
  ];
  for (const game of runnerGames) {
    const source = await readFile(new URL(encodeURIComponent(game), root), 'utf8');
    assert.match(source, /mountFlyingChoiceRunner/, `${game} has no flying answer runner`);
  }
  const feelings = await readFile(new URL('insel-der-gefuehle.html', root), 'utf8');
  const world = await readFile(new URL('world-explorer.html', root), 'utf8');
  assert.match(feelings, /mountFlyingChoiceRunner/);
  assert.match(feelings, /cur.choices.map\(label/);
  assert.doesNotMatch(feelings, /cur.choices.map[^\n]*correct/);
  assert.match(world, /mountFlyingChoiceRunner/);
  assert.match(world, /countryGuessSelect/);
  assert.match(world, /worldGlobe/);
});

test('learning images have local names, provenance and only approved game mappings', async () => {
  const root = new URL('../', import.meta.url);
  const plan = JSON.parse(await readFile(new URL('src/education-pictures.json', root), 'utf8'));
  const allGames = JSON.parse(await readFile(new URL('src/games.json', root), 'utf8'));
  const gameIds = new Set(allGames.map(({ id }) => id));
  const images = Object.entries(plan.assets);
  assert.equal(images.length + Object.keys(plan.withheld).length, 64);
  for (const [id, entry] of images) {
    assert.equal(entry.path, `assets/lern-bilder/${id}.png`);
    const bytes = await readFile(new URL(entry.path, root));
    assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a');
    assert.match(entry.sha256, /^[0-9a-f]{64}$/);
    if (entry.license === 'CC0-1.0') assert.ok(entry.sources.length > 0);
    else assert.match(entry.license, /KI-erzeugt/);
  }
  for (const [game, ids] of Object.entries(plan.games)) {
    assert.ok(gameIds.has(game));
    assert.equal(ids.length, new Set(ids).size);
    for (const id of ids) {
      assert.ok(Object.hasOwn(plan.assets, id));
      assert.ok(!Object.hasOwn(plan.withheld, id));
    }
  }
  for (const id of ['space-explorer', 'mathematik-racer', 'geometry-galaxy'])
    assert.ok(!Object.hasOwn(plan.games, id));
});

test('the sea otter uses a stone; a square has no equivalent distractor', async () => {
  const root = new URL('../', import.meta.url);
  const parse = async (name) => {
    const source = await readFile(new URL(name, root), 'utf8');
    return JSON.parse(source.match(/const QUESTIONS = (\[.*?\]);/)[1]);
  };
  const animals = await parse('ocean-explorer.html');
  assert.ok(!animals.some(({ q }) => q.includes('kräftigen Schnabel')));
  const otter = animals.find(({ q }) => q.includes('einen Stein benutzen'));
  assert.ok(otter);
  assert.equal(otter.opts[otter.ans], 'Der Seeotter');
  const shapes = await parse('geometry-galaxy.html');
  const square = shapes.find(({ q }) =>
    q.includes('vier gleich lange Seiten und vier rechte Winkel'),
  );
  assert.equal(square.opts[square.ans], 'Quadrat');
  assert.ok(!square.opts.includes('Rechteck'));
});
