/**
 * Keyboard Layout Mappings for Layout Translator
 * Defines key mappings between different keyboard layouts
 */

import { compose, spell } from './compose.js';
import { KEY_ORDER, WORLD_LAYOUTS } from './world-layouts.js';

/** Turns the short record of a world layout into the maps used below. */
function unfold({ keys, shift, ...about }) {
  const small = [...keys];
  const toMap = characters => ({ ...Object.fromEntries(characters), ' ': ' ' });
  // Greek has Σ on two keys: the one where the small letter is σ goes first
  const isPair = ([key, character]) => character.toLowerCase() === small[KEY_ORDER.indexOf(key)];
  const large = [...shift].map((character, i) => [KEY_ORDER[i], character]);
  return { ...about, keys: toMap(small.map((character, i) => [KEY_ORDER[i], character])), shiftKeys: toMap([...large.filter(isPair), ...large.filter(pair => !isPair(pair))]) };
}

export class KeyboardLayouts {
  constructor() {
    this.layouts = {
      'qwerty-en': this.getQwertyEnglishLayout(),
      'qwerty-uk': this.getQwertyBritishLayout(),
      'qwerty-de': this.getQwertyGermanLayout(),
      'qwerty-fr': this.getQwertyFrenchLayout(),
      'qwerty-it': this.getQwertyItalianLayout(),
      'qwerty-es': this.getQwertySpanishLayout(),
      'qwerty-sv': this.getQwertySwedishLayout(),
      'qwerty-no': this.getQwertyNorwegianLayout(),
      'qwerty-ru': this.getQwertyRussianLayout(),
      'qwerty-il': this.getQwertyHebrewLayout(),
      'arabic-101': this.getArabicLayout(),
      'hindi-inscript': this.getHindiLayout(),
      ...Object.fromEntries(Object.entries(WORLD_LAYOUTS).map(([id, layout]) => [id, unfold(layout)])),
    };

    this.layoutNames = {
      'qwerty-en': 'QWERTY (English, US)',
      'qwerty-uk': 'QWERTY (British)',
      'qwerty-de': 'QWERTY (German)',
      'qwerty-fr': 'AZERTY (French)',
      'qwerty-it': 'QWERTY (Italian)',
      'qwerty-es': 'QWERTY (Spanish)',
      'qwerty-sv': 'QWERTY (Swedish)',
      'qwerty-no': 'QWERTY (Norwegian)',
      'qwerty-ru': 'QWERTY (Russian)',
      'qwerty-il': 'QWERTY (Hebrew)',
      'arabic-101': 'Arabic (101)',
      'hindi-inscript': 'Hindi (InScript)',
      ...Object.fromEntries(Object.entries(WORLD_LAYOUTS).map(([id, { name }]) => [id, name])),
    };
  }

