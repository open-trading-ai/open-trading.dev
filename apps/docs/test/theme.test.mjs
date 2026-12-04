import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const scripts = (file) => [
  ...readFileSync(
    new URL(`../src/components/${file}.astro`, import.meta.url),
    'utf8',
  ).matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g),
];
const bootstrap = scripts('ThemeProvider')[0][1];
const selectScripts = scripts('ThemeSelect');
const initializeSelect = selectScripts[0][1];
const selectBehavior = stripTypeScriptTypes(selectScripts[1][1]);

function environment(storedTheme, { readError, writeError } = {}) {
  const stored = new Map([['starlight-theme', storedTheme]]);
  const metadata = {};
  const definitions = new Map();
  const warnings = [];

  class Select {
    value = 'dark';
    addEventListener(name, listener) {
      this[name] = listener;
    }
  }

  const controls = [new Select(), new Select()];
  const context = {
    DOMException,
    console: {
      warn: (...args) => warnings.push(args),
    },
    document: {
      documentElement: { dataset: { theme: 'dark' } },
      querySelector: () => ({
        setAttribute: (name, value) => {
          metadata[name] = value;
        },
      }),
      querySelectorAll: () => controls,
    },
    localStorage: {
      getItem: (key) => {
        if (readError) throw readError;
        return stored.get(key);
      },
      setItem: (key, value) => {
        if (writeError) throw writeError;
        stored.set(key, value);
      },
    },
    HTMLSelectElement: Select,
    HTMLElement: class {
      querySelector() {
        return this.select;
      }
    },
    customElements: {
      define: (name, component) => definitions.set(name, component),
    },
  };

  return { context, controls, definitions, stored, metadata, warnings };
}

test('theme bootstraps dark unless a valid explicit choice was saved', () => {
  for (const [saved, expected] of [
    [undefined, 'dark'],
    ['light', 'light'],
    ['dark', 'dark'],
    ['auto', 'dark'],
    ['invalid', 'dark'],
  ]) {
    const { context, warnings } = environment(saved);
    runInNewContext(bootstrap, context);
    assert.equal(context.document.documentElement.dataset.theme, expected);
    assert.deepEqual(warnings, []);
  }
});

test('blocked reads warn and fall back to dark mode', () => {
  const readError = new DOMException('Storage access denied', 'SecurityError');
  const { context, warnings } = environment('light', { readError });
  assert.doesNotThrow(() => runInNewContext(bootstrap, context));
  assert.equal(context.document.documentElement.dataset.theme, 'dark');
  assert.equal(warnings.length, 1);
  assert.match(warnings[0][0], /read blocked.*dark mode/);
  assert.equal(warnings[0][1], readError);
});

test('unexpected read errors propagate instead of using the fallback', () => {
  for (const readError of [
    new TypeError('Unexpected read failure'),
    new DOMException('Unexpected read quota failure', 'QuotaExceededError'),
    Object.assign(new Error('Not a DOMException'), { name: 'SecurityError' }),
  ]) {
    const { context, warnings } = environment('light', { readError });
    assert.throws(
      () => runInNewContext(bootstrap, context),
      (error) => error === readError,
    );
    assert.deepEqual(warnings, []);
  }
});

test('desktop and mobile theme selects stay synchronized and persist changes', () => {
  const { context, controls, definitions, stored, warnings } =
    environment('light');
  runInNewContext(bootstrap, context);
  runInNewContext(initializeSelect, context);
  assert.ok(controls.every((select) => select.value === 'light'));

  runInNewContext(selectBehavior, context);
  const ThemeSelect = definitions.get('ot-theme-select');
  const mobile = new ThemeSelect();
  mobile.select = controls[1];
  mobile.connectedCallback();
  controls[1].value = 'dark';
  controls[1].change({ currentTarget: controls[1] });

  assert.equal(context.document.documentElement.dataset.theme, 'dark');
  assert.ok(controls.every((select) => select.value === 'dark'));
  assert.equal(stored.get('starlight-theme'), 'dark');
  assert.deepEqual(warnings, []);
});

test('blocked or full storage warns without preventing theme changes', () => {
  for (const name of ['SecurityError', 'QuotaExceededError']) {
    const readError = new DOMException(
      'Storage access denied',
      'SecurityError',
    );
    const writeError = new DOMException('Cannot save the preference', name);
    const { context, controls, definitions, metadata, warnings } = environment(
      undefined,
      { readError, writeError },
    );
    runInNewContext(bootstrap, context);
    const initialColor = metadata.content;
    runInNewContext(selectBehavior, context);
    const ThemeSelect = definitions.get('ot-theme-select');
    const desktop = new ThemeSelect();
    desktop.select = controls[0];
    desktop.connectedCallback();
    controls[0].value = 'light';

    assert.doesNotThrow(() =>
      controls[0].change({ currentTarget: controls[0] }),
    );
    assert.equal(context.document.documentElement.dataset.theme, 'light');
    assert.ok(controls.every((select) => select.value === 'light'));
    assert.notEqual(metadata.content, initialColor);
    assert.equal(warnings.length, 2);
    assert.equal(warnings[0][1], readError);
    assert.match(warnings[1][0], /could not be saved/);
    assert.equal(warnings[1][1], writeError);
  }
});

test('unexpected write errors propagate instead of being swallowed', () => {
  for (const writeError of [
    new TypeError('Unexpected write failure'),
    new DOMException('Unexpected storage state', 'InvalidStateError'),
    Object.assign(new Error('Not a DOMException'), {
      name: 'QuotaExceededError',
    }),
  ]) {
    const { context, controls, definitions, warnings } = environment(
      undefined,
      { writeError },
    );
    runInNewContext(selectBehavior, context);
    const ThemeSelect = definitions.get('ot-theme-select');
    const desktop = new ThemeSelect();
    desktop.select = controls[0];
    desktop.connectedCallback();
    controls[0].value = 'light';

    assert.throws(
      () => controls[0].change({ currentTarget: controls[0] }),
      (error) => error === writeError,
    );
    assert.deepEqual(warnings, []);
  }
});
