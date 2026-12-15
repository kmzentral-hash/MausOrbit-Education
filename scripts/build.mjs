import { createHash } from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { makeModel } from './model.mjs';

const root = new URL('../', import.meta.url);
const file = (name) => new URL(name, root);
const read = (name) => readFile(file(name), 'utf8');
const readText = async (name) => (await read(name)).replace(/^\uFEFF/, '');
const galaxyFlightAsset = await readFile(file('assets/alphabet-racer-galaxy-clean.webp'));
const galaxyFlightDataUrl = `data:image/webp;base64,${galaxyFlightAsset.toString('base64')}`;
const gameSkinFiles = Object.fromEntries(
  await Promise.all(
    [
      ['galaxy', 'assets/alphabet-racer-galaxy-clean.webp'],
      ['ocean', 'assets/alphabet-skins/ocean.webp'],
      ['desert', 'assets/alphabet-skins/desert.webp'],
      ['rainbow', 'assets/alphabet-skins/rainbow.webp'],
      ['candy', 'assets/alphabet-skins/candy.webp'],
    ].map(async ([id, name]) => [id, await readFile(file(name))]),
  ),
);
const gameSkinDataUrls = Object.fromEntries(
  Object.entries(gameSkinFiles).map(([id, image]) => [
    id,
    `data:image/webp;base64,${image.toString('base64')}`,
  ]),
);
const alphabetWorldPreviews = Object.fromEntries(
  Object.entries(gameSkinDataUrls).filter(([id]) => id !== 'galaxy'),
);
const landingHeroArtwork = await readFile(file('assets/mausorbit-landing-galaxy.webp'));
const caveatLicense = await readFile(file('assets/fonts/caveat/OFL.txt'));
const catalogue = JSON.parse(await readText('src/games.json'));
const picturePlan = JSON.parse(await readText('src/education-pictures.json'));
const pictures = Object.fromEntries(
  await Promise.all(
    Object.entries(picturePlan.assets).map(async ([id, entry]) => {
      if (!/^[A-Za-z0-9-]+$/.test(id) || entry.path !== `assets/lern-bilder/${id}.png`)
        throw new Error(`Invalid education picture: ${id}`);
      const bytes = await readFile(file(entry.path));
      if (
        bytes.length < 24 ||
        bytes.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
        createHash('sha256').update(bytes).digest('hex') !== entry.sha256
      )
        throw new Error(`Education picture integrity check failed: ${id}`);
      return [id, `data:image/png;base64,${bytes.toString('base64')}`];
    }),
  ),
);
for (const [game, ids] of Object.entries(picturePlan.games)) {
  if (
    !catalogue.some(({ id }) => id === game) ||
    !Array.isArray(ids) ||
    new Set(ids).size !== ids.length ||
    ids.some((id) => !Object.hasOwn(pictures, id))
  )
    throw new Error(`Invalid education picture mapping: ${game}`);
}
const educationPictures = { pictures, games: picturePlan.games };
const games = await Promise.all(
  catalogue.map(async ({ file: name, ...metadata }) => {
    let html = await readText(encodeURIComponent(name));
    if (name === 'Alphabet Racer.html') {
      const bootstrap = `<script>window.__MAUSORBIT_ASSETS__={galaxyReference:${JSON.stringify(galaxyFlightDataUrl)},worldPreviews:${JSON.stringify(alphabetWorldPreviews)}};</script>`;
      if (!html.includes('</head>')) throw new Error('Alphabet Racer hat keinen Head-Bereich.');
      html = html.replace('</head>', `${bootstrap}\n</head>`);
    }
    return { ...metadata, html };
  }),
);
const panorama = await readFile(file('assets/radkow_lake_1k.hdr'));
const gameSoundtracks = await Promise.all([
  ...[
    ['bouncing-square-bass', 'Bouncing Square Bass.mp3'],
    ['pixel-bounce', 'Pixel Bounce.mp3'],
    ['pixel-dash', 'Pixel Dash.mp3'],
    ['pixel-fun', 'Pixel Fun.mp3'],
  ].map(async ([id, name]) => ({
    id,
    title: name.replace(/\.mp3$/i, ''),
    data: (await readFile(file(`assets/audio/${encodeURIComponent(name)}`))).toString('base64'),
  })),
]);
if (
  createHash('sha256').update(panorama).digest('hex') !==
  '124ff074062a4edb9c504bc77751d52e421c9b0fcb9f5bbc8b715ecf4c0970cd'
) {
  throw new Error('Panorama stimmt nicht mit dem dokumentierten SHA-256 überein.');
}
const model = Buffer.from(await makeModel());
const previews = Object.fromEntries(
  await Promise.all(
    [
      ['galaxy', 'Futuristische Rennstrecke durch den Weltraum-1.png'],
      ['ocean', 'Neonpfad durch die Unterwasserwelt-2.png'],
      ['desert', 'Futuristische Wüstenstrecke bei Sonnenuntergang-3.png'],
      ['rainbow', 'Leuchtende Regenbogen-Rennstrecke über schwebenden Inseln-4.png'],
      ['candy', 'Neon-Candy-Rennstrecke im Schlaraffenland-5.png'],
    ].map(async ([id, name]) => [
      id,
      await readFile(file(`assets/Vorschau%20Skins/${encodeURIComponent(name)}`)),
    ]),
  ),
);
const bundle = await build({
  entryPoints: [fileURLToPath(file('src/app.js'))],
  bundle: true,
  minify: true,
  format: 'iife',
  target: 'es2022',
  write: false,
  legalComments: 'inline',
});
const taskEngineBundle = await build({
  entryPoints: [fileURLToPath(file('src/task-engine.js'))],
  bundle: true,
  minify: true,
  format: 'iife',
  globalName: 'MausOrbitTaskEngine',
  target: 'es2022',
  write: false,
});
const taskEngineScript = `<script id="mausorbit-task-engine">${taskEngineBundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>`;
for (const game of games) {
  if (game.html.includes('id="mausorbit-task-engine"')) continue;
  if (!/<\/head>/i.test(game.html))
    throw new Error(`${game.title} hat keinen Head-Bereich für die Task Engine.`);
  game.html = game.html.replace(/<\/head>/i, `${taskEngineScript}\n</head>`);
}
const payload = (id, value) =>
  `<script type="application/octet-stream" id="${id}">${value.toString('base64')}</script>`;
