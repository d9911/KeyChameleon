// The order matters: language, theme and breakpoints start before the translator that uses them.
import { i18nManager } from '../features/language/index.js';
import { themeManager } from '../features/theme/index.js';
import '../shared/responsive.js';
import { createChameleon } from '../features/chameleon/chameleon.js';
import { createDesignPrompt } from '../features/design-prompt/design-prompt.js';
import { GameModeManager } from '../features/game-mode/index.js';
import { createLandscape } from '../features/landscape/landscape.js';
import { getLand } from '../features/landscape/palettes.js';
import { KeyboardTranslatorApp, WORLD_LAYOUTS } from '../features/translator/index.js';
import { createWord } from '../features/word/word.js';
import { createScrollbar } from '../shared/scrollbar.js';

// Features do not import each other; this file is the only place where they meet.
const EXAMPLE = { typed: 'ghbdtn', layout: 'qwerty-en' };
/** Every land says hello in its own language while the text is empty; the world layouts bring their own word. */
const GREETINGS = {
  'qwerty-en': 'hello',
  'qwerty-uk': 'hello',
  'qwerty-de': 'hallo',
  'qwerty-fr': 'salut',
  'qwerty-it': 'ciao',
  'qwerty-es': 'hola',
  'qwerty-sv': 'hej',
  'qwerty-no': 'hei',
  'qwerty-ru': 'привет',
  'qwerty-il': 'שלום',
  'arabic-101': 'مرحبا',
  'hindi-inscript': 'नमस्ते',
};
const greet = (layout) => GREETINGS[layout] ?? WORLD_LAYOUTS[layout].hello ?? WORLD_LAYOUTS[layout].native;
const INTRO_DELAY_MS = 1200;

const landscape = createLandscape(document.querySelector('.landscape'));
const chameleon = createChameleon(document.querySelector('.chameleon'));
const word = createWord(document.querySelector('.word'));
const isStill = matchMedia('(prefers-reduced-motion: reduce)');

const fieldScrollbars = [...document.querySelectorAll('.text-field')].map((field) => createScrollbar({ scroller: field, host: field.parentElement }));
// Phones keep their own page scrollbar: it is thin and hides itself.
if (matchMedia('(pointer: fine)').matches) createScrollbar({ scroller: document.documentElement, host: document.body, isPage: true });

let targetLayout = EXAMPLE.layout;
let isIntroShown = false;

/** The land, the skin of the chameleon and the interface take the colours of a layout. */
function recolor(layout = targetLayout) {
  const theme = themeManager.getEffectiveTheme();
  const { skin, ...land } = getLand(layout, theme);
  const style = document.documentElement.style;
  skin.forEach((color, i) => style.setProperty(`--skin-${i + 1}`, color));
  for (const [name, color] of Object.entries(land)) style.setProperty(`--${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`, color);
  landscape.recolor(land, theme === 'light');
}

/** Shows what the page does: a word in the wrong layout, the tongue, the right word in its own land. */
function playIntro() {
  isIntroShown = true;
  if (isStill.matches) {
    word.show(greet(targetLayout));
    recolor();
    return;
  }
  recolor(EXAMPLE.layout);
  word.turn(EXAMPLE.typed, greet(targetLayout), {
    delay: INTRO_DELAY_MS,
    onStart: () => {
      chameleon.catchLetter();
      recolor();
    },
  });
}

document.addEventListener('textTranslated', ({ detail }) => {
  fieldScrollbars.forEach((scrollbar) => scrollbar.update());
  const isNewLayout = detail.targetLayout !== targetLayout;
  targetLayout = detail.targetLayout;
  if (!detail.input.trim()) {
    if (!isIntroShown) {
      playIntro();
      return;
    }
    word.show(greet(targetLayout));
    if (isNewLayout) recolor();
    return;
  }
  isIntroShown = true;
  word.show(detail.output);
  if (isNewLayout) recolor();
  if (/\s$/.test(detail.input) || detail.input === EXAMPLE.typed) chameleon.catchLetter();
});

document.addEventListener('themeChanged', () => recolor());
createDesignPrompt({ translate: (key) => i18nManager.getTranslation(key) });

document.addEventListener('DOMContentLoaded', () => {
  try {
    window.keyboardTranslatorApp = new KeyboardTranslatorApp({ createGameMode: () => new GameModeManager() });
  } catch (error) {
    console.error('Failed to initialize KeyChameleon:', error);
  }
});
