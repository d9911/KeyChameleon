// Кнопка-пример: «печатает» ghbdtn по буквам, и на глазах появляется «привет»
document.getElementById('tryExample')?.addEventListener('click', event => {
  const button = event.currentTarget;
  const input = document.getElementById('inputText');
  const select = (id, value) => {
    const element = document.getElementById(id);
    element.value = value;
    element.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const type = text => {
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const word = 'ghbdtn';
  const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180;

  button.disabled = true;
  select('sourceLayout', 'qwerty-en');
  select('targetLayout', 'qwerty-ru');
  input.scrollIntoView({ block: 'center' });

  let length = 0;
  const step = () => {
    length += 1;
    type(word.slice(0, length));
    if (length < word.length) setTimeout(step, delay);
    else button.disabled = false;
  };
  step();
});
