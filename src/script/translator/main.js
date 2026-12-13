/**
 * Main JavaScript file for Keyboard Layout Translator App
 * Integrates the template with translator functionality
 */

class KeyboardTranslatorApp {
  constructor() {
    this.keyboardLayouts = null;
    this.virtualKeyboard = null;
    this.layoutTranslator = null;
    this.i18nManager = null;
    this.gameModeManager = null;
    this.isInitialized = false;

    // DOM elements
    this.elements = {
      sourceLayout: null,
      targetLayout: null,
      keyboardSkin: null,
      inputText: null,
      outputText: null,
      charactersTyped: null,
      wordsTranslated: null,
      keysPressed: null,
    };

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }

  /**
   * Initialize the translator app
   */
  async init() {
    try {
      console.log('Initializing Keyboard Translator App...');

      // Initialize core systems
      await this.initializeSystems();

      // Get DOM elements
      this.getDOMElements();

      // Initialize translator components
      this.initializeTranslator();

      // Set up event listeners
      this.setupEventListeners();

      // Set up cross-system communication
      this.setupCrossSystemCommunication();

      // Initialize UI state
      this.initializeUIState();

      this.isInitialized = true;

      // Dispatch initialization complete event
      this.dispatchInitializationEvent();

      console.log('Keyboard Translator App initialized successfully');
    } catch (error) {
      console.error('Failed to initialize Keyboard Translator App:', error);
    }
  }

  /**
   * Initialize core systems (template + i18n)
   */
  async initializeSystems() {
    // Check if i18nManager already exists (from base template)
    if (window.i18nManager) {
      console.log('Using existing i18nManager from base template');
      this.i18nManager = window.i18nManager;

      // Replace base translations with KeyChameleon translations
      await this.loadKeyChameleonTranslations();

      // Add t method alias if it doesn't exist
      if (!this.i18nManager.t && this.i18nManager.getTranslation) {
        this.i18nManager.t = this.i18nManager.getTranslation.bind(this.i18nManager);
      }

      // Force UI update after a short delay to ensure translations are loaded
      setTimeout(() => {
        if (this.i18nManager.updateContent) {
          this.i18nManager.updateContent();
          console.log('Forced UI update after KeyChameleon initialization');
        }
      }, 500);
    } else {
      console.log('Creating new i18nManager for KeyChameleon');
      // Initialize i18n system with translator-specific translations
      this.i18nManager = new I18nManager();

      // Override the translation loading to use translator translations from JSON files
      this.i18nManager.loadTranslation = async lang => {
        try {
          const translations = await this.loadTranslationsFromJSON(lang);
          this.i18nManager.translations[lang] = translations;
          console.log(`✅ Loaded translator translations for ${lang} from JSON`);
        } catch (error) {
          console.error(`❌ Failed to load translator translations for ${lang}:`, error);
          console.warn(`⚠️ No translations available for ${lang}. Please ensure src/i18n/${lang}.json exists and is accessible.`);
          // Don't set any translations if JSON loading fails
          // This ensures the application fails gracefully and shows the issue
        }
      };

      // Wait for i18n to load
      await this.waitForI18nLoad();

      // Add t method alias if it doesn't exist
      if (!this.i18nManager.t && this.i18nManager.getTranslation) {
        this.i18nManager.t = this.i18nManager.getTranslation.bind(this.i18nManager);
      }
    }

    // Initialize the template systems (or use existing ones)
    window.i18nManager = this.i18nManager;
    window.themeManager = window.themeManager || new ThemeManager();
    window.responsiveManager = window.responsiveManager || new ResponsiveManager();
  }

