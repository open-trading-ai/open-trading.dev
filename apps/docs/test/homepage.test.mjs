import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const readPage = (path) =>
  readFileSync(new URL(`../dist/${path}`, import.meta.url), 'utf8');

test('the normalized homepage route renders the custom welcome, not the stock hero', () => {
  const html = readPage('index.html');
  const welcome = html.match(
    /<header\b[^>]*class="docs-welcome"[^>]*>([\s\S]*?)<\/header>/,
  )?.[1];

  assert.ok(welcome, 'The custom welcome must render for the root route');
  assert.match(welcome, /Documentation \/ OpenTrading/);
  assert.match(welcome, /class="intro"/);
  assert.match(welcome, /href="\/get-started\/"[^>]*>\s*Start locally/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.doesNotMatch(html, /class="hero"/);
  assert.doesNotMatch(html, /class="meta sl-flex"/);
});

test('custom homepage rendering preserves article and not-found layouts', () => {
  const article = readPage('get-started/index.html');
  const notFound = readPage('404.html');

  assert.doesNotMatch(article, /class="docs-welcome"/);
  assert.match(article, /class="meta sl-flex"/);
  assert.match(article, /id="_top"[^>]*>Get started<\/h1>/);
  assert.doesNotMatch(notFound, /class="docs-welcome"/);
  assert.match(notFound, /class="hero"/);
});
