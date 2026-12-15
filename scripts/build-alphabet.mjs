import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import path from 'node:path';

const assetPath = 'assets/alphabet-racer-galaxy-clean.webp';
const asset = await readFile(assetPath);
const worldPreviewPaths = {
  ocean: 'assets/alphabet-skins/ocean.webp',
  desert: 'assets/alphabet-skins/desert.webp',
  rainbow: 'assets/alphabet-skins/rainbow.webp',
  candy: 'assets/alphabet-skins/candy.webp',
};
const worldPreviews = Object.fromEntries(
  await Promise.all(
    Object.entries(worldPreviewPaths).map(async ([id, name]) => [
      id,
      `data:image/webp;base64,${(await readFile(name)).toString('base64')}`,
    ]),
  ),
);
const marker =
  "  const GALAXY_REFERENCE_URL = window.__MAUSORBIT_ASSETS__?.galaxyReference\n    || new URL('./assets/alphabet-racer-galaxy-clean.webp', document.baseURI).href;";
const game = await readFile('Alphabet Racer.html', 'utf8');
if (!game.includes(marker)) throw new Error('Galaxy asset interface missing');
const data = `data:image/webp;base64,${asset.toString('base64')}`;
const payload = `<!doctype html><meta charset="utf-8"><script>window.__MAUSORBIT_ASSETS__ = { galaxyReference: '${data}', worldPreviews: ${JSON.stringify(worldPreviews)} };</script>\n`;
const document = payload + game;
const target = 'dist/alphabet-racer.html';
await mkdir(path.dirname(target), { recursive: true });
if (process.argv.includes('--check')) {
  if ((await readFile(target, 'utf8')) !== document)
    throw new Error('Standalone game out of date.');
} else {
  await writeFile(target, document);
}
console.log(
  `Built offline game ${Buffer.byteLength(document)} bytes, asset SHA-256 ${createHash('sha256').update(asset).digest('hex')}`,
);
