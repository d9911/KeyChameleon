export const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

/** A painted land: stars, a moon, banks of clouds, a high peak, ranges of spires and a lit foreground. */
export const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float time;
uniform float day;
uniform vec2 look;
uniform vec3 skyTop, skyLow, cloud, rock, earth, moon, ground;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 345.45));
  p += dot(p, p + 34.345);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

const mat2 TURN = mat2(1.6, 1.2, -1.2, 1.6);

float fbm(vec2 p) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < 5; i++) { sum += part * noise(p); p = TURN * p; part *= 0.5; }
  return sum;
}

float ridged(vec2 p) {
  float sum = 0.0, part = 0.5;
  for (int i = 0; i < 5; i++) { sum += part * (1.0 - abs(noise(p) * 2.0 - 1.0)); p = TURN * p; part *= 0.5; }
  return sum;
}

/** Round cells: 1 in the middle of a cell, 0 at its edge. */
float cells(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float near = 1.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(x, y);
    vec2 at = g + vec2(hash(i + g), hash(i + g + 17.0)) - f;
    near = min(near, dot(at, at));
  }
  return 1.0 - near;
}

float puffs(vec2 p) {
  return cells(p) * 0.55 + cells(p * 2.1 + 4.0) * 0.28 + cells(p * 4.4 + 9.0) * 0.17;
}

/** Cumulus: round heads lit from the upper right. Returns light and density. */
vec2 bank(vec2 p, float base, float height, float seed) {
  vec2 q = p * vec2(3.4, 4.4) + vec2(seed + time * 0.008, seed);
  q += (vec2(noise(q * 3.0), noise(q * 3.0 + 8.0)) - 0.5) * 0.16;
  float body = puffs(q);
  float top = base + height * (0.15 + 1.25 * noise(vec2(q.x * 0.45, seed)));
  float rise = (top - p.y) / height;
  float density = smoothstep(0.0, 0.10, rise + (body - 0.55) * 1.15) * smoothstep(base - height * 1.2, base - height * 0.2, p.y);
  float light = 0.46 + (body - puffs(q + vec2(0.13, 0.16))) * 1.5 + (body - 0.6) * 0.7 + (p.y - base) / height * 0.18;
  return vec2(clamp(light, 0.0, 1.0), density);
}

float relief(vec2 p) {
  p.x += (noise(p * 1.3) - 0.5) * 0.42;
  return ridged(vec2(p.x * 1.15 + p.y * 0.5, p.y * 0.72));
}

/** Light on a slope: the difference of heights towards the moon, so that ribs and gullies are crisp. */
float slope(vec2 p, float scale) {
  vec2 q = p * scale;
  return clamp(0.42 + (relief(q) - relief(q + vec2(0.10, 0.07))) * 3.4, 0.0, 1.0);
}

float spires(float x, float scale, float seed, float sharp) {
  float a = ridged(vec2(x * scale + seed, seed));
  float b = 1.0 - abs(noise(vec2(x * scale * 3.1 + seed, seed * 2.0)) * 2.0 - 1.0);
  float c = 1.0 - abs(noise(vec2(x * scale * 7.3 + seed, seed * 3.0)) * 2.0 - 1.0);
  return pow(a, 1.4) * 0.55 + pow(b, sharp) * 0.32 + pow(c, 3.0) * 0.13;
}

