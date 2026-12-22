// Which key was pressed, whatever layout is switched on in the system. No browser APIs.

const SIGNS = {
  Backquote: '`',
  Minus: '-',
  Equal: '=',
  BracketLeft: '[',
  BracketRight: ']',
  Backslash: '\\',
  IntlHash: '\\',
  Semicolon: ';',
  Quote: "'",
  Comma: ',',
  Period: '.',
  Slash: '/',
  Space: ' ',
};
const NAMED = new Set(['ShiftLeft', 'ShiftRight', 'Enter', 'Backspace', 'Tab', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'CapsLock']);

/**
 * `KeyboardEvent.code` names the place of a key, so the same key gives "g" both for "g" and for "п".
 * Returns the id of the key on the virtual keyboard or null.
 */
export function keyFromCode(code) {
  if (/^Key[A-Z]$/.test(code)) return code[3].toLowerCase();
  if (/^Digit\d$/.test(code)) return code[5];
  return SIGNS[code] ?? (NAMED.has(code) ? code : null);
}

/** Finds the key that types a character; the first layouts in the list win. Phones do not tell the place of a key. */
export function keyFromCharacter(character, layouts) {
  for (const { keys, shiftKeys } of layouts) {
    for (const set of [keys, shiftKeys]) {
      const found = Object.keys(set).find((key) => set[key] === character);
      if (found) return found;
    }
  }
  // é has no key of its own, its e does
  const [base] = character.normalize('NFD');
  return base === character ? null : keyFromCharacter(base, layouts);
}
