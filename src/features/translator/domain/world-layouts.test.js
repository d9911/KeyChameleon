import assert from 'node:assert/strict';
import test from 'node:test';
import { KeyboardLayouts } from './keyboard-layouts.js';
import { KEY_ORDER, WORLD_LAYOUTS } from './world-layouts.js';

const layouts = new KeyboardLayouts();

test('every world layout has one character for every key', () => {
  for (const [id, { keys, shift }] of Object.entries(WORLD_LAYOUTS)) {
    assert.equal([...keys].length, KEY_ORDER.length, id);
    assert.equal([...shift].length, KEY_ORDER.length, `${id} with shift`);
  }
});

test('a word comes back when it is typed in the wrong layout', () => {
  const words = { ukrainian: 'привіт', kazakh: 'сәлем', bulgarian: 'здравей', serbian: 'здраво', greek: 'γεια', georgian: 'გამარჯობა', turkish: 'merhaba', persian: 'سلام', thai: 'สวัสดี', korean: '안녕' };
  for (const [id, word] of Object.entries(words)) {
    const typed = layouts.translateString(word, id, 'qwerty-en');
    assert.match(typed, /^[\x20-\x7e]+$/, id);
    assert.equal(layouts.translateString(typed, 'qwerty-en', id), word, id);
  }
});

test('notices a text that is already in the target layout', () => {
  assert.equal(layouts.isTypedInTarget('привет', 'qwerty-en', 'qwerty-ru'), true);
  assert.equal(layouts.isTypedInTarget('안녕', 'qwerty-en', 'korean'), true);
  assert.equal(layouts.isTypedInTarget('ghbdtn', 'qwerty-en', 'qwerty-ru'), false);
  assert.equal(layouts.isTypedInTarget('merhaba', 'qwerty-en', 'turkish'), false);
  assert.equal(layouts.isTypedInTarget('п', 'qwerty-en', 'qwerty-ru'), false);
});
