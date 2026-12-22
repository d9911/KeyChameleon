/**
 * Virtual Keyboard Component for Layout Translator
 * Displays an interactive virtual keyboard with different skins
 */

import { keyFromCharacter, keyFromCode } from '../domain/physical-key.js';

const SHORTEST_LIGHT_MS = 160;

/** Vowel signs cannot stand alone, so they get a dotted circle to sit on; invisible signs get their names. */
const JOINERS = { '\u200c': 'ZWNJ', '\u200d': 'ZWJ' };
const drawable = character => JOINERS[character] ?? (/^\p{M}/u.test(character) ? `\u25cc${character}` : character);

export class VirtualKeyboard {
  constructor(containerId, keyboardLayouts) {
    this.container = document.getElementById(containerId);
    this.keyboardLayouts = keyboardLayouts;
    this.currentLayout = 'qwerty-en';
    this.currentSkin = 'modern';
    this.isShiftPressed = false;
    this.pressedKeys = new Set();
    this.heldKeys = new Map();
    this.lastRealKeyAt = -Infinity;
    this.callbacks = {
      onKeyPress: null,
      onKeyRelease: null,
    };

    this.skins = {
      modern: 'keyboard-modern',
      classic: 'keyboard-classic',
      minimal: 'keyboard-minimal',
    };

    this.init();
  }

  /**
   * Initialize the virtual keyboard
   */
  init() {
    if (!this.container) {
      console.error('Virtual keyboard container not found');
      return;
    }

    this.render();
    this.setupEventListeners();

    console.log('Virtual keyboard initialized');
  }

  /**
   * Render the virtual keyboard
   */
  render() {
    const layout = this.keyboardLayouts.getKeyboardLayout(this.currentLayout);
    if (!layout) {
      console.error('Layout not found:', this.currentLayout);
      return;
    }

    // Clear container
    this.container.innerHTML = '';

    // Add skin class
    this.container.className = `virtual-keyboard ${this.skins[this.currentSkin]}`;

    // Create keyboard rows
    layout.rows.forEach((row, rowIndex) => {
      const rowElement = this.createKeyboardRow(row, layout, rowIndex);
      this.container.appendChild(rowElement);
    });

    // Add spacebar row
    const spacebarRow = this.createSpacebarRow();
    this.container.appendChild(spacebarRow);
  }

  /**
   * Create a keyboard row
   */
  createKeyboardRow(keys, layout, rowIndex) {
    const rowElement = document.createElement('div');
    rowElement.className = `keyboard-row keyboard-row-${rowIndex}`;

    // Add special keys for certain rows
    if (rowIndex === 1) {
      // Add Tab key
      const tabKey = this.createKey('Tab', 'Tab', 'special-key tab-key');
      rowElement.appendChild(tabKey);
    }

    if (rowIndex === 2) {
      // Add Caps Lock key
      const capsKey = this.createKey('Caps', 'CapsLock', 'special-key caps-key');
      rowElement.appendChild(capsKey);
    }

    if (rowIndex === 3) {
      // Add Shift key
      const shiftKey = this.createKey('Shift', 'ShiftLeft', 'special-key shift-key');
      rowElement.appendChild(shiftKey);
    }

    // Add regular keys
    keys.forEach(key => {
      const keyElement = this.createKey(key, key, 'regular-key', layout);
      rowElement.appendChild(keyElement);
    });

    // Add special keys at the end of certain rows
    if (rowIndex === 0) {
      // Add Backspace key
      const backspaceKey = this.createKey('⌫', 'Backspace', 'special-key backspace-key');
      rowElement.appendChild(backspaceKey);
    }

    if (rowIndex === 1) {
      // Add Enter key (spans multiple rows visually)
      const enterKey = this.createKey('Enter', 'Enter', 'special-key enter-key');
      rowElement.appendChild(enterKey);
    }

    if (rowIndex === 3) {
      // Add right Shift key
      const rightShiftKey = this.createKey('Shift', 'ShiftRight', 'special-key shift-key');
      rowElement.appendChild(rightShiftKey);
    }

    return rowElement;
  }