  /**
   * Get QWERTY English layout
   */
  // prettier-ignore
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
   * Get QWERTY British layout
   */
  // prettier-ignore
  getQwertyBritishLayout() {
        return {
            name: 'QWERTY British',
            language: 'uk',
            keys: {
                // Number row
                '`': '`', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',

                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': '[', ']': ']', '\\': '#',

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
                '`': '¬', '1': '!', '2': '"', '3': '£', '4': '$', '5': '%',
                '6': '^', '7': '&', '8': '*', '9': '(', '0': ')', '-': '_', '=': '+',

                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': '{', ']': '}', '\\': '~',

                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': ':', "'": '@',

                // Bottom row with shift
                'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': '<', '.': '>', '/': '?',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get QWERTY German layout
   */
  // prettier-ignore
  getQwertyGermanLayout() {
        return {
            name: 'QWERTY German',
            language: 'de',
            keys: {
                // Number row
                '`': '^', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': 'ß', '=': '´',

                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'z',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': 'ü', ']': '+', '\\': '#',

                // Home row
                'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': 'ö', "'": 'ä',

                // Bottom row
                'z': 'y', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': 'm', ',': ',', '.': '.', '/': '-',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': '°', '1': '!', '2': '"', '3': '§', '4': '$', '5': '%',
                '6': '&', '7': '/', '8': '(', '9': ')', '0': '=', '-': '?', '=': '`',

                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Z',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': 'Ü', ']': '*', '\\': "'",

                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': 'Ö', "'": 'Ä',

                // Bottom row with shift
                'z': 'Y', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': ';', '.': ':', '/': '_',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get AZERTY French layout
   */
  // prettier-ignore
  getQwertyFrenchLayout() {
        return {
            name: 'AZERTY French',
            language: 'fr',
            keys: {
                // Number row
                '`': '²', '1': '&', '2': 'é', '3': '"', '4': "'", '5': '(',
                '6': '-', '7': 'è', '8': '_', '9': 'ç', '0': 'à', '-': ')', '=': '=',

                // Top row
                'q': 'a', 'w': 'z', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': '^', ']': '$', '\\': 'ù',

                // Home row
                'a': 'q', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': 'm', "'": 'ù',

                // Bottom row
                'z': 'w', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': ',', ',': ';', '.': ':', '/': '!',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': '~', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '°', '=': '+',

                // Top row with shift
                'q': 'A', 'w': 'Z', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': '¨', ']': '£', '\\': '%',

                // Home row with shift
                'a': 'Q', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': 'M', "'": '%',

                // Bottom row with shift
                'z': 'W', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': '?', ',': '.', '.': '/', '/': '§',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get QWERTY Italian layout
   */
  // prettier-ignore
  getQwertyItalianLayout() {
        return {
            name: 'QWERTY Italian',
            language: 'it',
            keys: {
                // Number row
                '`': '\\', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': "'", '=': 'ì',

                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': 'è', ']': '+', '\\': 'ù',

                // Home row
                'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': 'ò', "'": 'à',

                // Bottom row
                'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': 'm', ',': ',', '.': '.', '/': '-',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': '|', '1': '!', '2': '"', '3': '£', '4': '$', '5': '%',
                '6': '&', '7': '/', '8': '(', '9': ')', '0': '=', '-': '?', '=': '^',

                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': 'é', ']': '*', '\\': '§',

                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': 'ç', "'": '°',

                // Bottom row with shift
                'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': ';', '.': ':', '/': '_',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get QWERTY Spanish layout
   */
  // prettier-ignore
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
                '6': '&', '7': '/', '8': '(', '9': ')', '0': 'º', '-': '?', '=': '¿',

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
   * Get QWERTY Swedish layout
   */
  // prettier-ignore
  getQwertySwedishLayout() {
        return {
            name: 'QWERTY Swedish',
            language: 'sv',
            keys: {
                // Number row
                '`': '§', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '+', '=': '´',

                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': 'å', ']': '¨', '\\': '<',

                // Home row
                'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': 'ö', "'": 'ä',

                // Bottom row
                'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': 'm', ',': ',', '.': '.', '/': '-',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': '½', '1': '!', '2': '"', '3': '#', '4': '¤', '5': '%',
                '6': '&', '7': '/', '8': '(', '9': ')', '0': '=', '-': '?', '=': '`',

                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': 'Å', ']': '^', '\\': '>',

                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': 'Ö', "'": 'Ä',

                // Bottom row with shift
                'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': ';', '.': ':', '/': '_',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get QWERTY Norwegian layout
   */
  // prettier-ignore
  getQwertyNorwegianLayout() {
        return {
            name: 'QWERTY Norwegian',
            language: 'no',
            keys: {
                // Number row
                '`': '|', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '+', '=': '\\',

                // Top row
                'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't', 'y': 'y',
                'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p', '[': 'å', ']': '¨', '\\': '<',

                // Home row
                'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g', 'h': 'h',
                'j': 'j', 'k': 'k', 'l': 'l', ';': 'ø', "'": 'æ',

                // Bottom row
                'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b', 'n': 'n',
                'm': 'm', ',': ',', '.': '.', '/': '-',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': '§', '1': '!', '2': '"', '3': '#', '4': '¤', '5': '%',
                '6': '&', '7': '/', '8': '(', '9': ')', '0': '=', '-': '?', '=': '`',

                // Top row with shift
                'q': 'Q', 'w': 'W', 'e': 'E', 'r': 'R', 't': 'T', 'y': 'Y',
                'u': 'U', 'i': 'I', 'o': 'O', 'p': 'P', '[': 'Å', ']': '^', '\\': '>',

                // Home row with shift
                'a': 'A', 's': 'S', 'd': 'D', 'f': 'F', 'g': 'G', 'h': 'H',
                'j': 'J', 'k': 'K', 'l': 'L', ';': 'Ø', "'": 'Æ',

                // Bottom row with shift
                'z': 'Z', 'x': 'X', 'c': 'C', 'v': 'V', 'b': 'B', 'n': 'N',
                'm': 'M', ',': ';', '.': ':', '/': '_',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get QWERTY Hebrew layout
   */
  // prettier-ignore
  getQwertyHebrewLayout() {
        return {
            name: 'QWERTY Hebrew',
            language: 'il',
            keys: {
                // Number row
                '`': '`', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
                '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',

                // Top row
                'q': '/', 'w': "'", 'e': 'ק', 'r': 'ר', 't': 'א', 'y': 'ט',
                'u': 'ו', 'i': 'ן', 'o': 'ם', 'p': 'פ', '[': ']', ']': '[', '\\': '\\',

                // Home row
                'a': 'ש', 's': 'ד', 'd': 'ג', 'f': 'כ', 'g': 'ע', 'h': 'י',
                'j': 'ח', 'k': 'ל', 'l': 'ך', ';': 'ף', "'": ',',

                // Bottom row
                'z': 'ז', 'x': 'ס', 'c': 'ב', 'v': 'ה', 'b': 'נ', 'n': 'מ',
                'm': 'צ', ',': 'ת', '.': 'ץ', '/': '.',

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
   * Get QWERTY Russian layout
   */
  // prettier-ignore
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
   * Get Arabic (101) layout
   */
  // prettier-ignore
  getArabicLayout() {
        return {
            name: 'Arabic 101',
            language: 'ar',
            keys: {
                // Number row
                '`': 'ذ', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': '=',

                // Top row
                'q': 'ض', 'w': 'ص', 'e': 'ث', 'r': 'ق', 't': 'ف', 'y': 'غ', 'u': 'ع', 'i': 'ه', 'o': 'خ', 'p': 'ح', '[': 'ج', ']': 'د', '\\': '\\',

                // Home row
                'a': 'ش', 's': 'س', 'd': 'ي', 'f': 'ب', 'g': 'ل', 'h': 'ا', 'j': 'ت', 'k': 'ن', 'l': 'م', ';': 'ك', "'": 'ط',

                // Bottom row
                'z': 'ئ', 'x': 'ء', 'c': 'ؤ', 'v': 'ر', 'b': 'لا', 'n': 'ى', 'm': 'ة', ',': 'و', '.': 'ز', '/': 'ظ',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': 'ّ', '1': '!', '2': '@', '3': '#', '4': '$', '5': '%', '6': '^', '7': '&', '8': '*', '9': ')', '0': '(', '-': '_', '=': '+',

                // Top row with shift
                'q': 'َ', 'w': 'ً', 'e': 'ُ', 'r': 'ٌ', 't': 'لإ', 'y': 'إ', 'u': '‘', 'i': '÷', 'o': '×', 'p': '؛', '[': '<', ']': '>', '\\': '|',

                // Home row with shift
                'a': 'ِ', 's': 'ٍ', 'd': ']', 'f': '[', 'g': 'لأ', 'h': 'أ', 'j': 'ـ', 'k': '،', 'l': '/', ';': ':', "'": '"',

                // Bottom row with shift
                'z': '~', 'x': 'ْ', 'c': '}', 'v': '{', 'b': 'لآ', 'n': 'آ', 'm': '’', ',': ',', '.': '.', '/': '؟',

                // Space
                ' ': ' '
            }
        };
    }

  /**
   * Get Hindi (InScript) layout
   */
  // prettier-ignore
  getHindiLayout() {
        return {
            name: 'Hindi InScript',
            language: 'hi',
            keys: {
                // Number row
                '`': 'ॊ', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0', '-': '-', '=': 'ृ',

                // Top row
                'q': 'ौ', 'w': 'ै', 'e': 'ा', 'r': 'ी', 't': 'ू', 'y': 'ब', 'u': 'ह', 'i': 'ग', 'o': 'द', 'p': 'ज', '[': 'ड', ']': '़', '\\': 'ॉ',

                // Home row
                'a': 'ो', 's': 'े', 'd': '्', 'f': 'ि', 'g': 'ु', 'h': 'प', 'j': 'र', 'k': 'क', 'l': 'त', ';': 'च', "'": 'ट',

                // Bottom row
                'z': 'ॆ', 'x': 'ं', 'c': 'म', 'v': 'न', 'b': 'व', 'n': 'ल', 'm': 'स', ',': ',', '.': '.', '/': 'य',

                // Space
                ' ': ' '
            },
            shiftKeys: {
                // Number row with shift
                '`': 'ऒ', '1': 'ऍ', '2': 'ॅ', '3': '्र', '4': 'र्', '5': 'ज्ञ', '6': 'त्र', '7': 'क्ष', '8': 'श्र', '9': '(', '0': ')', '-': 'ः', '=': 'ऋ',

                // Top row with shift
                'q': 'औ', 'w': 'ऐ', 'e': 'आ', 'r': 'ई', 't': 'ऊ', 'y': 'भ', 'u': 'ङ', 'i': 'घ', 'o': 'ध', 'p': 'झ', '[': 'ढ', ']': 'ञ', '\\': 'ऑ',

                // Home row with shift
                'a': 'ओ', 's': 'ए', 'd': 'अ', 'f': 'इ', 'g': 'उ', 'h': 'फ', 'j': 'ऱ', 'k': 'ख', 'l': 'थ', ';': 'छ', "'": 'ठ',

                // Bottom row with shift
                'z': 'ऎ', 'x': 'ँ', 'c': 'ण', 'v': 'ऩ', 'b': 'ऴ', 'n': 'ळ', 'm': 'श', ',': 'ष', '.': '।', '/': 'य़',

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

    // Special mappings for specific language combinations

    // Spanish ordinal indicators to Russian ё/Ё
    if (sourceLayoutId === 'qwerty-es' && targetLayoutId === 'qwerty-ru') {
      if (char === 'º') return 'ё';
      if (char === 'ª') return 'Ё';
    }

    // German umlauts to Russian similar sounds
    if (sourceLayoutId === 'qwerty-de' && targetLayoutId === 'qwerty-ru') {
      if (char === 'ä') return 'я';
      if (char === 'ö') return 'ё';
      if (char === 'ü') return 'ю';
      if (char === 'ß') return 'с';
    }

    // French accents to Russian similar sounds
    if (sourceLayoutId === 'qwerty-fr' && targetLayoutId === 'qwerty-ru') {
      if (char === 'é') return 'е';
      if (char === 'è') return 'э';
      if (char === 'à') return 'а';
      if (char === 'ç') return 'с';
    }

    // Swedish/Norwegian special characters to Russian
    if ((sourceLayoutId === 'qwerty-sv' || sourceLayoutId === 'qwerty-no') && targetLayoutId === 'qwerty-ru') {
      if (char === 'å') return 'а';
      if (char === 'ä') return 'я';
      if (char === 'ö') return 'ё';
      if (char === 'æ') return 'е';
      if (char === 'ø') return 'ё';
    }

    // Find the physical key that produces this character in the source layout
    let physicalKey = null;
    let foundIsShifted = false;

    // First check in regular keys
    for (const [key, value] of Object.entries(sourceLayout.keys)) {
      if (value === char) {
        physicalKey = key;
        foundIsShifted = false;
        break;
      }
    }

    // If not found in regular keys, check in shift keys
    if (!physicalKey) {
      for (const [key, value] of Object.entries(sourceLayout.shiftKeys)) {
        if (value === char) {
          physicalKey = key;
          foundIsShifted = true;
          break;
        }
      }
    }

    // If we found the physical key, get the character it produces in the target layout
    if (physicalKey) {
      if (foundIsShifted) {
        // The character was found in shift keys, so use shift keys in target
        return targetLayout.shiftKeys[physicalKey] || char;
      } else {
        // The character was found in regular keys, so use regular keys in target
        return targetLayout.keys[physicalKey] || char;
      }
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

    const source = this.getLayout(sourceLayoutId);
    const target = this.getLayout(targetLayoutId);
    if (!source || !target) return text;

    // A letter like é may take two keys, so it is taken apart first and put together at the end
    const typed = [...text].flatMap(char => spell(char, source));
    return compose(typed.map(char => this.translateCharacter(char, sourceLayoutId, targetLayoutId)).join(''), target);
  }

  /**
   * True when the text has letters of the target layout only, so there is nothing left to translate
   */
  isTypedInTarget(text, sourceLayoutId, targetLayoutId) {
    const letters = [...text].filter(char => /\p{L}/u.test(char));
    const isOn = layoutId => {
      const layout = this.getLayout(layoutId);
      const characters = new Set([...Object.values(layout.keys), ...Object.values(layout.shiftKeys)]);
      return char => spell(char, layout).every(sign => characters.has(sign));
    };
    return letters.length > 1 && letters.every(isOn(targetLayoutId)) && !letters.some(isOn(sourceLayoutId));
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
        ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
      ],
      keys: layout.keys,
      shiftKeys: layout.shiftKeys,
      name: layout.name,
      language: layout.language,
    };
  }
}
