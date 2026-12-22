// Letters that take more than one key: é, ế, ά and Korean syllables. No browser APIs.

const MARKS = { '´': '\u0301', '`': '\u0300', '^': '\u0302', '~': '\u0303', '¨': '\u0308', '˝': '\u030b', 'ˇ': '\u030c', '°': '\u030a', '¸': '\u0327', '˛': '\u0328', '˘': '\u0306', '¯': '\u0304', '˙': '\u0307' };

const LEADS = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'];
const VOWELS = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'];
const TAILS = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const PAIRS = { ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ', ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ' };
const JOINED = Object.fromEntries(Object.entries(PAIRS).map(([letter, pair]) => [pair, letter]));
const FIRST_SYLLABLE = 0xac00;
const LAST_SYLLABLE = 0xd7a3;

const syllable = ({ lead, vowel, tail }) =>
  lead && vowel ? String.fromCharCode(FIRST_SYLLABLE + (LEADS.indexOf(lead) * VOWELS.length + VOWELS.indexOf(vowel)) * TAILS.length + TAILS.indexOf(tail)) : lead + vowel + tail;

/** Puts Korean letters together: ㅎㅏㄴㄱㅡㄹ → 한글. */
export function composeHangul(text) {
  let result = '';
  let now = { lead: '', vowel: '', tail: '' };
  const flush = (next = {}) => {
    result += syllable(now);
    now = { lead: '', vowel: '', tail: '', ...next };
  };
  for (const letter of text) {
    if (VOWELS.includes(letter)) {
      if (now.tail) {
        // the last consonant of a syllable belongs to the vowel that follows it
        const [stays, moves] = PAIRS[now.tail] ?? ['', now.tail];
        now.tail = stays;
        flush({ lead: moves, vowel: letter });
      } else if (JOINED[now.vowel + letter]) now.vowel = JOINED[now.vowel + letter];
      else if (now.vowel) flush({ vowel: letter });
      else now.vowel = letter;
    } else if (LEADS.includes(letter)) {
      const tail = now.tail ? JOINED[now.tail + letter] : letter;
      if (now.lead && now.vowel && TAILS.includes(tail)) now.tail = tail;
      else if (now.lead || now.vowel) flush({ lead: letter });
      else now.lead = letter;
    } else {
      flush();
      result += letter;
    }
  }
  flush();
  return result;
}

/** 한 → ㅎ, ㅏ, ㄴ. */
function splitHangul(character) {
  const at = character.charCodeAt(0) - FIRST_SYLLABLE;
  const letters =
    at >= 0 && at <= LAST_SYLLABLE - FIRST_SYLLABLE
      ? [LEADS[Math.floor(at / (VOWELS.length * TAILS.length))], VOWELS[Math.floor(at / TAILS.length) % VOWELS.length], TAILS[at % TAILS.length]]
      : [character];
  return letters.flatMap((letter) => [...(PAIRS[letter] ?? letter)]);
}

/** Puts together what the keys of a layout have typed. */
export function compose(text, { language, accents = '' }) {
  if (language === 'ko') return composeHangul(text);
  if (!accents) return text.normalize('NFC');
  let result = '';
  let waiting = '';
  for (const character of text) {
    if (waiting) {
      const letter = (character + MARKS[waiting]).normalize('NFC');
      const isLetter = [...letter].length === 1;
      result += isLetter ? letter : waiting;
      waiting = '';
      if (isLetter) continue;
    }
    if (accents.includes(character)) waiting = character;
    else result += character;
  }
  return result + waiting;
}

/** Characters of a layout that have to be typed to get this one: ά → ´, α. */
export function spell(character, layout) {
  const has = (sign) => Object.values(layout.keys).includes(sign) || Object.values(layout.shiftKeys).includes(sign);
  if (has(character)) return [character];
  if (layout.language === 'ko') return splitHangul(character);
  const signs = [...character.normalize('NFD')];
  if (signs.length < 2) return [character];
  // ệ is ê with a dot when ê has its own key
  const without = (at) => signs.toSpliced(at, 1).join('').normalize('NFC');
  const at = signs.findLastIndex((_, i) => i > 0 && has(without(i)));
  const mark = signs.at(at);
  const base = spell(without(at < 0 ? signs.length - 1 : at), layout);
  if (has(mark)) return [...base, mark];
  const accent = [...(layout.accents ?? '')].find((sign) => MARKS[sign] === mark);
  return accent ? [accent, ...base] : [character];
}
