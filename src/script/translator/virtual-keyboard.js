/**
 * Virtual Keyboard Component for Layout Translator
 * Displays an interactive virtual keyboard with different skins
 */

class VirtualKeyboard {
    constructor(containerId, keyboardLayouts) {
        this.container = document.getElementById(containerId);
        this.keyboardLayouts = keyboardLayouts;
        this.currentLayout = 'qwerty-en';
        this.currentSkin = 'modern';
        this.isShiftPressed = false;
        this.pressedKeys = new Set();
        this.callbacks = {
            onKeyPress: null,
            onKeyRelease: null
        };

        this.skins = {
            modern: 'keyboard-modern',
            classic: 'keyboard-classic',
            minimal: 'keyboard-minimal'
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
        keyElement.className = `keyboard-key ${className}`;
        keyElement.setAttribute('data-key', keyCode);

        // Set display text
        if (layout && layout.keys[keyCode]) {
            const normalChar = layout.keys[keyCode];
            const shiftChar = layout.shiftKeys[keyCode];

            if (normalChar !== shiftChar) {
                // Show both characters
                keyElement.innerHTML = `
                    <span class="key-shift">${shiftChar}</span>
                    <span class="key-normal">${normalChar}</span>
                `;
            } else {
                keyElement.textContent = normalChar;
            }
        } else {
            keyElement.textContent = displayText;
        }

        // Add event listeners
        keyElement.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.handleKeyPress(keyCode);
        });

        keyElement.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.handleKeyRelease(keyCode);
        });

        keyElement.addEventListener('mouseleave', (e) => {
            this.handleKeyRelease(keyCode);
        });

        // Prevent context menu
        keyElement.addEventListener('contextmenu', (e) => {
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
        const keyElement = this.container.querySelector(`[data-key="${keyCode}"]`);
        if (keyElement) {
            keyElement.classList.toggle('pressed', isPressed);
        }
    }

    /**
     * Highlight a key (for physical keyboard feedback)
     */
    highlightKey(keyCode, duration = 100) {
        const keyElement = this.container.querySelector(`[data-key="${keyCode}"]`);
        if (keyElement) {
            // Remove any existing highlight
            keyElement.classList.remove('highlighted');
            
            // Add highlight with a small delay to ensure smooth animation
            requestAnimationFrame(() => {
                keyElement.classList.add('highlighted');
                
                // Remove highlight after duration
                setTimeout(() => {
                    keyElement.classList.remove('highlighted');
                }, duration);
            });
        }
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
        // Listen for physical keyboard events
        document.addEventListener('keydown', (e) => {
            this.handlePhysicalKeyDown(e);
        });

        document.addEventListener('keyup', (e) => {
            this.handlePhysicalKeyUp(e);
        });
    }

    /**
     * Handle physical keyboard key down
     */
    handlePhysicalKeyDown(e) {
        // Prevent default for certain keys to avoid browser shortcuts
        if (['Tab', 'Enter', 'Backspace'].includes(e.code)) {
            // Only prevent default if focus is on input areas
            const activeElement = document.activeElement;
            if (activeElement && (activeElement.tagName === 'TEXTAREA' || activeElement.tagName === 'INPUT')) {
                // Let the input handle these keys
                return;
            }
        }

        // Map physical key code to our key code
        const keyCode = this.mapPhysicalKeyCode(e.code, e.key);
        if (keyCode) {
            this.highlightKey(keyCode);

            // Update shift state
            if (e.shiftKey !== this.isShiftPressed) {
                this.isShiftPressed = e.shiftKey;
                this.updateShiftState();
            }
        }
    }

    /**
     * Handle physical keyboard key up
     */
    handlePhysicalKeyUp(e) {
        // Update shift state
        if (e.shiftKey !== this.isShiftPressed) {
            this.isShiftPressed = e.shiftKey;
            this.updateShiftState();
        }
    }

    /**
     * Map physical key code to our key code
     */
    mapPhysicalKeyCode(code, key) {
        // Direct mappings for special keys
        const specialMappings = {
            'ShiftLeft': 'ShiftLeft',
            'ShiftRight': 'ShiftRight',
            'Enter': 'Enter',
            'Backspace': 'Backspace',
            'Tab': 'Tab',
            'Space': ' ',
            'ControlLeft': 'ControlLeft',
            'ControlRight': 'ControlRight',
            'AltLeft': 'AltLeft',
            'AltRight': 'AltRight',
            'CapsLock': 'CapsLock',
            'Escape': 'Escape',
            'Delete': 'Delete',
            'ArrowUp': 'ArrowUp',
            'ArrowDown': 'ArrowDown',
            'ArrowLeft': 'ArrowLeft',
            'ArrowRight': 'ArrowRight',
            'Home': 'Home',
            'End': 'End',
            'PageUp': 'PageUp',
            'PageDown': 'PageDown'
        };

        if (specialMappings[code]) {
            return specialMappings[code];
        }

        // For regular keys, use the key value (lowercase)
        if (key.length === 1) {
            return key.toLowerCase();
        }

        // Handle number keys
        if (code.startsWith('Digit')) {
            return key;
        }

        // Handle letter keys
        if (code.startsWith('Key')) {
            return key.toLowerCase();
        }

        // Handle punctuation and other keys
        const punctuationMappings = {
            'Comma': ',',
            'Period': '.',
            'Slash': '/',
            'Semicolon': ';',
            'Quote': "'",
            'BracketLeft': '[',
            'BracketRight': ']',
            'Backslash': '\\',
            'Minus': '-',
            'Equal': '=',
            'Backquote': '`'
        };

        if (punctuationMappings[code]) {
            return punctuationMappings[code];
        }

        return null;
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