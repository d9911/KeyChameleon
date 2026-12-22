const REACH = 7; // how far the pupil moves inside the eye, units of the drawing
const CATCH_MS = 640;

/** Looks at the pointer and catches letters with its tongue. */
export function createChameleon(svg) {
  const pupil = svg.querySelector('[data-pupil]');
  const socket = svg.querySelector('.chameleon__socket');
  let timer;

  function lookAt(x, y) {
    const box = socket.getBoundingClientRect();
    const dx = x - (box.left + box.width / 2);
    const dy = y - (box.top + box.height / 2);
    const distance = Math.hypot(dx, dy) || 1;
    const share = Math.min(1, distance / 160) * REACH;
    const mirrored = document.documentElement.dir === 'rtl' ? -1 : 1;
    pupil.style.translate = `${((dx / distance) * share * mirrored).toFixed(1)}px ${((dy / distance) * share).toFixed(1)}px`;
  }

  addEventListener('pointermove', ({ clientX, clientY }) => lookAt(clientX, clientY), { passive: true });

  return {
    lookAt,
    catchLetter() {
      svg.classList.remove('is-catching');
      svg.getBoundingClientRect(); // restarts the animation
      svg.classList.add('is-catching');
      clearTimeout(timer);
      timer = setTimeout(() => svg.classList.remove('is-catching'), CATCH_MS);
    },
  };
}
