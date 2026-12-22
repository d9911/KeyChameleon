import assert from 'node:assert/strict';
import test from 'node:test';
import { KeyboardLayouts } from './keyboard-layouts.js';
import { keyFromCharacter, keyFromCode } from './physical-key.js';

const layouts = new KeyboardLayouts();

test('every key of the virtual keyboard has its place on the real one', () => {
  const codes = ['Backquote', 'Minus', 'Equal', 'BracketLeft', 'BracketRight', 'Backslash', 'Semicolon', 'Quote', 'Comma', 'Period', 'Slash'];
  for (let i = 0; i < 10; i += 1) codes.push(`Digit${i}`);
  for (const letter of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') codes.push(`Key${letter}`);
  const shown = layouts.getKeyboardLayout('qwerty-en').rows.flat();
  assert.deepEqual(codes.map(keyFromCode).sort(), [...shown].sort());
  assert.equal(keyFromCode('Space'), ' ');
  assert.equal(keyFromCode('F5'), null);
});

test('finds a key by its letter in the given layouts', () => {
  const [en, ru] = ['qwerty-en', 'qwerty-ru'].map((id) => layouts.getLayout(id));
  assert.equal(keyFromCharacter('п', [en, ru]), 'g');
  assert.equal(keyFromCharacter('П', [en, ru]), 'g');
  assert.equal(keyFromCharacter('?', [en, ru]), '/');
  assert.equal(keyFromCharacter('?', [ru, en]), '7');
  assert.equal(keyFromCharacter('€', [en, ru]), null);
});
