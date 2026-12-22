import { toRgb } from './palettes.js';
import { FRAGMENT, VERTEX } from './shader.js';

const FRAME_MS = 1000 / 24; // clouds are slow
const RECOLOR_MS = 1600;
const SIDES = [1200, 760, 480]; // px of the longer side; a slow device goes down step by step
const SLOW_MS = 95; // between two frames
const PATIENCE = 12; // slow frames in a row
const STILL_TIME = 20;
const COLORS = ['skyTop', 'skyLow', 'cloud', 'rock', 'earth', 'moon', 'ground'];

/** The land behind the first screen. Without WebGL the CSS gradient in landscape.css stays. */
export function createLandscape(canvas) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return { recolor() {} };

  let uniforms;
  let from;
  let to;
  let changedAt = -Infinity;
  let drawnAt = 0;
  let frame = 0;
  let isVisible = true;
  let quality = 0;
  let slowFrames = 0;
  let isStill = false; // the land moves only while its colours change
  let look = [0, 0];
  let target = [0, 0];

  function build() {
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error('Landscape is off:', gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const place = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(place);
    gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
    uniforms = Object.fromEntries(['size', 'time', 'day', 'look', ...COLORS].map((name) => [name, gl.getUniformLocation(program, name)]));
    canvas.classList.add('is-painted');
  }

  function blend(now) {
    const linear = reduced.matches ? 1 : Math.min(1, (now - changedAt) / RECOLOR_MS);
    const share = linear * linear * (3 - 2 * linear);
    return Object.fromEntries(Object.keys(to).map((name) => [name, to[name].map((value, i) => from[name][i] + (value - from[name][i]) * share)]));
  }

  function draw(now) {
    if (!uniforms || !to) return;
    look = look.map((value, i) => value + (target[i] - value) * 0.08);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, reduced.matches ? STILL_TIME : STILL_TIME + now / 1000);
    gl.uniform2f(uniforms.look, ...look);
    const colors = blend(now);
    gl.uniform1f(uniforms.day, colors.day[0]);
    for (const name of COLORS) gl.uniform3fv(uniforms[name], colors[name]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /** Fewer pixels first; if that does not help, a still picture. */
  function watchSpeed(pause) {
    slowFrames = pause > SLOW_MS && pause < 1000 ? slowFrames + 1 : 0;
    if (slowFrames < PATIENCE) return;
    slowFrames = 0;
    if (quality < SIDES.length - 1) {
      quality += 1;
      resize();
    } else isStill = true;
  }

  function loop(now) {
    if (isStill && now - changedAt > RECOLOR_MS) return;
    frame = requestAnimationFrame(loop);
    if (now - drawnAt < FRAME_MS - 2) return;
    watchSpeed(now - drawnAt);
    drawnAt = now;
    draw(now);
  }

  function start() {
    cancelAnimationFrame(frame);
    if (reduced.matches) draw(performance.now());
    else if (isVisible && !document.hidden) frame = requestAnimationFrame(loop);
  }

  function resize() {
    const { clientWidth, clientHeight } = canvas;
    const scale = Math.min(1, SIDES[quality] / Math.max(clientWidth, clientHeight));
    canvas.width = Math.round(clientWidth * scale);
    canvas.height = Math.round(clientHeight * scale);
    draw(performance.now());
  }

  build();
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    start();
  }).observe(canvas);
  document.addEventListener('visibilitychange', start);
  reduced.addEventListener('change', start);
  addEventListener('pointermove', ({ clientX, clientY, pointerType }) => {
    if (pointerType === 'mouse') target = [clientX / innerWidth - 0.5, 0.5 - clientY / innerHeight];
  });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    cancelAnimationFrame(frame);
  });
  canvas.addEventListener('webglcontextrestored', () => {
    build();
    start();
  });

  return {
    /** Flows to the colours of another land. */
    recolor(land, isDay) {
      const now = performance.now();
      const next = { day: [isDay ? 1 : 0] };
      for (const name of COLORS) next[name] = toRgb(land[name]);
      from = to ? blend(now) : next;
      to = next;
      changedAt = now;
      if (reduced.matches) draw(now);
      else if (isStill) start();
    },
  };
}