  /**
   * Load KeyChameleon translations from JSON files
   */
  async loadKeyChameleonTranslations() {
    const languages = [this.i18nManager.getCurrentLanguage()];

    for (const lang of languages) {
      try {
        // Load translations directly from JSON files
        const translations = await this.loadTranslationsFromJSON(lang);
        this.i18nManager.translations[lang] = translations;
        console.log(`✅ Loaded KeyChameleon translations for ${lang} from JSON`);
      } catch (error) {
        console.error(`❌ Failed to load ${lang} translations from JSON:`, error);
        console.warn(`⚠️ No translations available for ${lang}. Please ensure src/i18n/${lang}.json exists and is accessible.`);
        // Don't set any translations if JSON loading fails
        // This ensures the application fails gracefully and shows the issue
      }
    }

    // Force update the UI with new translations
    if (this.i18nManager.updateContent) {
      this.i18nManager.updateContent();
    }

    // Also trigger language change event to force UI update
    if (this.i18nManager.dispatchLanguageChangeEvent) {
      this.i18nManager.dispatchLanguageChangeEvent();
    }

    console.log('✅ KeyChameleon translations loaded and UI updated');
  }

  /**
   * Wait for i18n system to fully load
   */
  async waitForI18nLoad() {
    return new Promise(resolve => {
      const checkLoaded = () => {
        if (this.i18nManager.translations && Object.keys(this.i18nManager.translations).length > 0) {
          resolve();
          return;
        }
        setTimeout(checkLoaded, 100);
      };

      checkLoaded();
    });
  }

  /**
   * Get DOM elements
   */
  getDOMElements() {
    this.elements = {
      sourceLayout: document.getElementById('sourceLayout'),
      targetLayout: document.getElementById('targetLayout'),
      keyboardSkin: document.getElementById('keyboardSkin'),
      inputText: document.getElementById('inputText'),
      outputText: document.getElementById('outputText'),
      charactersTyped: document.getElementById('charactersTyped'),
      wordsTranslated: document.getElementById('wordsTranslated'),
      keysPressed: document.getElementById('keysPressed'),
      languageSelect: document.getElementById('language-select'),
      themeToggle: document.getElementById('theme-toggle'),
    };
  }

  /**
   * Initialize translator components
   */
  initializeTranslator() {
    // Initialize keyboard layouts
    this.keyboardLayouts = new KeyboardLayouts();
    // Initialize layout translator
    this.layoutTranslator = new LayoutTranslator(this.keyboardLayouts);
    // Initialize virtual keyboard
    this.virtualKeyboard = new VirtualKeyboard('virtualKeyboard', this.keyboardLayouts);
    // Initialize game mode manager
    this.gameModeManager = new GameModeManager();

    // Set up translator callbacks
    this.layoutTranslator.setCallbacks({
      onStatisticsUpdate: stats => this.updateStatistics(stats),
    });

    // Set up virtual keyboard callbacks
    this.virtualKeyboard.setCallbacks({
      onKeyPress: (keyCode, isShifted) => this.handleVirtualKeyPress(keyCode, isShifted),
    });

    console.log('Translator components initialized');
  }

