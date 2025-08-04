/**
 * Layout Translator Engine
 * Handles real-time translation between keyboard layouts
 */

class LayoutTranslator {
    constructor(keyboardLayouts) {
        this.keyboardLayouts = keyboardLayouts;
        this.sourceLayout = 'qwerty-en';
        this.targetLayout = 'qwerty-ru';
        this.isEnabled = true;
        this.statistics = {
            charactersTyped: 0,
            wordsTranslated: 0,
            keysPressed: 0
        };
        
        this.callbacks = {
            onTranslation: null,
            onStatisticsUpdate: null
        };
        
        this.init();
    }
    
    /**
     * Initialize the translator
     */
    init() {
        console.log('Layout translator initialized');
    }
    
    /**
     * Set source layout
     */
    setSourceLayout(layoutId) {
        if (this.keyboardLayouts.getLayout(layoutId)) {
            this.sourceLayout = layoutId;
            console.log('Source layout set to:', layoutId);
        } else {
            console.warn('Invalid source layout:', layoutId);
        }
    }
    
    /**
     * Set target layout
     */
    setTargetLayout(layoutId) {
        if (this.keyboardLayouts.getLayout(layoutId)) {
            this.targetLayout = layoutId;
            console.log('Target layout set to:', layoutId);
        } else {
            console.warn('Invalid target layout:', layoutId);
        }
    }
    
    /**
     * Enable or disable translation
     */
    setEnabled(enabled) {
        this.isEnabled = enabled;
    }
    
    /**
     * Translate a single character
     */
    translateCharacter(char, isShifted = false) {
        if (!this.isEnabled || this.sourceLayout === this.targetLayout) {
            return char;
        }
        
        return this.keyboardLayouts.translateCharacter(
            char,
            this.sourceLayout,
            this.targetLayout,
            isShifted
        );
    }
    
    /**
     * Translate a string of text
     */
    translateText(text) {
        if (!this.isEnabled || this.sourceLayout === this.targetLayout) {
            return text;
        }
        
        const translatedText = this.keyboardLayouts.translateString(
            text,
            this.sourceLayout,
            this.targetLayout
        );
        
        // Update statistics
        this.updateStatistics(text, translatedText);
        
        // Call callback
        if (this.callbacks.onTranslation) {
            this.callbacks.onTranslation(text, translatedText);
        }
        
        return translatedText;
    }
    
    /**
     * Handle real-time input translation
     */
    handleInput(inputText, cursorPosition = null) {
        const translatedText = this.translateText(inputText);
        
        return {
            originalText: inputText,
            translatedText: translatedText,
            cursorPosition: cursorPosition
        };
    }
    
    /**
     * Handle key press for real-time translation
     */
    handleKeyPress(key, isShifted = false) {
        if (!this.isEnabled) {
            return key;
        }
        
        // Update key press statistics
        this.statistics.keysPressed++;
        
        // Translate the key
        const translatedKey = this.translateCharacter(key, isShifted);
        
        // Update statistics
        if (key !== ' ' && key.length === 1) {
            this.statistics.charactersTyped++;
        }
        
        // Update statistics callback
        if (this.callbacks.onStatisticsUpdate) {
            this.callbacks.onStatisticsUpdate(this.statistics);
        }
        
        return translatedKey;
    }
    
    /**
     * Update statistics
     */
    updateStatistics(originalText, translatedText) {
        // Count words (simple space-based counting)
        const wordCount = originalText.trim().split(/\s+/).filter(word => word.length > 0).length;
        this.statistics.wordsTranslated = wordCount;
        
        // Character count (excluding spaces for the main count)
        this.statistics.charactersTyped = originalText.replace(/\s/g, '').length;
        
        // Call statistics update callback
        if (this.callbacks.onStatisticsUpdate) {
            this.callbacks.onStatisticsUpdate(this.statistics);
        }
    }
    
    /**
     * Reset statistics
     */
    resetStatistics() {
        this.statistics = {
            charactersTyped: 0,
            wordsTranslated: 0,
            keysPressed: 0
        };
        
        if (this.callbacks.onStatisticsUpdate) {
            this.callbacks.onStatisticsUpdate(this.statistics);
        }
    }
    
