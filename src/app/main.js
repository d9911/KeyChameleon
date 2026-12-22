// The order matters: language, theme and breakpoints start before the translator that uses them.
import '../features/language/index.js';
import '../features/theme/index.js';
import '../shared/responsive.js';
import { GameModeManager } from '../features/game-mode/index.js';
import { KeyboardTranslatorApp } from '../features/translator/index.js';

// Features do not import each other; this file is the only place where they meet.
document.addEventListener('DOMContentLoaded', () => {
  try {
    window.keyboardTranslatorApp = new KeyboardTranslatorApp({ createGameMode: () => new GameModeManager() });
  } catch (error) {
    console.error('Failed to initialize KeyChameleon:', error);
  }
});