  /**
   * Create spacebar row
   */
  createSpacebarRow() {
    const rowElement = document.createElement('div');
    rowElement.className = 'keyboard-row keyboard-row-spacebar';

    // Add Ctrl, Alt, etc.
    const ctrlKey = this.createKey('Ctrl', 'ControlLeft', 'special-key ctrl-key');
    const altKey = this.createKey('Alt', 'AltLeft', 'special-key alt-key');
    const spaceKey = this.createKey('', ' ', 'special-key space-key');
    const altRightKey = this.createKey('Alt', 'AltRight', 'special-key alt-key');
    const ctrlRightKey = this.createKey('Ctrl', 'ControlRight', 'special-key ctrl-key');

    rowElement.appendChild(ctrlKey);
    rowElement.appendChild(altKey);
    rowElement.appendChild(spaceKey);
    rowElement.appendChild(altRightKey);
    rowElement.appendChild(ctrlRightKey);

    return rowElement;
  }

  /**
   * Create a single key element
   */
  createKey(displayText, keyCode, className, layout = null) {
    const keyElement = document.createElement('button');
    const accessibleName = (layout && drawable(layout.keys[keyCode])) || displayText || (keyCode === ' ' ? 'Space' : keyCode);
    keyElement.className = `keyboard-key ${className}`;
    keyElement.type = 'button';
    keyElement.setAttribute('data-key', keyCode);
    keyElement.setAttribute('aria-label', accessibleName);

    // Set display text
    if (layout && layout.keys[keyCode]) {
      const normalChar = drawable(layout.keys[keyCode]);
      const shiftChar = drawable(layout.shiftKeys[keyCode]);

      if (normalChar !== shiftChar) {
        // Show both characters
        const upper = document.createElement('span');
        upper.className = 'key-shift';
        upper.textContent = shiftChar;
        const lower = document.createElement('span');
        lower.className = normalChar.length > 2 ? 'key-normal key-normal--name' : 'key-normal';
        lower.textContent = normalChar;
        keyElement.append(upper, lower);
      } else {
        keyElement.textContent = normalChar;
      }
    } else {
      keyElement.textContent = displayText;
    }

    // Add event listeners
    keyElement.addEventListener('mousedown', e => {
      e.preventDefault();
      this.handleKeyPress(keyCode);
    });

    keyElement.addEventListener('mouseup', e => {
      e.preventDefault();
      this.handleKeyRelease(keyCode);
    });

    keyElement.addEventListener('mouseleave', e => {
      this.handleKeyRelease(keyCode);
    });

    // Enter or Space on a focused key: the mouse events above do not come from the keyboard
    keyElement.addEventListener('click', e => {
      if (e.detail !== 0) return;
      this.handleKeyPress(keyCode);
      this.handleKeyRelease(keyCode);
    });

    // Prevent context menu
    keyElement.addEventListener('contextmenu', e => {
      e.preventDefault();
    });

    return keyElement;
  }

  /**
   * Handle key press
   */
  handleKeyPress(keyCode) {
    // Handle special keys
    if (keyCode === 'ShiftLeft' || keyCode === 'ShiftRight') {
      this.isShiftPressed = true;
      this.updateShiftState();
    }

    // Add pressed state
    this.pressedKeys.add(keyCode);
    this.updateKeyVisualState(keyCode, true);

    // Call callback
    if (this.callbacks.onKeyPress) {
      this.callbacks.onKeyPress(keyCode, this.isShiftPressed);
    }
  }

  /**
   * Handle key release
   */
  handleKeyRelease(keyCode) {
    // Handle special keys
    if (keyCode === 'ShiftLeft' || keyCode === 'ShiftRight') {
      this.isShiftPressed = false;
      this.updateShiftState();
    }

    // Remove pressed state
    this.pressedKeys.delete(keyCode);
    this.updateKeyVisualState(keyCode, false);

    // Call callback
    if (this.callbacks.onKeyRelease) {
      this.callbacks.onKeyRelease(keyCode, this.isShiftPressed);
    }
  }