  /**
   * Set up event listeners
   */
  setupEventListeners() {
    // Layout selectors
    if (this.elements.sourceLayout) {
      this.elements.sourceLayout.addEventListener('change', e => {
        const newValue = e.target.value;

        if (this.layoutTranslator) {
          this.layoutTranslator.setSourceLayout(newValue);
          this.translateCurrentInput();
        }

        // Save settings
        const currentSettings = this.loadSettings();
        currentSettings.sourceLayout = newValue;
        this.saveSettings(currentSettings);
      });
    }

    if (this.elements.targetLayout) {
      this.elements.targetLayout.addEventListener('change', e => {
        const newValue = e.target.value;

        if (this.layoutTranslator) {
          this.layoutTranslator.setTargetLayout(newValue);
        }
        if (this.virtualKeyboard) {
          this.virtualKeyboard.setLayout(newValue);
        }
        this.translateCurrentInput();

        // Save settings
        const currentSettings = this.loadSettings();
        currentSettings.targetLayout = newValue;
        this.saveSettings(currentSettings);
      });
    }

    // Keyboard skin selector
    if (this.elements.keyboardSkin) {
      this.elements.keyboardSkin.addEventListener('change', e => {
        const newValue = e.target.value;

        if (this.virtualKeyboard) {
          this.virtualKeyboard.setSkin(newValue);
        }

        // Save settings
        const currentSettings = this.loadSettings();
        currentSettings.keyboardSkin = newValue;
        this.saveSettings(currentSettings);
      });
    }

    // Input text area
    if (this.elements.inputText) {
      this.elements.inputText.addEventListener('input', e => {
        this.handleTextInput(e);
      });

      this.elements.inputText.addEventListener('keydown', e => {
        this.handleKeyDown(e);
      });
    }

    // Clear input button
    const clearInputBtn = document.getElementById('clearInputBtn');
    if (clearInputBtn) {
      clearInputBtn.addEventListener('click', () => {
        this.clearInput();
      });
    }

    // Copy input button
    const copyInputBtn = document.getElementById('copyInputBtn');
    if (copyInputBtn) {
      copyInputBtn.addEventListener('click', () => {
        this.copyInput();
      });
    }

    // Paste input button
    const pasteInputBtn = document.getElementById('pasteInputBtn');
    if (pasteInputBtn && this.elements.inputText) {
      pasteInputBtn.addEventListener('click', async () => {
        try {
          const text = await navigator.clipboard.readText();
          const input = this.elements.inputText;
          // Вставить текст в позицию курсора, если поддерживается
          if (typeof input.selectionStart === 'number' && typeof input.selectionEnd === 'number') {
            const start = input.selectionStart;
            const end = input.selectionEnd;
            const value = input.value;
            input.value = value.slice(0, start) + text + value.slice(end);
            // Переместить курсор после вставленного текста
            input.selectionStart = input.selectionEnd = start + text.length;
          } else {
            // Если нет поддержки selectionStart, просто добавить в конец
            input.value += text;
          }
          input.dispatchEvent(new Event('input', { bubbles: true }));
        } catch (err) {
          this.showFeedback('Не удалось вставить из буфера обмена', 'error');
        }
      });
    }

    // Copy output button
    const copyOutputBtn = document.getElementById('copyOutputBtn');
    if (copyOutputBtn) {
      copyOutputBtn.addEventListener('click', () => {
        this.copyOutput();
      });
    }

    // Template event listeners (language and theme)
    if (this.elements.languageSelect) {
      this.elements.languageSelect.addEventListener('change', e => {
        this.i18nManager.setLanguage(e.target.value);
      });
    }

    if (this.elements.themeToggle) {
      this.elements.themeToggle.addEventListener('click', () => {
        window.themeManager.toggleTheme();
      });
    }

    // Keyboard shortcuts
    document.addEventListener('keydown', e => {
      this.handleGlobalKeyDown(e);
    });
  }

  /**
   * Set up cross-system communication
   */
  setupCrossSystemCommunication() {
    // Listen for language changes to update UI
    document.addEventListener('languageChanged', () => {
      // Update any dynamic content that might need refreshing
      this.updateUILabels();
    });

    // Listen for theme changes
    document.addEventListener('themeChanged', e => {
      console.log(`Theme changed to: ${e.detail.theme}`);
    });

    // Listen for breakpoint changes
    document.addEventListener('breakpointChanged', e => {
      this.handleBreakpointChange(e.detail);
    });
  }

  /**
   * Initialize UI state
   */
  initializeUIState() {
    // Load saved settings or use defaults
    const savedSettings = this.loadSettings();

    // Get default values
    const sourceLayout = savedSettings.sourceLayout || 'qwerty-en';
    const targetLayout = savedSettings.targetLayout || 'qwerty-ru';
    const keyboardSkin = savedSettings.keyboardSkin || 'modern';

    // Set source layout
    if (this.elements.sourceLayout) {
      this.elements.sourceLayout.value = sourceLayout;
    }

    // Set target layout
    if (this.elements.targetLayout) {
      this.elements.targetLayout.value = targetLayout;
    }

    // Apply layouts to translator and virtual keyboard
    if (this.layoutTranslator) {
      this.layoutTranslator.setSourceLayout(sourceLayout);

      this.layoutTranslator.setTargetLayout(targetLayout);
    } else {
      console.warn('layoutTranslator not initialized yet');
    }

    if (this.virtualKeyboard) {
      this.virtualKeyboard.setLayout(targetLayout);

      this.virtualKeyboard.setSkin(keyboardSkin);
    } else {
      console.warn('virtualKeyboard not initialized yet');
    }

    // Set keyboard skin
    if (this.elements.keyboardSkin) {
      this.elements.keyboardSkin.value = keyboardSkin;
    }

    // Initialize statistics
    this.updateStatistics({
      charactersTyped: 0,
      wordsTranslated: 0,
      keysPressed: 0,
    });

    // Set initial focus
    if (this.elements.inputText) {
      this.elements.inputText.focus();
    }

    // Apply current translation if there's any input text
    this.translateCurrentInput();
  }

