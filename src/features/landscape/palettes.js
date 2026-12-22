// Every layout has its own land and its own hour. No browser APIs.

/** Lands drawn by hand: [sky above, sky at the horizon, clouds, rocks, lit earth, moon] and three colours of the chameleon's skin. */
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

/** OKLCH to hex: equal lightness looks equal, so the text stays readable in any hue. */
function oklch(lightness, chroma, hue) {
  const [a, b] = [Math.cos, Math.sin].map((turn) => chroma * turn((hue * Math.PI) / 180));
  const [l, m, s] = [lightness + 0.3963 * a + 0.2158 * b, lightness - 0.1056 * a - 0.0639 * b, lightness - 0.0895 * a - 1.2915 * b].map((value) => value ** 3);
  const linear = [4.0767 * l - 3.3077 * m + 0.231 * s, -1.2684 * l + 2.6098 * m - 0.3413 * s, -0.0042 * l - 0.7034 * m + 1.7076 * s];
  return toHex(linear.map((value) => Math.min(1, Math.max(0, value))).map((value) => (value <= 0.0031308 ? value * 12.92 : 1.055 * value ** (1 / 2.4) - 0.055)));
}

const lands = new Map(Object.entries(LANDS));

/** The rest of the world: the name of a layout decides the hue, the hour and the distance between the colours. */
function growLand(layout) {
  let seed = 7;
  for (const letter of layout) seed = (Math.imul(seed, 31) + letter.charCodeAt(0)) >>> 0;
  seed = Math.imul(seed ^ (seed >>> 15), 0x2c1b3c6d) >>> 0;
  const sky = 175 + (seed % 170); // night skies: from teal through blue to plum
  const glow = 15 + ((seed >>> 9) % 85); // the horizon and the clouds stay warm, from rose to gold
  const turn = 50 + ((seed >>> 16) % 60);
  const isDawn = ((seed >>> 23) & 1) === 1;
  const warm = 40 + ((seed >>> 24) % 60);
  return {
    land: [oklch(0.24, 0.085, sky), oklch(0.69, 0.11, isDawn ? glow + 10 : sky - turn / 2), oklch(0.91, 0.06, glow), oklch(0.42, 0.08, sky + (isDawn ? turn / 2 : 0)), oklch(0.58, 0.1, glow + 10), oklch(0.95, 0.04, glow)],
    skin: [oklch(0.83, 0.14, warm), oklch(0.67, 0.14, warm + (seed & 64 ? turn : -turn)), oklch(0.5, 0.13, sky)],
  };
}

function findLand(layout) {
  if (!lands.has(layout)) lands.set(layout, growLand(layout));
  return lands.get(layout);
}

const GROUND = { dark: '#0a0d1c', light: '#f4efe6' };

export const toRgb = (hex) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255);
const toHex = (rgb) => `#${rgb.map((value) => Math.round(value * 255).toString(16).padStart(2, '0')).join('')}`;
export const mix = (a, b, share) => toHex(toRgb(a).map((value, i) => value + (toRgb(b)[i] - value) * share));

/** Colours of a layout at night (dark theme) or by day (light theme). */
export function getLand(layout, theme) {
  const { land, skin } = findLand(layout);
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
