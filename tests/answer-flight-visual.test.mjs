import assert from 'node:assert/strict';
import test from 'node:test';
import { mountFlyingChoiceRunner } from '../src/task-engine.js';

class Element {
  children = [];
  className = '';
  classList = { add: () => {} };
  hidden = false;
  style = { setProperty: () => {} };
  attributes = new Map();

  constructor(tag) {
    this.tag = tag;
  }
  append(child) {
    this.children.push(child);
    child.parent = this;
  }
  replaceChildren(...children) {
    this.children = [];
    for (const child of children) this.append(child);
  }
  setAttribute(name, value) {
    this.attributes.set(name, value);
  }
  querySelector(tag) {
    return this.children.find((child) => child.tag === tag);
  }
  addEventListener(_type, callback) {
    this.click = callback;
  }
  remove() {
    this.parent.children = this.parent.children.filter((child) => child !== this);
  }
}

function fixture(t, put) {
  const values = {
    HTMLElement: Element,
    document: {
      getElementById: () => null,
      createElement: (tag) => new Element(tag),
      head: new Element('head'),
    },
    window: { MausOrbitPictures: { put } },
  };
  for (const [key, value] of Object.entries(values)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous);
      else delete globalThis[key];
    });
  }
  return new Element('div');
}

const choices = [
  { label: 'Erste Lösung', assetId: 'V-A', correct: false },
  { label: 'Zweite Lösung', assetId: 'V-B', correct: true },
];
const settle = () => new Promise((resolve) => setImmediate(resolve));

test('answer graphics become visible together and do not replace the text choice', async (t) => {
  const resolveImages = [];
  const host = fixture(t, (graphic) => {
    const image = new Element('img');
    image.decode = () => new Promise((resolve) => resolveImages.push(resolve));
    graphic.append(image);
  });
  const selected = [];
  const runner = mountFlyingChoiceRunner(host, choices, (choice, _, index) => {
    selected.push([choice.label, index]);
  });
  assert.deepEqual(
    runner.children.map((lane) => lane.className),
    ['flying-choice-lane', 'flying-choice-lane'],
  );
  const labels = runner.children.map((lane) => lane.children[0]);
  const graphics = labels.map((label) => label.children[0]);
  assert.deepEqual(
    graphics.map((node) => node.hidden),
    [true, true],
  );
  runner.children[1].click();
  assert.deepEqual(selected, [['Zweite Lösung', 1]]);
  resolveImages[0]();
  await settle();
  assert.deepEqual(
    graphics.map((node) => node.hidden),
    [true, true],
  );
  resolveImages[1]();
  await settle();
  assert.deepEqual(
    graphics.map((node) => node.hidden),
    [false, false],
  );
  assert.deepEqual(
    labels.map((label) => label.children[1].textContent),
    choices.map((x) => x.label),
  );
});

test('missing or broken image falls back to equally usable text-only lanes', async (t) => {
  let pictureCalls = 0;
  const host = fixture(t, (graphic, id) => {
    pictureCalls++;
    const image = new Element('img');
    image.decode = async () => {
      if (id === 'V-B') throw new Error('Bad image data');
    };
    graphic.append(image);
  });
  const mix = mountFlyingChoiceRunner(host, [choices[0], { label: 'Nur Text' }], () => {});
  assert.equal(pictureCalls, 0);
  assert.equal(mix.children[1].children[0].textContent, 'Nur Text');
  const broken = mountFlyingChoiceRunner(host, choices, () => {});
  await settle();
  assert.equal(pictureCalls, 2);
  assert.deepEqual(
    broken.children.map((lane) => lane.children[0].children.map((child) => child.textContent)),
    [['Erste Lösung'], ['Zweite Lösung']],
  );
});
