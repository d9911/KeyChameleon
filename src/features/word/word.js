const LONGEST = 18; // letters; of a longer word the end is shown
const FLIP_MS = 90;

/** The last word of the text in giant letters. */
export function createWord(element) {
  let timers = [];

  function fit() {
    element.style.setProperty('--fit', 1);
    const share = element.clientWidth / element.scrollWidth;
    element.style.setProperty('--fit', Math.min(1, share).toFixed(3));
  }

  function show(word) {
    const letters = [...word].slice(-LONGEST);
    const old = [...element.children];
    letters.forEach((letter, i) => {
      if (old[i]?.textContent === letter) return;
      const span = document.createElement('span');
      span.textContent = letter;
      span.className = 'word__new';
      if (old[i]) old[i].replaceWith(span);
      else element.append(span);
    });
    old.slice(letters.length).forEach((span) => span.remove());
    fit();
  }

  function stop() {
    timers.forEach(clearTimeout);
    timers = [];
  }

  new ResizeObserver(fit).observe(element.parentElement);
  document.fonts.ready.then(fit);

  return {
    show(text) {
      stop();
      show(text.trim().split(/\s+/).at(-1) ?? '');
    },
    /** Turns one word into another, letter by letter. */
    turn(from, to, { delay, onStart }) {
      stop();
      show(from);
      timers.push(setTimeout(onStart, delay));
      [...to].forEach((_, i) => timers.push(setTimeout(() => show(to.slice(0, i + 1) + from.slice(i + 1)), delay + 260 + i * FLIP_MS)));
    },
  };
}
