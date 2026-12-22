import assert from 'node:assert/strict';
import test from 'node:test';
import { compose, composeHangul } from './compose.js';
import { KeyboardLayouts } from './keyboard-layouts.js';

const layouts = new KeyboardLayouts();
const type = (text, layout) => layouts.translateString(text, 'qwerty-en', layout);

test('puts Korean syllables together and takes them apart', () => {
  assert.equal(composeHangul('ㅎㅏㄴㄱㅡㄹ'), '한글');
  assert.equal(composeHangul('ㅇㅣㄹㄱㅇㅓㅇㅛ'), '읽어요');
  assert.equal(type('dkssudgktpdy', 'korean'), '안녕하세요');
  assert.equal(layouts.translateString('안녕하세요 읽다', 'korean', 'qwerty-en'), 'dkssudgktpdy dlfrek');
});

test('an accent waits for its letter', () => {
  assert.equal(type('kalhm;era', 'greek'), 'καλημέρα');
  assert.equal(layouts.translateString('καλημέρα', 'greek', 'qwerty-en'), 'kalhm;era');
  assert.equal(compose('´e ´b ´', { accents: '´' }), 'é ´b ´');
});

test('Vietnamese signs follow their letter', () => {
  assert.equal(type('Vi39t', 'vietnamese'), 'Việt');
  assert.equal(layouts.translateString('Việt', 'vietnamese', 'qwerty-en'), 'Vi39t');
});