  /**
   * Load settings from localStorage
   */
  loadSettings() {
    try {
      const savedSettings = localStorage.getItem('keyboard-translator-settings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);

        return parsed;
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage:', error);
    }

    return {};
  }

  /**
   * Save settings to localStorage
   */
  saveSettings(settings) {
    try {
      localStorage.setItem('keyboard-translator-settings', JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error);
    }
  }

  /**
   * Handle text input
   */
  handleTextInput(event) {
    const inputText = event.target.value;
    const previousText = event.target.dataset.previousValue || '';

    if (this.layoutTranslator) {
      const translatedText = this.layoutTranslator.translateText(inputText);

      if (this.elements.outputText) {
        this.elements.outputText.value = translatedText;
      }

      // Track game mode statistics
      if (this.gameModeManager && this.gameModeManager.isActive()) {
        // Track character changes
        if (inputText.length > previousText.length) {
          // Character was added
          const newChar = inputText[previousText.length];
          // For now, we'll assume correct input since we don't have expected text
          // In a real typing test, you'd compare with expected text
          this.gameModeManager.trackCharacterInput(newChar, newChar);

          // Check for word completion (space or punctuation)
          if (/[\s.,!?;:]/.test(newChar)) {
            this.gameModeManager.trackWordCompletion();
          }
        }
      }
    } else {
      console.warn('layoutTranslator not available for text input');
    }

    // Store current value for next comparison
    event.target.dataset.previousValue = inputText;
  }

  /**
   * Handle key down events
   */
  handleKeyDown(event) {
    // Update statistics
    if (this.layoutTranslator) {
      this.layoutTranslator.incrementKeysPressed();
    }

    // Let the virtual keyboard highlight the pressed key
    const keyCode = this.mapEventToKeyCode(event);
    if (keyCode && this.virtualKeyboard) {
      this.virtualKeyboard.highlightKey(keyCode);
    }
  }

  /**
   * Handle virtual keyboard key press
   */
  handleVirtualKeyPress(keyCode, isShifted) {
    // Insert the character into the input field
    if (this.elements.inputText && keyCode.length === 1 && this.layoutTranslator) {
      const translatedChar = this.layoutTranslator.handleKeyPress(keyCode, isShifted);
      this.insertCharacterAtCursor(this.elements.inputText, translatedChar);

      // Trigger input event to update translation
      this.elements.inputText.dispatchEvent(new Event('input'));
    } else {
      console.warn('Cannot handle virtual key press:', {
        keyCode,
        isShifted,
        hasInputText: !!this.elements.inputText,
        hasLayoutTranslator: !!this.layoutTranslator,
      });
    }
  }

  /**
   * Handle global keyboard shortcuts
   */
  handleGlobalKeyDown(event) {
    // Ctrl/Cmd + E to focus input field
    if ((event.ctrlKey || event.metaKey) && event.key === 'e') {
      event.preventDefault();
      if (this.elements.inputText) {
        this.elements.inputText.focus();
      }
    }

    // Ctrl/Cmd + Shift + S to swap layouts
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'S') {
      event.preventDefault();
      this.swapLayouts();
    }

    // Ctrl/Cmd + Shift + R to reset statistics
    if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key === 'R') {
      event.preventDefault();
      this.resetStatistics();
    }
  }

  /**
   * Handle breakpoint changes
   */
  handleBreakpointChange(detail) {
    // Adjust UI based on breakpoint
    if (detail.isMobile) {
      // Mobile-specific adjustments
      console.log('Switched to mobile layout');
    } else if (detail.isTablet) {
      // Tablet-specific adjustments
      console.log('Switched to tablet layout');
    } else {
      // Desktop-specific adjustments
      console.log('Switched to desktop layout');
    }
  }

  /**
   * Translate current input
   */
  translateCurrentInput() {
    if (this.elements.inputText && this.elements.outputText && this.layoutTranslator) {
      const inputText = this.elements.inputText.value;
      const translatedText = this.layoutTranslator.translateText(inputText);
      this.elements.outputText.value = translatedText;
    } else {
      console.warn('Cannot translate: missing elements or layoutTranslator');
    }
  }

  /**
   * Update statistics display
   */
  updateStatistics(stats) {
    if (this.elements.charactersTyped) {
      this.elements.charactersTyped.textContent = stats.charactersTyped.toLocaleString();
    }

    if (this.elements.wordsTranslated) {
      this.elements.wordsTranslated.textContent = stats.wordsTranslated.toLocaleString();
    }

    if (this.elements.keysPressed) {
      this.elements.keysPressed.textContent = stats.keysPressed.toLocaleString();
    }
  }

  /**
   * Reset statistics
   */
  resetStatistics() {
    this.layoutTranslator.resetStatistics();

    // Clear input and output
    if (this.elements.inputText) {
      this.elements.inputText.value = '';
    }

    if (this.elements.outputText) {
      this.elements.outputText.value = '';
    }
  }

  /**
   * Swap source and target layouts
   */
  swapLayouts() {
    if (this.elements.sourceLayout && this.elements.targetLayout) {
      const sourceValue = this.elements.sourceLayout.value;
      const targetValue = this.elements.targetLayout.value;

      this.elements.sourceLayout.value = targetValue;
      this.elements.targetLayout.value = sourceValue;

      if (this.layoutTranslator) {
        this.layoutTranslator.setSourceLayout(targetValue);
        this.layoutTranslator.setTargetLayout(sourceValue);
      }

      if (this.virtualKeyboard) {
        this.virtualKeyboard.setLayout(sourceValue);
      }

      this.translateCurrentInput();

      // Save swapped settings
      const currentSettings = this.loadSettings();
      currentSettings.sourceLayout = targetValue;
      currentSettings.targetLayout = sourceValue;
      this.saveSettings(currentSettings);
    }
  }

  /**
   * Update UI labels (for language changes)
   */
  updateUILabels() {
    // This would update any dynamic labels that aren't handled by the template i18n system
    console.log('Updating UI labels for language change');
  }

  /**
   * Map keyboard event to key code
   */
  mapEventToKeyCode(event) {
    // Handle single character keys
    if (event.key.length === 1) {
      return event.key.toLowerCase();
    }

    // Handle special keys
    const specialKeys = {
      Enter: 'Enter',
      Backspace: 'Backspace',
      Tab: 'Tab',
      ' ': ' ',
      Shift: 'ShiftLeft',
      Control: 'ControlLeft',
      Alt: 'AltLeft',
      Escape: 'Escape',
      Delete: 'Delete',
      ArrowUp: 'ArrowUp',
      ArrowDown: 'ArrowDown',
      ArrowLeft: 'ArrowLeft',
      ArrowRight: 'ArrowRight',
      Home: 'Home',
      End: 'End',
      PageUp: 'PageUp',
      PageDown: 'PageDown',
    };

    return specialKeys[event.key] || null;
  }

  /**
   * Insert character at cursor position
   */
  insertCharacterAtCursor(textarea, character) {
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const value = textarea.value;

    textarea.value = value.substring(0, start) + character + value.substring(end);
    textarea.selectionStart = textarea.selectionEnd = start + character.length;
  }

  /**
   * Clear input text area
   */
  clearInput() {
    if (this.elements.inputText) {
      this.elements.inputText.value = '';
      this.elements.outputText.value = '';
      this.resetStatistics();
      this.elements.inputText.focus();

      // Show feedback
      this.showFeedback('Input cleared', 'success');
    }
  }

  /**
   * Copy input text to clipboard
   */
  async copyInput() {
    if (this.elements.inputText && this.elements.inputText.value.trim()) {
      try {
        await navigator.clipboard.writeText(this.elements.inputText.value);
        this.showFeedback('Input text copied to clipboard', 'success');
      } catch (error) {
        // Fallback for older browsers
        this.elements.inputText.select();
        this.elements.inputText.setSelectionRange(0, 99999);
        try {
          document.execCommand('copy');
          this.showFeedback('Input text copied to clipboard', 'success');
        } catch (fallbackError) {
          this.showFeedback('Failed to copy input text', 'error');
        }
      }
    } else {
      this.showFeedback('No input text to copy', 'warning');
    }
  }

  /**
   * Copy output text to clipboard
   */
  async copyOutput() {
    if (this.elements.outputText && this.elements.outputText.value.trim()) {
      try {
        await navigator.clipboard.writeText(this.elements.outputText.value);
        this.showFeedback('Text copied to clipboard', 'success');
      } catch (error) {
        // Fallback for older browsers
        this.elements.outputText.select();
        this.elements.outputText.setSelectionRange(0, 99999);
        try {
          document.execCommand('copy');
          this.showFeedback('Text copied to clipboard', 'success');
        } catch (fallbackError) {
          this.showFeedback('Failed to copy text', 'error');
        }
      }
    } else {
      this.showFeedback('No text to copy', 'warning');
    }
  }

  /**
   * Show feedback message to user
   */
  showFeedback(message, type = 'info') {
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = `feedback-message feedback-${type}`;
    feedback.textContent = message;

    // Add styles
    feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 1080;
            animation: slideIn 0.3s ease-out;
            max-width: 300px;
            word-wrap: break-word;
        `;

    // Set background color based on type
    switch (type) {
      case 'success':
        feedback.style.backgroundColor = 'var(--success-color)';
        break;
      case 'error':
        feedback.style.backgroundColor = 'var(--error-color)';
        break;
      case 'warning':
        feedback.style.backgroundColor = 'var(--warning-color)';
        break;
      default:
        feedback.style.backgroundColor = 'var(--primary-color)';
    }

    // Add to page
    document.body.appendChild(feedback);

    // Remove after 3 seconds
    setTimeout(() => {
      feedback.style.animation = 'slideOut 0.3s ease-in';
      setTimeout(() => {
        if (feedback.parentNode) {
          feedback.parentNode.removeChild(feedback);
        }
      }, 300);
    }, 3000);
  }

  /**
   * Load translations from JSON files
   * This method loads translations directly from src/i18n/*.json files
   */
  async loadTranslationsFromJSON(lang = 'en') {
    try {
      const response = await fetch(`src/i18n/${lang}.json`);
      if (!response.ok) {
        throw new Error(`Failed to load ${lang}.json: ${response.status}`);
      }

      const translations = await response.json();
      console.log(`✅ Loaded translations for ${lang} from JSON file`);
      return translations;
    } catch (error) {
      console.error(`❌ Failed to load translations for ${lang}:`, error);
      throw error;
    }
  }

  /**
   * Dispatch initialization complete event
   */
  dispatchInitializationEvent() {
    const event = new CustomEvent('translatorInitialized', {
      detail: {
        keyboardLayouts: this.keyboardLayouts,
        virtualKeyboard: this.virtualKeyboard,
        layoutTranslator: this.layoutTranslator,
        i18nManager: this.i18nManager,
        version: '1.0.0',
      },
    });

    document.dispatchEvent(event);
  }

  /**
   * Get app information
   */
  getInfo() {
    return {
      version: '1.0.0',
      initialized: this.isInitialized,
      currentLanguage: this.i18nManager?.getCurrentLanguage(),
      sourceLayout: this.layoutTranslator?.getSourceLayout(),
      targetLayout: this.layoutTranslator?.getTargetLayout(),
      keyboardSkin: this.virtualKeyboard?.getCurrentSkin(),
      statistics: this.layoutTranslator?.getStatistics(),
    };
  }
}

// Initialize the translator app when DOM is ready
document.addEventListener('DOMContentLoaded', async function () {
  console.log('DOM loaded, initializing KeyChameleon...');

  try {
    const keyboardTranslatorApp = new KeyboardTranslatorApp();

    // Export for external use
    window.keyboardTranslatorApp = keyboardTranslatorApp;
    window.KeyboardTranslatorApp = KeyboardTranslatorApp;

    console.log('KeyChameleon initialized successfully');
  } catch (error) {
    console.error('Failed to initialize KeyChameleon:', error);
  }
});

// Also export the class for manual initialization
window.KeyboardTranslatorApp = KeyboardTranslatorApp;