void main() {
  vec2 uv = gl_FragCoord.xy / size;
  float aspect = size.x / size.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);

  vec3 color = mix(skyLow, skyTop, smoothstep(0.42, 1.0, uv.y));
  color = mix(color, cloud, (1.0 - smoothstep(0.4, 0.72, uv.y)) * 0.35);

  vec2 grid = p * 95.0;
  float star = hash(floor(grid));
  float spark = smoothstep(0.34, 0.0, length(fract(grid) - 0.5)) * step(0.982, star);
  color += moon * spark * smoothstep(0.55, 0.95, uv.y) * (1.0 - day) * (0.55 + 0.45 * sin(time * 0.9 + star * 400.0));

  vec2 toMoon = p + look * 0.006 - vec2(aspect * 0.15, 0.83);
  float disc = length(toMoon);
  float craters = fbm(toMoon * 26.0 + 3.0);
  color += moon * exp(-disc * 6.5) * mix(0.3, 0.42, day);
  color = mix(color, moon * (0.82 + craters * 0.32), smoothstep(0.066, 0.062, disc) * (0.95 - 0.25 * smoothstep(0.0, 0.07, toMoon.x + toMoon.y)));

  vec2 back = bank(p + look * 0.010, 0.52, 0.17, 4.0);
  color = mix(color, mix(mix(rock, skyLow, 0.65), cloud, back.x), back.y * 0.95);

  // the high peak
  vec2 m = p + look * 0.016;
  float at = m.x + aspect * 0.07;
  float crest = 0.76 - abs(at) * (0.62 + 0.25 * step(0.0, at)) + (ridged(vec2(m.x * 3.3 + 7.0, 1.0)) - 0.55) * 0.17 + (fbm(vec2(m.x * 24.0, 5.0)) - 0.5) * 0.035;
  crest = max(crest, 0.43 + ridged(vec2(m.x * 2.1, 9.0)) * 0.13);
  float inside = smoothstep(0.0, 0.003, crest - m.y);
  float cut = slope(m + 2.0, 5.5);
  float snow = smoothstep(0.32, 0.62, cut) * smoothstep(0.44, 0.70, m.y + cut * 0.05);
  vec3 stone = mix(rock * 0.85, mix(rock, skyLow, 0.55), smoothstep(0.25, 0.8, cut));
  stone = mix(stone, mix(cloud, moon, 0.4), snow * 0.85);
  stone = mix(stone, skyLow, (1.0 - smoothstep(0.38, 0.66, m.y)) * 0.55);
  color = mix(color, stone, inside);

  vec2 front = bank(p + look * 0.024, 0.405, 0.12, 11.0);
  color = mix(color, mix(mix(rock, skyLow, 0.5), cloud, front.x), front.y * 0.93);

  // three ranges of spires, each nearer, darker and warmer
  for (int i = 0; i < 3; i++) {
    float n = float(i);
    vec2 r = p + look * (0.032 + n * 0.016);
    float line = 0.385 - n * 0.105 + (spires(r.x, 1.5 + n * 0.45, 3.0 + n * 7.7, 5.0) - 0.5) * (0.17 + n * 0.035);
    line += (fbm(vec2(r.x * 42.0, n)) - 0.5) * 0.03;
    float mask = smoothstep(0.0, 0.0025 + n * 0.0008, line - r.y);
    float lit = slope(r + n * 5.0, 9.0 - n * 1.5);
    vec3 body = mix(rock * (0.75 - n * 0.16), earth * 0.55, 0.18 + n * 0.24);
    float rim = smoothstep(0.03, 0.0, line - r.y) * 0.4;
    body = mix(body, mix(earth, cloud, 0.35), (smoothstep(0.4, 0.95, lit) * 0.78 + rim * 0.35) * (1.0 - n * 0.12));
    body = mix(body, mix(skyLow, cloud, 0.3), (0.45 - n * 0.17) * smoothstep(0.02, 0.16, line - r.y + 0.05));
    color = mix(color, body, mask);
  }

  float patches = fbm(p * vec2(5.0, 16.0));
  color = mix(color, earth, smoothstep(0.5, 0.75, patches) * (1.0 - smoothstep(0.06, 0.24, uv.y)) * 0.35);

  color *= 0.94 + 0.12 * fbm(gl_FragCoord.xy * 0.035);
  color = mix(color, ground, 1.0 - smoothstep(0.0, mix(0.27, 0.42, day), uv.y));
  gl_FragColor = vec4(color, 1.0);
}`;
