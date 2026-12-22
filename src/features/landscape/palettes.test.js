import assert from 'node:assert/strict';
import test from 'node:test';
import { KeyboardLayouts } from '../translator/domain/keyboard-layouts.js';
import { getLand, mix, toRgb } from './palettes.js';

const LAYOUTS = new KeyboardLayouts().getLayoutIds();

const luminance = (hex) => {
  const [r, g, b] = toRgb(hex).map((value) => (value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};

test('every keyboard layout has its own land', () => {
  assert.equal(new Set(LAYOUTS.map((layout) => JSON.stringify(getLand(layout, 'dark')))).size, LAYOUTS.length);
});

test('text stays readable on the ground of every land', () => {
  for (const layout of LAYOUTS) {
    assert.ok(contrast(getLand(layout, 'dark').ground, '#c9c4bb') > 7, `${layout} at night`);
    assert.ok(contrast(getLand(layout, 'light').ground, '#4a4a55') > 6, `${layout} by day`);
    assert.ok(contrast(getLand(layout, 'dark').skin[0], '#14110d') > 5, `${layout} button`);
  }
});

test('mixes colours', () => {
  assert.equal(mix('#000000', '#ffffff', 0.5), '#808080');
});
