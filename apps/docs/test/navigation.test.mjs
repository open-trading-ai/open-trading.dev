import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

const dist = new URL('../dist/', import.meta.url);
const pages = readdirSync(dist, { recursive: true }).filter((path) =>
  path.endsWith('.html'),
);
const content = new Map(
  pages.map((path) => [path, readFileSync(new URL(path, dist), 'utf8')]),
);
const origin = 'https://docs.open-trading.dev';

test('all task routes retain Starlight navigation, search and a single page title', () => {
  const routes = [
    '',
    'get-started/',
    'desktop/',
    'develop/',
    'architecture/',
    'mcp/',
    'deployment/',
    'configuration/',
    'database/',
    'troubleshooting/',
    'contributing/',
    'security/',
    'releasing/',
  ];

  for (const route of routes) {
    const html = content.get(`${route}index.html`);
    assert.ok(html, `Missing route /${route}`);
    assert.equal(
      (html.match(/<h1\b/g) || []).length,
      1,
      `Page title on /${route}`,
    );
    assert.match(html, /<site-search\b/, `Search on /${route}`);
    assert.match(html, /data-has-sidebar/, `Navigation on /${route}`);
    assert.match(html, /<ot-theme-select\b/, `Theme control on /${route}`);
  }
});

test('built navigation and article links resolve, including same-site fragments', () => {
  const failures = [];

  for (const [path, html] of content) {
    const pageUrl = new URL(path.replace(/index\.html$/, ''), `${origin}/`);
    for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const url = new URL(href.replaceAll('&amp;', '&'), pageUrl);
      if (url.origin !== origin) continue;
      const target = decodeURIComponent(url.pathname.slice(1));
      const file =
        target.endsWith('/') || !target ? `${target}index.html` : target;

      if (!existsSync(new URL(file, dist))) {
        failures.push(`${path}: missing ${href}`);
        continue;
      }
      if (!url.hash || !content.has(file)) continue;
      const ids = new Set(
        [...content.get(file).matchAll(/\bid="([^"]+)"/g)].map(
          (match) => match[1],
        ),
      );
      const id = decodeURIComponent(url.hash.slice(1));
      if (!ids.has(id)) failures.push(`${path}: missing anchor ${href}`);
    }
  }

  assert.deepEqual(failures, []);
});
