import assert from 'node:assert/strict';
import { test } from 'node:test';
import { initSearchResults } from '../src/components/search-results/search-results-controller.ts';
import { initSearchBar } from '../src/components/search-bar/search-bar.ts';

class ElementStub extends EventTarget {
  hidden = false;
  value = '';
  innerHTML = '';
  textContent = '';
  classList = { toggle() {} };
  children = new Map();

  querySelector(selector) { return this.children.get(selector) ?? null; }
  toggleAttribute(name, enabled) { this[name] = enabled; }
  focus() {}
}

function setup(t) {
  const doc = new ElementStub();
  doc.title = 'Búsqueda';
  const bar = new ElementStub();
  const root = new ElementStub();
  const input = new ElementStub();
  const clear = new ElementStub();
  doc.children.set('.search-results', root);
  doc.children.set('[data-search-bar]', bar);
  bar.children.set('input', input);
  bar.children.set('[data-search-clear]', clear);
  for (const name of ['guide', 'empty', 'term', 'list', 'pagination', 'status']) {
    const selector = `[data-search-${name}]`;
    const node = new ElementStub();
    node.hidden = ['empty', 'list', 'pagination'].includes(name);
    doc.children.set(selector, node);
    root.children.set(selector, node);
  }
  const state = { index: 2 };
  const location = new URL('https://example.test/search?q=arquitectura&ref=nav#contenido');
  const history = { state, replaceState(nextState, _, url) {
    this.state = nextState;
    location.href = new URL(url, location).href;
  } };
  const originalDocument = globalThis.document;
  const originalWindow = globalThis.window;
  globalThis.document = doc;
  globalThis.window = { location, history };
  t.after(() => {
    globalThis.document = originalDocument;
    globalThis.window = originalWindow;
  });
  initSearchBar(() => {}, bar, location);
  return { doc, location, history, state, input, clear, node: (name) => doc.querySelector(`[data-search-${name}]`) };
}

const entry = {
  id: 'arquitectura', title: 'Arquitectura', description: '', tags: [],
  body: '', date: '2026-01-01', img: '', readtime: 1, author: '',
};

test('la X de la barra limpia los resultados y el término de la URL', async (t) => {
  const ui = setup(t);
  initSearchResults(async () => [entry]);
  await Promise.resolve();
  assert.equal(ui.node('list').hidden, false);
  assert.match(ui.node('list').innerHTML, /href="\/posts\/arquitectura"/);

  ui.clear.dispatchEvent(new Event('click'));

  assert.equal(ui.input.value, '');
  assert.equal(ui.location.search, '?ref=nav');
  assert.equal(ui.location.hash, '#contenido');
  assert.equal(ui.history.state, ui.state);
  assert.equal(ui.doc.title, 'Búsqueda');
  assert.equal(ui.node('guide').hidden, false);
  assert.equal(ui.node('list').hidden, true);
  assert.equal(ui.node('status').textContent, '');
});

test('limpiar mientras carga el índice deja visible la guía', async (t) => {
  const ui = setup(t);
  const index = Promise.withResolvers();
  initSearchResults(() => index.promise);

  ui.clear.dispatchEvent(new Event('click'));
  index.resolve([entry]);
  await index.promise;

  assert.equal(ui.node('guide').hidden, false);
  assert.equal(ui.node('list').hidden, true);
  assert.equal(ui.node('status').textContent, '');
});