const shell = await readText('src/shell.html');

function html(css, license) {
  return shell
    .replace('<!--STYLE-->', () => `<style>\n${css}\n</style>`)
    .replace(
      '<!--GAME_DATA-->',
      () =>
        `<script type="application/json" id="game-data">${JSON.stringify(games).replaceAll('<', '\\u003c')}</script>`,
    )
    .replace('<!--EMBEDDED_ASSETS-->', () =>
      [
        payload('world-panorama', panorama),
        payload('world-model', model),
        ...Object.entries(previews).map(([id, image]) => payload(`preview-${id}`, image)),
        payload('landing-hero-art', landingHeroArtwork),
        `<script type="application/json" id="education-pictures">${JSON.stringify(educationPictures)}</script>`,
        payload('caveat-font-license', caveatLicense),
        ...Object.entries(gameSkinFiles).map(([id, image]) => payload(`game-skin-${id}`, image)),
        `<script type="application/json" id="game-soundtracks">${JSON.stringify(gameSoundtracks)}</script>`,
        `<script type="text/plain" id="third-party-license">${license}</script>`,
      ].join('\n'),
    )
    .replace(
      '<!--APP_SCRIPT-->',
      () => `<script>${bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script')}</script>`,
    );
}
const result = html(await readText('src/style.css'), await readText('node_modules/three/LICENSE'));
for (const name of ['index.html', 'dist/index.html']) {
  if (process.argv.includes('--check')) {
    if ((await read(name)) !== result)
      throw new Error(`${name} ist nicht aktuell. npm run build ausführen.`);
  } else {
    await mkdir(file('dist/'), { recursive: true });
    await writeFile(file(name), result);
  }
}
console.log(`index.html · ${Buffer.byteLength(result)} Bytes · ${games.length} Spielprototypen`);