    /**
     * Get current statistics
     */
    getStatistics() {
        return { ...this.statistics };
    }
    
    /**
     * Set callbacks
     */
    setCallbacks(callbacks) {
        this.callbacks = { ...this.callbacks, ...callbacks };
    }
    
    /**
     * Get source layout
     */
    getSourceLayout() {
        return this.sourceLayout;
    }
    
    /**
     * Get target layout
     */
    getTargetLayout() {
        return this.targetLayout;
    }
    
    /**
     * Check if translation is enabled
     */
    isTranslationEnabled() {
        return this.isEnabled;
    }
    
    /**
     * Get layout information
     */
    getLayoutInfo(layoutId) {
        const layout = this.keyboardLayouts.getLayout(layoutId);
        if (!layout) return null;
        
        return {
            id: layoutId,
            name: layout.name,
            language: layout.language
        };
    }
    
    /**
     * Get available layouts
     */
    getAvailableLayouts() {
        return this.keyboardLayouts.getLayoutIds().map(id => ({
            id: id,
            name: this.keyboardLayouts.getLayoutNames()[id] || id
        }));
    }
    
    /**
     * Swap source and target layouts
     */
    swapLayouts() {
        const temp = this.sourceLayout;
        this.sourceLayout = this.targetLayout;
        this.targetLayout = temp;
        
        console.log(`Layouts swapped: ${this.sourceLayout} <-> ${this.targetLayout}`);
    }
    
    /**
     * Get translation preview for a sample text
     */
    getTranslationPreview(sampleText = 'Hello World! 123') {
        return {
            original: sampleText,
            translated: this.translateText(sampleText),
            sourceLayout: this.getLayoutInfo(this.sourceLayout),
            targetLayout: this.getLayoutInfo(this.targetLayout)
        };
    }
    
    /**
     * Validate layout compatibility
     */
    validateLayouts() {
        const sourceLayout = this.keyboardLayouts.getLayout(this.sourceLayout);
        const targetLayout = this.keyboardLayouts.getLayout(this.targetLayout);
        
        if (!sourceLayout) {
            return { valid: false, error: `Source layout '${this.sourceLayout}' not found` };
        }
        
        if (!targetLayout) {
            return { valid: false, error: `Target layout '${this.targetLayout}' not found` };
        }
        
        return { valid: true };
    }
    
    /**
     * Get detailed translation mapping
     */
    getTranslationMapping() {
        const sourceLayout = this.keyboardLayouts.getLayout(this.sourceLayout);
        const targetLayout = this.keyboardLayouts.getLayout(this.targetLayout);
        
        if (!sourceLayout || !targetLayout) {
            return null;
        }
        
        const mapping = {
            normal: {},
            shifted: {}
        };
        
        // Create normal key mapping
        Object.keys(sourceLayout.keys).forEach(key => {
            const sourceChar = sourceLayout.keys[key];
            const targetChar = targetLayout.keys[key];
            if (sourceChar && targetChar) {
                mapping.normal[sourceChar] = targetChar;
            }
        });
        
        // Create shifted key mapping
        Object.keys(sourceLayout.shiftKeys).forEach(key => {
            const sourceChar = sourceLayout.shiftKeys[key];
            const targetChar = targetLayout.shiftKeys[key];
            if (sourceChar && targetChar) {
                mapping.shifted[sourceChar] = targetChar;
            }
        });
        
        return mapping;
    }
    
    /**
     * Export configuration
     */
    exportConfiguration() {
        return {
            sourceLayout: this.sourceLayout,
            targetLayout: this.targetLayout,
            isEnabled: this.isEnabled,
            statistics: this.statistics
        };
    }
    
    /**
     * Import configuration
     */
    importConfiguration(config) {
        if (config.sourceLayout) {
            this.setSourceLayout(config.sourceLayout);
        }
        
        if (config.targetLayout) {
            this.setTargetLayout(config.targetLayout);
        }
        
        if (typeof config.isEnabled === 'boolean') {
            this.setEnabled(config.isEnabled);
        }
        
        if (config.statistics) {
            this.statistics = { ...this.statistics, ...config.statistics };
        }
    }
}

// Export for use in other modules
window.LayoutTranslator = LayoutTranslator;