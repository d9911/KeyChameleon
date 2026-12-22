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

test('Arabic and Hindi give the usual words', () => {
  assert.equal(layouts.translateString('lvpfh', 'qwerty-en', 'arabic-101'), 'مرحبا');
  assert.equal(layouts.translateString('vcmdls', 'qwerty-en', 'hindi-inscript'), 'नमस्ते');
  assert.equal(layouts.translateString('مرحبا', 'arabic-101', 'qwerty-en'), 'lvpfh');
});

test('every layout has a character on every key', () => {
  for (const id of layouts.getLayoutIds()) {
    const { rows, keys, shiftKeys } = layouts.getKeyboardLayout(id);
    for (const key of rows.flat()) assert.ok(keys[key] && shiftKeys[key], `${id} ${key}`);
  }
});
