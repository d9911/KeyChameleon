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
            keysPressed: null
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
        // Initialize i18n system with translator-specific translations
        this.i18nManager = new I18nManager();
        
        // Override the translation loading to use translator translations
        this.i18nManager.loadTranslation = async (lang) => {
            try {
                const response = await fetch(`src/i18n/${lang}.json`);
                if (!response.ok) {
                    throw new Error(`Failed to load ${lang}.json: ${response.status}`);
                }
                
                const translations = await response.json();
                this.i18nManager.translations[lang] = translations;
                
                console.log(`Loaded translator translations for ${lang}`);
            } catch (error) {
                console.error(`Failed to load translator translations for ${lang}:`, error);
                
                // Provide fallback translations
                if (lang === this.i18nManager.fallbackLang) {
                    this.i18nManager.translations[lang] = this.getTranslatorFallbackTranslations();
                }
            }
        };
        
        // Initialize the template systems
        window.i18nManager = this.i18nManager;
        window.themeManager = new ThemeManager();
        window.responsiveManager = new ResponsiveManager();
        
        // Wait for i18n to load
        await this.waitForI18nLoad();
    }
    
    /**
     * Wait for i18n system to fully load
     */
    async waitForI18nLoad() {
        return new Promise((resolve) => {
            const checkLoaded = () => {
                if (this.i18nManager.translations && 
                    Object.keys(this.i18nManager.translations).length > 0) {
                    resolve();
                    return;
                }
                setTimeout(checkLoaded, 100);
            };
            
            checkLoaded();
            
            // Fallback timeout
            setTimeout(resolve, 3000);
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
            languageSelect: document.getElementById('languageSelect'),
            themeToggle: document.getElementById('themeToggle')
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
        
        // Set up translator callbacks
        this.layoutTranslator.setCallbacks({
            onStatisticsUpdate: (stats) => this.updateStatistics(stats)
        });
        
        // Set up virtual keyboard callbacks
        this.virtualKeyboard.setCallbacks({
            onKeyPress: (keyCode, isShifted) => this.handleVirtualKeyPress(keyCode, isShifted)
        });
        
        console.log('Translator components initialized');
    }
    
    /**
     * Set up event listeners
     */
    setupEventListeners() {
        // Layout selectors
        if (this.elements.sourceLayout) {
            this.elements.sourceLayout.addEventListener('change', (e) => {
                const newValue = e.target.value;
                this.layoutTranslator.setSourceLayout(newValue);
                this.translateCurrentInput();
                
                // Save settings
                const currentSettings = this.loadSettings();
                currentSettings.sourceLayout = newValue;
                this.saveSettings(currentSettings);
            });
        }
        
        if (this.elements.targetLayout) {
            this.elements.targetLayout.addEventListener('change', (e) => {
                const newValue = e.target.value;
                this.layoutTranslator.setTargetLayout(newValue);
                this.virtualKeyboard.setLayout(newValue);
                this.translateCurrentInput();
                
                // Save settings
                const currentSettings = this.loadSettings();
                currentSettings.targetLayout = newValue;
                this.saveSettings(currentSettings);
            });
        }
        
        // Keyboard skin selector
        if (this.elements.keyboardSkin) {
            this.elements.keyboardSkin.addEventListener('change', (e) => {
                const newValue = e.target.value;
                this.virtualKeyboard.setSkin(newValue);
                
                // Save settings
                const currentSettings = this.loadSettings();
                currentSettings.keyboardSkin = newValue;
                this.saveSettings(currentSettings);
            });
        }
        
        // Input text area
        if (this.elements.inputText) {
            this.elements.inputText.addEventListener('input', (e) => {
                this.handleTextInput(e);
            });
            
            this.elements.inputText.addEventListener('keydown', (e) => {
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
            this.elements.languageSelect.addEventListener('change', (e) => {
                this.i18nManager.setLanguage(e.target.value);
            });
        }
        
        if (this.elements.themeToggle) {
            this.elements.themeToggle.addEventListener('click', () => {
                window.themeManager.toggleTheme();
            });
        }
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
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
        document.addEventListener('themeChanged', (e) => {
            console.log(`Theme changed to: ${e.detail.theme}`);
        });
        
        // Listen for breakpoint changes
        document.addEventListener('breakpointChanged', (e) => {
            this.handleBreakpointChange(e.detail);
        });
    }
    
    /**
     * Initialize UI state
     */
    initializeUIState() {
        // Load saved settings or use defaults
        const savedSettings = this.loadSettings();
        
        // Set source layout
        if (this.elements.sourceLayout) {
            this.elements.sourceLayout.value = savedSettings.sourceLayout || 'qwerty-en';
        }
        
        // Set target layout
        if (this.elements.targetLayout) {
            this.elements.targetLayout.value = savedSettings.targetLayout || 'qwerty-ru';
            this.virtualKeyboard.setLayout(savedSettings.targetLayout || 'qwerty-ru');
        }
        
        // Set keyboard skin
        if (this.elements.keyboardSkin) {
            this.elements.keyboardSkin.value = savedSettings.keyboardSkin || 'modern';
            if (this.virtualKeyboard) {
                this.virtualKeyboard.setSkin(savedSettings.keyboardSkin || 'modern');
            }
        }
        
        // Initialize statistics
        this.updateStatistics({
            charactersTyped: 0,
            wordsTranslated: 0,
            keysPressed: 0
        });
        
        // Set initial focus
        if (this.elements.inputText) {
            this.elements.inputText.focus();
        }
    }
    
    /**
     * Load settings from localStorage
     */
    loadSettings() {
        try {
            const savedSettings = localStorage.getItem('keyboard-translator-settings');
            if (savedSettings) {
                return JSON.parse(savedSettings);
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
        const translatedText = this.layoutTranslator.translateText(inputText);
        
        if (this.elements.outputText) {
            this.elements.outputText.value = translatedText;
        }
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
        if (this.elements.inputText && keyCode.length === 1) {
            const translatedChar = this.layoutTranslator.handleKeyPress(keyCode, isShifted);
            this.insertCharacterAtCursor(this.elements.inputText, translatedChar);
            
            // Trigger input event to update translation
            this.elements.inputText.dispatchEvent(new Event('input'));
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
        if (this.elements.inputText && this.elements.outputText) {
            const inputText = this.elements.inputText.value;
            const translatedText = this.layoutTranslator.translateText(inputText);
            this.elements.outputText.value = translatedText;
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
            
            this.layoutTranslator.setSourceLayout(targetValue);
            this.layoutTranslator.setTargetLayout(sourceValue);
            this.virtualKeyboard.setLayout(sourceValue);
            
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
            'Enter': 'Enter',
            'Backspace': 'Backspace',
            'Tab': 'Tab',
            ' ': ' ',
            'Shift': 'ShiftLeft',
            'Control': 'ControlLeft',
            'Alt': 'AltLeft',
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
     * Get fallback translations for translator
     */
    getTranslatorFallbackTranslations() {
        return {
            page_title: "Keyboard Layout Translator",
            site_title: "Keyboard Translator",
            theme_toggle: "TogT",
            app_title: "Keyboard Layout Translator",
            app_description: "Type on your physical keyboard and see the output in different keyboard layouts.",
            source_layout: "Source Layout",
            target_layout: "Target Layout",
            keyboard_skin: "Keyboard Skin",
            input_label: "Type here (your physical keyboard)",
            input_placeholder: "Start typing...",
            output_label: "Translated output",
            output_placeholder: "Translated text will appear here...",
            clear_button: "Clear",
            copy_button: "Copy",
            paste_button:"paste",
            virtual_keyboard_title: "Virtual Keyboard",
            keyboard_info: "Click on keys or type on your physical keyboard to see the translation in real-time.",
            characters_typed: "Characters Typed",
            words_translated: "Words Translated",
            keys_pressed: "Keys Pressed",
            footer_about: "About This Project",
            footer_description: "A keyboard layout translator built with the i18n Layout Template.",
            footer_author: "Author",
            footer_built_by: "Built by Kilo Code",
            footer_contact: "Contact",
            footer_links: "Links",
            footer_reviews: "Reviews",
            footer_history: "Project History",
            footer_docs: "Documentation",
            footer_template: "Layout Template",
            footer_copyright: "© 2024 Keyboard Layout Translator. All rights reserved.",
            light_theme: "Light theme",
            dark_theme: "Dark theme"
        };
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
                version: '1.0.0'
            }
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
            statistics: this.layoutTranslator?.getStatistics()
        };
    }
}

// Initialize the translator app
const keyboardTranslatorApp = new KeyboardTranslatorApp();

// Export for external use
window.keyboardTranslatorApp = keyboardTranslatorApp;
window.KeyboardTranslatorApp = KeyboardTranslatorApp;