  /**
   * Update shift state visual
   */
  updateShiftState() {
    const shiftKeys = this.container.querySelectorAll('[data-key="ShiftLeft"], [data-key="ShiftRight"]');
    shiftKeys.forEach(key => {
      key.classList.toggle('active', this.isShiftPressed);
    });

    // Update key displays
    this.container.classList.toggle('shift-active', this.isShiftPressed);
  }

  /**
   * Update key visual state
   */
  updateKeyVisualState(keyCode, isPressed) {
    const keyElement = this.getKeyElement(keyCode);
    if (keyElement) {
      keyElement.classList.toggle('pressed', isPressed);
    }
  }

  /**
   * Light a key while it is held; a quick press stays visible for a moment
   */
  holdKey(keyCode) {
    this.getKeyElement(keyCode)?.classList.add('highlighted');
    this.heldKeys.set(keyCode, performance.now());
  }

  /**
   * Put the light out
   */
  releaseKey(keyCode) {
    const heldFor = performance.now() - (this.heldKeys.get(keyCode) ?? 0);
    this.heldKeys.delete(keyCode);
    setTimeout(() => {
      if (!this.heldKeys.has(keyCode)) this.getKeyElement(keyCode)?.classList.remove('highlighted');
    }, Math.max(0, SHORTEST_LIGHT_MS - heldFor));
  }

  /**
   * Light the key of a character that came without a real key: from a phone or from the example
   */
  flashCharacter(character, layoutIds) {
    if (performance.now() - this.lastRealKeyAt < SHORTEST_LIGHT_MS) return;
    const all = [...layoutIds, ...this.keyboardLayouts.getLayoutIds()].map(id => this.keyboardLayouts.getLayout(id));
    const keyCode = keyFromCharacter(character, all);
    if (!keyCode) return;
    this.holdKey(keyCode);
    this.releaseKey(keyCode);
  }

  /**
   * Find a key by its id; ids such as \\ and " do not fit into a CSS selector
   */
  getKeyElement(keyCode) {
    return [...this.container.querySelectorAll('.keyboard-key')].find(key => key.dataset.key === keyCode);
  }

  /**
   * Set current layout
   */
  setLayout(layoutId) {
    if (this.currentLayout !== layoutId) {
      this.currentLayout = layoutId;
      this.render();
    }
  }

  /**
   * Set current skin
   */
  setSkin(skinId) {
    if (this.skins[skinId] && this.currentSkin !== skinId) {
      this.currentSkin = skinId;
      this.render();
    }
  }

  /**
   * Set callbacks
   */
  setCallbacks(callbacks) {
    this.callbacks = { ...this.callbacks, ...callbacks };
  }

  /**
   * Setup event listeners for physical keyboard
   */
  setupEventListeners() {
    document.addEventListener('keydown', e => {
      const keyCode = keyFromCode(e.code);
      this.updateShift(e.shiftKey);
      if (!keyCode) return;
      this.lastRealKeyAt = performance.now();
      if (!e.repeat) this.holdKey(keyCode);
    });

    document.addEventListener('keyup', e => {
      this.updateShift(e.shiftKey);
      const keyCode = keyFromCode(e.code);
      if (keyCode) this.releaseKey(keyCode);
      // macOS does not report the release of keys that were pressed together with Command
      if (e.key === 'Meta') this.releaseAll();
    });

    window.addEventListener('blur', () => this.releaseAll());
  }

  /**
   * Put out every light, for example when the window loses the focus
   */
  releaseAll() {
    [...this.heldKeys.keys()].forEach(keyCode => this.releaseKey(keyCode));
    this.updateShift(false);
  }

  /**
   * Show the upper characters while Shift is held
   */
  updateShift(isPressed) {
    if (isPressed === this.isShiftPressed) return;
    this.isShiftPressed = isPressed;
    this.updateShiftState();
  }

  /**
   * Get current layout
   */
  getCurrentLayout() {
    return this.currentLayout;
  }

  /**
   * Get current skin
   */
  getCurrentSkin() {
    return this.currentSkin;
  }

  /**
   * Get available skins
   */
  getAvailableSkins() {
    return Object.keys(this.skins);
  }
}

// Export for use in other modules
window.VirtualKeyboard = VirtualKeyboard;
