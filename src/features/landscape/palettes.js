// Every layout has its own land and its own hour. No browser APIs.

/** [sky above, sky at the horizon, clouds, rocks, lit earth, moon] and three colours of the chameleon's skin. */
const LANDS = {
  'qwerty-en': { land: ['#0e1a45', '#5f8cc4', '#f4dcaa', '#234a80', '#9a6c35', '#fbeac2'], skin: ['#f2b441', '#33a89a', '#2e62b8'] },
  'qwerty-uk': { land: ['#14262f', '#7ba3a4', '#e9ead4', '#2a504d', '#6d8748', '#f4f1dc'], skin: ['#c9d35c', '#3f9a76', '#27595f'] },
  'qwerty-de': { land: ['#0b2622', '#5fa386', '#efe2a4', '#17513f', '#7c8231', '#fbf0bd'], skin: ['#efc443', '#4fae5c', '#17705a'] },
  'qwerty-fr': { land: ['#1f1a4c', '#a98fd4', '#fbd3cd', '#4a4390', '#9a5c86', '#ffe9dc'], skin: ['#ffb3a7', '#b57be0', '#5a55c4'] },
  'qwerty-it': { land: ['#0f2f47', '#e3a566', '#ffe3b0', '#3f5f7c', '#a8842c', '#fff0cc'], skin: ['#ffc44d', '#e0743f', '#3f8a78'] },
  'qwerty-es': { land: ['#2a1139', '#e2714a', '#ffd19c', '#6d2c50', '#b9502b', '#ffb98a'], skin: ['#ffb13d', '#ee5d3a', '#a12a63'] },
  'qwerty-sv': { land: ['#102c5c', '#e8b269', '#ffe9ba', '#2c6391', '#96893a', '#fff4d2'], skin: ['#ffd447', '#4d9fd6', '#2459a6'] },
  'qwerty-no': { land: ['#061a30', '#3a9a98', '#aef3d2', '#184a67', '#53777f', '#e6fff3'], skin: ['#8ff0b5', '#2fb6b0', '#4a63c9'] },
  'qwerty-ru': { land: ['#100f3d', '#8f70c4', '#ffd3da', '#333f8c', '#8f8fc0', '#fff0ee'], skin: ['#ff9fb0', '#a06be0', '#3d7fe0'] },
  'qwerty-il': { land: ['#1f193f', '#e89b58', '#ffe2a8', '#7f4a47', '#c98f42', '#ffe7bd'], skin: ['#ffcf5c', '#e3873f', '#4a90a8'] },
  'arabic-101': { land: ['#06263a', '#4fae9e', '#ffe6b0', '#1d5a63', '#c79a4e', '#fff3cf'], skin: ['#f7c65b', '#23a690', '#0f6a86'] },
  'hindi-inscript': { land: ['#33103f', '#ef8a4e', '#ffd98f', '#8a2f63', '#c8622c', '#ffe9a8'], skin: ['#ffb02e', '#f0567a', '#7a3fb5'] },
};

const GROUND = { dark: '#0a0d1c', light: '#f4efe6' };

export const toRgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
const toHex = (rgb) => `#${rgb.map((value) => Math.round(value * 255).toString(16).padStart(2, '0')).join('')}`;
export const mix = (a, b, share) => toHex(toRgb(a).map((value, i) => value + (toRgb(b)[i] - value) * share));

/** Colours of a layout at night (dark theme) or by day (light theme). */
export function getLand(layout, theme) {
  const { land, skin } = LANDS[layout] ?? LANDS['qwerty-en'];
  const [skyTop, skyLow, cloud, rock, earth, moon] = land;
  if (theme !== 'light') return { skyTop, skyLow, cloud, rock, earth, moon, ground: mix(GROUND.dark, skyTop, 0.35), skin };
  return {
    skyTop: mix(skin[2], '#ffffff', 0.28),
    skyLow: mix(skyLow, '#ffffff', 0.5),
    cloud: mix(cloud, '#ffffff', 0.6),
    rock: mix(mix(skin[2], rock, 0.5), skyLow, 0.3),
    earth: mix(earth, cloud, 0.45),
    moon: mix(moon, '#ffffff', 0.5),
    ground: mix(GROUND.light, skyLow, 0.07),
    skin,
  };
}

export const LAYOUTS = Object.keys(LANDS);
