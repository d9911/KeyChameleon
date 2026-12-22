// The lists of layouts, named in the language of the interface by the browser itself.

/** Layouts that were here first keep their data in another shape, so their names are here. */
const FIRST = {
  'qwerty-en': { language: 'en-US', native: 'English' },
  'qwerty-uk': { language: 'en-GB', native: 'English' },
  'qwerty-de': { language: 'de', native: 'Deutsch' },
  'qwerty-fr': { language: 'fr', native: 'Français', variant: 'AZERTY' },
  'qwerty-it': { language: 'it', native: 'Italiano' },
  'qwerty-es': { language: 'es', native: 'Español' },
  'qwerty-sv': { language: 'sv', native: 'Svenska' },
  'qwerty-no': { language: 'nb', native: 'Norsk' },
  'qwerty-ru': { language: 'ru', native: 'Русский' },
  'qwerty-il': { language: 'he', native: 'עברית' },
  'arabic-101': { language: 'ar', native: 'العربية', variant: '101' },
  'hindi-inscript': { language: 'hi', native: 'हिन्दी', variant: 'InScript' },
};

function nameLayouts(layouts, locale) {
  const names = globalThis.Intl?.DisplayNames && new Intl.DisplayNames([locale], { type: 'language', fallback: 'none' });
  const compare = new Intl.Collator(locale).compare;
  return Object.entries(layouts)
    .map(([id, layout]) => {
      const { language, native, name, variant } = { ...layout, ...FIRST[id] };
      const own = names?.of(language) ?? name;
      const title = own.charAt(0).toLocaleUpperCase(locale) + own.slice(1);
      // The marks around the native name keep right-to-left letters from moving the rest of the line
      const isSame = title.toLowerCase().includes(native.toLowerCase());
      return { id, label: `${title}${variant ? ` (${variant})` : ''}${isSame ? '' : ` — \u2068${native}\u2069`}` };
    })
    .sort((a, b) => compare(a.label, b.label));
}

/** Fills the lists and names them again when the interface language changes. */
export function fillLayoutLists(lists, layouts) {
  const page = document.documentElement;
  let locale;
  const fill = () => {
    if (page.lang === locale) return;
    locale = page.lang;
    const names = nameLayouts(layouts, locale);
    for (const list of lists) {
      const chosen = list.value;
      list.replaceChildren(...names.map(({ id, label }) => new Option(label, id)));
      list.value = chosen;
    }
  };
  fill();
  new MutationObserver(fill).observe(page, { attributeFilter: ['lang'] });
}
