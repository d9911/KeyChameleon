import assert from 'node:assert/strict';
import test from 'node:test';
import { KeyboardLayouts } from './keyboard-layouts.js';

const layouts = new KeyboardLayouts();

test('restores a word typed in the wrong layout', () => {
  assert.equal(layouts.translateString('ghbdtn', 'qwerty-en', 'qwerty-ru'), 'привет');
  assert.equal(layouts.translateString('руддщ', 'qwerty-ru', 'qwerty-en'), 'hello');
});

test('every layout in the list can be loaded', () => {
  for (const id of layouts.getLayoutIds()) assert.ok(layouts.getLayout(id), id);
});
