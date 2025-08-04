/**
 * Keyboard Layout Mappings for Layout Translator
 * Defines key mappings between different keyboard layouts
 */

class KeyboardLayouts {
    constructor() {
        this.layouts = {
            'qwerty-en': this.getQwertyEnglishLayout(),
            'qwerty-es': this.getQwertySpanishLayout(),
            'qwerty-ru': this.getQwertyRussianLayout()
        };
        
        this.layoutNames = {
            'qwerty-en': 'QWERTY (English)',
            'qwerty-es': 'QWERTY (Spanish)',
            'qwerty-ru': 'QWERTY (Russian)'
        };
    }
    
    /**
     * Get QWERTY English layout
     */
    getQwertyEnglishLayout() {
        return {
            name: 'QWERTY English',
            language: 'en',
            keys: {
                // Number row
                '`': '`', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
                
                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': '[', ']': ']', '\\': '\\',
                
                // Home row
                'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': ';', "'": "'",
                
                // Bottom row
                'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': 'm', ',': ',', '.': '.', '/': '/',
                
                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': '~', '1': '!', '2': '@', '3': '#', '4': '$', '5': '%',
                '6': '^', '7': '&', '8': '*', '9': '(', '0': ')', '-': '_', '=': '+',
                
                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': '{', ']': '}', '\\': '|',
                
                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': ':', "'": '"',
                
                // Bottom row with shift
                'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': '<', '.': '>', '/': '?',
                
                // Space
                ' ': ' '
            }
        };
    }
    
    /**
     * Get QWERTY Spanish layout
     */
    getQwertySpanishLayout() {
        return {
            name: 'QWERTY Spanish',
            language: 'es',
            keys: {
                // Number row
                '`': '°', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': "'", '=': '¡',
                
                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': '`', ']': '+', '\\': 'ç',
                
                // Home row
                'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': 'ñ', "'": '´',
                
                // Bottom row
                'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': 'm', ',': ',', '.': '.', '/': '-',
                
                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': 'ª', '1': '!', '2': '"', '3': '·', '4': '$', '5': '%',
                '6': '&', '7': '/', '8': '(', '9': ')', '0': '=', '-': '?', '=': '¿',
                
                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': '^', ']': '*', '\\': 'Ç',
                
                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': 'Ñ', "'": '¨',
                
                // Bottom row with shift
                'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': ';', '.': ':', '/': '_',
                
                // Space
                ' ': ' '
            }
        };
    }
    
    /**
     * Get QWERTY Russian layout
     */
    getQwertyRussianLayout() {
        return {
            name: 'QWERTY Russian',
            language: 'ru',
            keys: {
                // Number row
                '`': 'ё', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',
                
                // Top row
                'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н',
                'u': 'г', 'i': 'ш', 'o': 'щ', 'p': 'з', '[': 'х', ']': 'ъ', '\\': '\\',
                
                // Home row
                'a': 'ф', 's': 'ы', 'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р',
                'j': 'о', 'k': 'л', 'l': 'д', ';': 'ж', "'": 'э',
                
                // Bottom row
                'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и', 'n': 'т',
                'm': 'ь', ',': 'б', '.': 'ю', '/': '.',
                
                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': 'Ё', '1': '!', '2': '"', '3': '№', '4': ';', '5': '%',
                '6': ':', '7': '?', '8': '*', '9': '(', '0': ')', '-': '_', '=': '+',
                
                // Top row with shift
                'q': 'Й', 'w': 'Ц', 'e': 'У', 'r': 'К', 't': 'Е', 'y': 'Н',
                'u': 'Г', 'i': 'Ш', 'o': 'Щ', 'p': 'З', '[': 'Х', ']': 'Ъ', '\\': '/',
                
                // Home row with shift
                'a': 'Ф', 's': 'Ы', 'd': 'В', 'f': 'А', 'g': 'П', 'h': 'Р',
                'j': 'О', 'k': 'Л', 'l': 'Д', ';': 'Ж', "'": 'Э',
                
                // Bottom row with shift
                'z': 'Я', 'x': 'Ч', 'c': 'С', 'v': 'М', 'b': 'И', 'n': 'Т',
                'm': 'Ь', ',': 'Б', '.': 'Ю', '/': ',',
                
                // Space
                ' ': ' '
            }
        };
    }
    
    /**
     * Get layout by ID
     */
    getLayout(layoutId) {
        return this.layouts[layoutId] || null;
    }
    
    /**
     * Get all available layouts
     */
    getAllLayouts() {
        return this.layouts;
    }
    
    /**
     * Get layout names
     */
    getLayoutNames() {
        return this.layoutNames;
    }
    
    /**
     * Get available layout IDs
     */
    getLayoutIds() {
        return Object.keys(this.layouts);
    }
    
    /**
     * Translate a character from source layout to target layout
     */
    translateCharacter(char, sourceLayoutId, targetLayoutId, isShifted = false) {
        const sourceLayout = this.getLayout(sourceLayoutId);
        const targetLayout = this.getLayout(targetLayoutId);
        
        if (!sourceLayout || !targetLayout) {
            return char;
        }
        
        // Get the appropriate key maps
        const sourceKeys = isShifted ? sourceLayout.shiftKeys : sourceLayout.keys;
        const targetKeys = isShifted ? targetLayout.shiftKeys : targetLayout.keys;
        
        // Find the physical key that produces this character in the source layout
        let physicalKey = null;
        for (const [key, value] of Object.entries(sourceKeys)) {
            if (value === char) {
                physicalKey = key;
                break;
            }
        }
        
        // If we found the physical key, get the character it produces in the target layout
        if (physicalKey && targetKeys[physicalKey]) {
            return targetKeys[physicalKey];
        }
        
        // If no mapping found, return the original character
        return char;
    }
    
    /**
     * Translate a string from source layout to target layout
     */
    translateString(text, sourceLayoutId, targetLayoutId) {
        if (!text || sourceLayoutId === targetLayoutId) {
            return text;
        }
        
        let result = '';
        
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            
            // Check if this is an uppercase character (shifted)
            const isShifted = char !== char.toLowerCase() && char === char.toUpperCase();
            
            // Translate the character
            const translatedChar = this.translateCharacter(
                char.toLowerCase(), 
                sourceLayoutId, 
                targetLayoutId, 
                isShifted
            );
            
            result += translatedChar;
        }
        
        return result;
    }
    
    /**
     * Get keyboard layout for virtual keyboard display
     */
    getKeyboardLayout(layoutId) {
        const layout = this.getLayout(layoutId);
        if (!layout) return null;
        
        return {
            rows: [
                // Number row
                ['`', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
                // Top row
                ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '[', ']', '\\'],
                // Home row
                ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';', "'"],
                // Bottom row
                ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/']
            ],
            keys: layout.keys,
            shiftKeys: layout.shiftKeys,
            name: layout.name,
            language: layout.language
        };
    }
}

// Export for use in other modules
window.KeyboardLayouts = KeyboardLayouts;