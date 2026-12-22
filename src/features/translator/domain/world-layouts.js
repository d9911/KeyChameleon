// Layouts of the world. Letters are taken from the keyboard database of Linux (xkeyboard-config 2.41, licences in world-layouts-LICENSE.txt);
// Korean is the standard two-set layout. Signs that are drawn over other letters are written as codes.

/** Characters of `keys` and `shift` go in this order, one for a key. */
export const KEY_ORDER = [...'`1234567890-=qwertyuiop[]\\asdfghjkl;\'zxcvbnm,./'];

/** `accents`: keys that wait for the next letter, as in ´ + e = é. `hello`: the word of the land, the name of the language if there is none. */
// prettier-ignore
export const WORLD_LAYOUTS = {
  turkish: {
    language: 'tr', name: 'Turkish', native: 'Türkçe', variant: 'Q', hello: 'merhaba',
    keys: '"1234567890*-qwertyuıopğü,asdfghjklşizxcvbnmöç.',
    shift: 'é!\'^+%&/()=?_QWERTYUIOPĞÜ;ASDFGHJKLŞİZXCVBNMÖÇ:',
  },
  azerbaijani: {
    language: 'az', name: 'Azerbaijani', native: 'Azərbaycan', hello: 'salam',
    keys: '`1234567890-=qüertyuiopöğ\\asdfghjklıəzxcvbnmçş.',
    shift: '~!"№;%:?*()_+QÜERTYUİOPÖĞ/ASDFGHJKLIƏZXCVBNMÇŞ,',
  },
  turkmen: {
    language: 'tk', name: 'Turkmen', native: 'türkmen', hello: 'salam',
    keys: 'ž1234567890-=äwertyuiopňöşasdfghjkl;\'züçýbnm,./',
    shift: 'Ž!@#$%^&*()_+ÄWERTYUIOPŇÖŞASDFGHJKL:"ZÜÇÝBNM<>?',
  },
  czech: {
    language: 'cs', name: 'Czech', native: 'čeština', hello: 'ahoj', accents: '¨°´ˇ',
    keys: ';+ěščřžýáíé=´qwertzuiopú)¨asdfghjklů§yxcvbnm,.-',
    shift: '°1234567890%ˇQWERTZUIOP/(\'ASDFGHJKL"!YXCVBNM?:_',
  },
  slovak: {
    language: 'sk', name: 'Slovak', native: 'slovenčina', hello: 'ahoj', accents: '°´ˇ',
    keys: ';+ľščťžýáíé=´qwertzuiopúäňasdfghjklô§yxcvbnm,.-',
    shift: '°1234567890%ˇQWERTZUIOP/()ASDFGHJKL"!YXCVBNM?:_',
  },
  hungarian: {
    language: 'hu', name: 'Hungarian', native: 'magyar', hello: 'szia',
    keys: '0123456789öüóqwertzuiopőúűasdfghjkléáyxcvbnm,.-',
    shift: '§\'"+!%/=()ÖÜÓQWERTZUIOPŐÚŰASDFGHJKLÉÁYXCVBNM?:_',
  },
  polish: {
    language: 'pl', name: 'Polish', native: 'polski', variant: 'QWERTZ', hello: 'cześć', accents: '˛',
    keys: '˙1234567890+\'qwertzuiopżśóasdfghjklłąyxcvbnm,.-',
    shift: '˛!"#$%&/()=?*QWERTZUIOPńćźASDFGHJKLŁęYXCVBNM;:_',
  },
  croatian: {
    language: 'hr', name: 'Croatian', native: 'hrvatski', hello: 'bok',
    keys: '`1234567890\'+qwertzuiopšđžasdfghjklčćyxcvbnm,.-',
    shift: '~!"#$%&/()=?*QWERTZUIOPŠĐŽASDFGHJKLČĆYXCVBNM;:_',
  },
  slovenian: {
    language: 'sl', name: 'Slovenian', native: 'slovenščina', hello: 'živjo',
    keys: '¸1234567890\'+qwertzuiopšđžasdfghjklčćyxcvbnm,.-',
    shift: '¨!"#$%&/()=?*QWERTZUIOPŠĐŽASDFGHJKLČĆYXCVBNM;:_',
  },
  'serbian-latin': {
    language: 'sr-Latn', name: 'Serbian (Latin)', native: 'srpski (latinica)', hello: 'zdravo',
    keys: '`1234567890\'+qwertzuiopšđžasdfghjklčćyxcvbnm,.-',
    shift: '~!"#$%&/()=?*QWERTZUIOPŠĐŽASDFGHJKLČĆYXCVBNM;:_',
  },
  bosnian: {
    language: 'bs', name: 'Bosnian', native: 'bosanski', hello: 'zdravo',
    keys: '`1234567890\'+qwertzuiopšđžasdfghjklčćyxcvbnm,.-',
    shift: '~!"#$%&/()=?*QWERTZUIOPŠĐŽASDFGHJKLČĆYXCVBNM;:_',
  },
  albanian: {
    language: 'sq', name: 'Albanian', native: 'shqip', hello: 'përshëndetje',
    keys: '\\1234567890-=qwertzuiopç@]asdfghjklë[yxcvbnm,./',
    shift: '|!"#$%^&*()_+QWERTZUIOPÇ\'}ASDFGHJKLË{YXCVBNM;:?',
  },
  romanian: {
    language: 'ro', name: 'Romanian', native: 'Română', hello: 'salut',
    keys: ']1234567890+\'qwertzuiopăîâasdfghjklșțyxcvbnm,.-',
    shift: '[!"#¤%&/()=?*QWERTZUIOPĂÎÂASDFGHJKLȘȚYXCVBNM;:_',
  },
  lithuanian: {
    language: 'lt', name: 'Lithuanian', native: 'lietuvių', hello: 'labas',
    keys: '`ąčęėįšųū„“-žqwertyuiop[]\\asdfghjkl;\'zxcvbnm,./',
    shift: '~ĄČĘĖĮŠŲŪ()_ŽQWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?',
  },
  estonian: {
    language: 'et', name: 'Estonian', native: 'eesti', hello: 'tere', accents: '`~´ˇ',
    keys: 'ˇ1234567890+´qwertyuiopüõ\'asdfghjklöäzxcvbnm,.-',
    shift: '~!"#¤%&/()=?`QWERTYUIOPÜÕ*ASDFGHJKLÖÄZXCVBNM;:_',
  },
  finnish: {
    language: 'fi', name: 'Finnish', native: 'suomi', hello: 'moi', accents: '^`¨´',
    keys: '§1234567890+´qwertyuiopå¨\'asdfghjklöäzxcvbnm,.-',
    shift: '½!"#¤%&/()=?`QWERTYUIOPÅ^*ASDFGHJKLÖÄZXCVBNM;:_',
  },
  danish: {
    language: 'da', name: 'Danish', native: 'Dansk', hello: 'hej', accents: '^`¨´',
    keys: '½1234567890+´qwertyuiopå¨\'asdfghjklæøzxcvbnm,.-',
    shift: '§!"#¤%&/()=?`QWERTYUIOPÅ^*ASDFGHJKLÆØZXCVBNM;:_',
  },
  icelandic: {
    language: 'is', name: 'Icelandic', native: 'íslenska', hello: 'halló', accents: '¨°´',
    keys: '°1234567890ö-qwertyuiopð\'+asdfghjklæ´zxcvbnm,.þ',
    shift: '¨!"#$%&/()=Ö_QWERTYUIOPÐ?*ASDFGHJKLÆ´ZXCVBNM;:Þ',
  },
  faroese: {
    language: 'fo', name: 'Faroese', native: 'Føroyskt', accents: '`´',
    keys: '½1234567890+´qwertyuiopåð\'asdfghjklæøzxcvbnm,.-',
    shift: '§!"#¤%&/()=?`QWERTYUIOPÅÐ*ASDFGHJKLÆØZXCVBNM;:_',
  },
  'northern-sami': {
    language: 'se', name: 'Saami (North)', native: 'sámegiella (davvi)', accents: '`',
    keys: '|1234567890+\\ášertŧuiopåŋđasdfghjkløæzčcvbnm,.-',
    shift: '§!"#¤%&/()=?`ÁŠERTŦUIOPÅŊĐASDFGHJKLØÆZČCVBNM;:_',
  },
  portuguese: {
    language: 'pt-PT', name: 'Portuguese (Portugal)', native: 'Português (Portugal)', hello: 'olá', accents: '^`~´',
    keys: '\\1234567890\'«qwertyuiop+´~asdfghjklçºzxcvbnm,.-',
    shift: '|!"#$%&/()=?»QWERTYUIOP*`^ASDFGHJKLÇªZXCVBNM;:_',
  },
  'portuguese-brazil': {
    language: 'pt-BR', name: 'Portuguese (Brazil)', native: 'Português (Brasil)', hello: 'olá', accents: '^`~¨´',
    keys: '\'1234567890-=qwertyuiop´[]asdfghjklç~zxcvbnm,.;',
    shift: '"!@#$%¨&*()_+QWERTYUIOP`{}ASDFGHJKLÇ^ZXCVBNM<>:',
  },
  'spanish-latin': {
    language: 'es-419', name: 'Spanish', native: 'español (Latinoamérica)', hello: 'hola', accents: '¨´',
    keys: '|1234567890\'¿qwertyuiop´+}asdfghjklñ{zxcvbnm,.-',
    shift: '°!"#$%&/()=?¡QWERTYUIOP¨*]ASDFGHJKLÑ[ZXCVBNM;:_',
  },
  'french-canada': {
    language: 'fr-CA', name: 'French (Canada)', native: 'Français (Canada)', hello: 'bonjour', accents: '^`¨¸',
    keys: '#1234567890-=qwertyuiop^¸<asdfghjkl;`zxcvbnm,.é',
    shift: '|!"/$%?&*()_+QWERTYUIOP^¨>ASDFGHJKL:`ZXCVBNM\'.É',
  },
  'french-belgium': {
    language: 'fr-BE', name: 'French', native: 'français (Belgique)', hello: 'bonjour', accents: '^¨',
    keys: '²&é"\'(§è!çà)-azertyuiop^$µqsdfghjklmùwxcvbn,;:=',
    shift: '³1234567890°_AZERTYUIOP¨*£QSDFGHJKLM%WXCVBN?./+',
  },
  'german-swiss': {
    language: 'de-CH', name: 'Swiss German', native: 'Schweizerdeutsch', hello: 'grüezi', accents: '^`¨',
    keys: '§1234567890\'^qwertzuiopü¨$asdfghjklöäyxcvbnm,.-',
    shift: '°+"*ç%&/()=?`QWERTZUIOPè!£ASDFGHJKLéàYXCVBNM;:_',
  },
  dutch: {
    language: 'nl', name: 'Dutch', native: 'Nederlands', hello: 'hallo', accents: '^`~¨´',
    keys: '@1234567890/°qwertyuiop¨*<asdfghjkl+´zxcvbnm,.-',
    shift: '§!"#$%&_()\'?~QWERTYUIOP^|>ASDFGHJKL±`ZXCVBNM;:=',
  },
  maltese: {
    language: 'mt', name: 'Maltese', native: 'Malti', hello: 'merħba',
    keys: 'ċ1234567890-=qwertyuiopġħ#asdfghjkl;\'zxcvbnm,./',
    shift: 'Ċ!"€$%^&*()_+QWERTYUIOPĠĦ~ASDFGHJKL:@ZXCVBNM<>?',
  },
  vietnamese: {
    language: 'vi', name: 'Vietnamese', native: 'Việt', hello: 'chào',
    keys: '`ăâêô\u0300\u0309\u0303\u0301\u0323đ-₫qwertyuiopươ\\asdfghjkl;\'zxcvbnm,./',
    shift: '~ĂÂÊÔ%^&*(Đ_+QWERTYUIOPƯƠ|ASDFGHJKL:"ZXCVBNM<>?',
  },
  wolof: {
    language: 'wo', name: 'Wolof', native: 'Wolof',
    keys: '²&é"\'(-è_çà)=azertyuiopŋ$µqsdfghjklmñwxcvbn,;:!',
    shift: '%1234567890°+AZERTYUIOPŊ££QSDFGHJKLMÑWXCVBN?./§',
  },
  ukrainian: {
    language: 'uk', name: 'Ukrainian', native: 'українська', hello: 'привіт',
    keys: '\'1234567890-=йцукенгшщзхїґфівапролджєячсмитьбю.',
    shift: 'ʼ!"№;%:?*()_+ЙЦУКЕНГШЩЗХЇҐФІВАПРОЛДЖЄЯЧСМИТЬБЮ,',
  },
  belarusian: {
    language: 'be', name: 'Belorussian', native: 'беларуская', hello: 'прывітанне',
    keys: 'ё1234567890-=йцукенгшўзх\'\\фывапролджэячсмітьбю.',
    shift: 'Ё!"№;%:?*()_+ЙЦУКЕНГШЎЗХ\'/ФЫВАПРОЛДЖЭЯЧСМІТЬБЮ,',
  },
  bulgarian: {
    language: 'bg', name: 'Bulgarian', native: 'български', variant: 'BDS', hello: 'здравей',
    keys: '(1234567890-.,уеишщксдзц;„ьяаожгтнвмчюйъэфхпрлб',
    shift: ')!?+"%=:/–№$€ыУЕИШЩКСДЗЦ§“ѝЯАОЖГТНВМЧЮЙЪЭФХПРЛБ',
  },
  serbian: {
    language: 'sr-Cyrl', name: 'Serbian (Cyrillic)', native: 'српски (ћирилица)', hello: 'здраво',
    keys: '`1234567890\'+љњертзуиопшђжасдфгхјклчћжџцвбнм,.-',
    shift: '~!"#$%&/()=?*ЉЊЕРТЗУИОПШЂЖАСДФГХЈКЛЧЋЖЏЦВБНМ;:_',
  },
  macedonian: {
    language: 'mk', name: 'Macedonian', native: 'македонски', hello: 'здраво', accents: '`',
    keys: '`1234567890-=љњертѕуиопшѓжасдфгхјклчќзџцвбнм,./',
    shift: '~!„“$%^&*()_+ЉЊЕРТЅУИОПШЃЖАСДФГХЈКЛЧЌЗЏЦВБНМ;:?',
  },
  kazakh: {
    language: 'kk', name: 'Kazakh', native: 'қазақ', hello: 'сәлем',
    keys: '("әіңғ,.үұқөһйцукенгшщзхъ\\фывапролджэячсмитьбю№',
    shift: ')!ӘІҢҒ;:ҮҰҚӨҺЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖЭЯЧСМИТЬБЮ?',
  },
  kyrgyz: {
    language: 'ky', name: 'Kirghiz', native: 'кыргызча', hello: 'салам',
    keys: 'ё1234567890өңйцукенгшщзхъүфывапролджэячсмитьбю.',
    shift: 'Ё!"№;%:?*()ӨҢЙЦУКЕНГШЩЗХЪҮФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,',
  },
  tajik: {
    language: 'tg', name: 'Tajiki', native: 'тоҷикӣ', hello: 'салом',
    keys: 'ё1234567890ғӯйқукенгшҳзхъ\\фҷвапролджэячсмитӣбю.',
    shift: 'Ё!"№;%:?*()ҒӮЙҚУКЕНГШҲЗХЪ/ФҶВАПРОЛДЖЭЯЧСМИТӢБЮ,',
  },
  uzbek: {
    language: 'uz-Cyrl', name: 'Uzbek', native: 'ўзбекча', hello: 'салом',
    keys: 'ё1234567890ғҳйцукенгшўзхъ\\фқвапролджэячсмитьбю.',
    shift: 'Ё!"№;%:?*()ҒҲЙЦУКЕНГШЎЗХЪ|ФҚВАПРОЛДЖЭЯЧСМИТЬБЮ,',
  },
  mongolian: {
    language: 'mn', name: 'Mongolian', native: 'монгол',
    keys: '=1234567890ещфцужэнгшүзкъ!йыбөахролдпячёсмитьвю',
    shift: '+№-"₮:._,%?ЕЩФЦУЖЭНГШҮЗКЪ|ЙЫБӨАХРОЛДПЯЧЁСМИТЬВЮ',
  },
  tatar: {
    language: 'tt', name: 'Tatar', native: 'татар', hello: 'сәлам',
    keys: 'һ1234567890-=йөукенгшәзхү\\фывапролдңэячсмитҗбю.',
    shift: 'Һ!"№;%:?*()_+ЙӨУКЕНГШӘЗХҮ/ФЫВАПРОЛДҢЭЯЧСМИТҖБЮ,',
  },
  bashkir: {
    language: 'ba', name: 'Bashkir', native: 'башҡорт', hello: 'сәләм',
    keys: 'ә!өҡғҫ:ҙһ?№-үйцукенгшщзхъңфывапролджэячсмитьбю.',
    shift: 'Ә"ӨҠҒҪ;ҘҺ()%ҮЙЦУКЕНГШЩЗХЪҢФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,',
  },
  udmurt: {
    language: 'udm', name: 'Udmurt', native: 'удмурт',
    keys: 'ё?():*ӝӧӵӥӟ-=йцукенгшщзхъ\\фывапролджэячсмитьбю.',
    shift: 'Ё!"№;%ӜӦӴӤӞ_+ЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,',
  },
  ossetian: {
    language: 'os', name: 'Ossetian', native: 'ирон',
    keys: 'э1234567890-=йцукенгшщзхъ\\фывапролджӕячсмитьбю.',
    shift: 'Э!"№;%:?*()_+ЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖӔЯЧСМИТЬБЮ,',
  },
  kalmyk: {
    language: 'xal', name: 'Kalmyk', native: 'хальмг',
    keys: '(?№үә*ңөһҗ;-=йцукенгшщзхъ\\фывапролджэячсмитьбю.',
    shift: ')!"ҮӘ%ҢӨҺҖ:_+ЙЦУКЕНГШЩЗХЪ/ФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,',
  },
  abkhaz: {
    language: 'ab', name: 'Abkhaz', native: 'аԥсуа',
    keys: '\u03011234567890-=ҟцукенгшәзхҿ\\фывапролджҽџчсмитьбҩ/',
    shift: '~!@#$%^&*()_+ҞЦУКЕНГШӘЗХҾ|ФЫВАПРОЛДЖҼЏЧСМИТЬБҨ?',
  },
  greek: {
    language: 'el', name: 'Greek', native: 'Ελληνική', hello: 'γεια', accents: '¨´',
    keys: '`1234567890-=;ςερτυθιοπ[]\\ασδφγηξκλ´\'ζχψωβνμ,./',
    shift: '~!@#$%^&*()_+:ΣΕΡΤΥΘΙΟΠ{}|ΑΣΔΦΓΗΞΚΛ¨"ΖΧΨΩΒΝΜ<>?',
  },
  georgian: {
    language: 'ka', name: 'Georgian', native: 'ქართული', hello: 'გამარჯობა',
    keys: '„1234567890-=ქწერტყუიოპ[]\\ასდფგჰჯკლ;\'ზხცვბნმ,./',
    shift: '“!@#$%^&*()_+QჭEღთYUIOP{}|AშDFGHჟKL:"ძXჩVBNM<>?',
  },
  armenian: {
    language: 'hy', name: 'Armenian', native: 'Հայերեն', hello: 'բարև',
    keys: '՝ֆձ֊,։՞․՛)օէղճփբսմուկըթծց»ջվգեանիտհպրժդչյզլքխշռ',
    shift: '՜ՖՁ—$…%և՚(ՕԷՂՃՓԲՍՄՈՒԿԸԹԾՑ«ՋՎԳԵԱՆԻՏՀՊՐԺԴՉՅԶԼՔԽՇՌ',
  },
  persian: {
    language: 'fa', name: 'Persian', native: 'فارسی', hello: 'سلام',
    keys: '\u200d۱۲۳۴۵۶۷۸۹۰-=ضصثقفغعهخحجچ\\شسیبلاتنمکگظطزرذدپو./',
    shift: '÷!٬٫﷼٪×،*)(ـ+\u0652\u064c\u064d\u064b\u064f\u0650\u064e\u0651][}{|ؤئيإأآة»«:؛ك\u0653ژ\u0670\u200c\u0654ء><؟',
  },
  dari: {
    language: 'fa-AF', name: 'Dari', native: 'دری', hello: 'سلام',
    keys: '\u200d۱۲۳۴۵۶۷۸۹۰-=ضصثقفغعهخحجچ\\شسیبلاتنمکگظطزرذدپو./',
    shift: '÷!٬٫٪×،*)(ـ+\u0652\u064c\u064d\u064b\u064f\u0650\u064e\u0651][}{|ؤئيإأآة»«:؛ك\u0653ژ\u0670\u200c\u0654ء><؟',
  },
  pashto: {
    language: 'ps', name: 'Pashto', native: 'پښتو', hello: 'سلام',
    keys: '\u200d۱۲۳۴۵۶۷۸۹۰-=ضصثقفغعهخحجچ\\شسیبلاتنمکګۍېزرذدړوږ/',
    shift: '÷!٬٫٪×»«)(ـ+\u0652\u064c\u064d\u064b\u064f\u0650\u064e\u0651ځڅ][*ښئيپأآټڼة:؛ظطژء\u200cډؤ،.؟',
  },
  urdu: {
    language: 'ur', name: 'Urdu', native: 'ا\u064fردو', hello: 'سلام',
    keys: '\u064b1234567890-=قوعرتےءیہپ][\\اسدفگحجکل؛\'زشچطبنم،۔/',
    shift: '~!@#$%^&*)(_+\u0652ؤ\u0670ڑٹ\u064eئ\u0650ۃ\u064f}{|آصڈ\u0651غھضخ\u0654:"ذژثظ.ں\u0658<>؟',
  },
  sindhi: {
    language: 'sd', name: 'Sindhi', native: 'س\u0650نڌي', hello: 'سلام',
    keys: '’1234567890ڏڌقصيرتٿعڳوپڇچڍاسدفگهجڪلکڱزخطڀبنم،.ئ',
    shift: '‘!\u0670ءءءء۽*)(_+\u064eض\u0650ڙٽثغھ\u064fڦڃڄٺآشڊڦگحج\u06e1:؛ـذ\u0651ظءٻڻ۾“”؟',
  },
  'kurdish-sorani': {
    language: 'ckb', name: 'Kurdish Sorani', native: 'کوردی سۆرانی', hello: 'سڵاو',
    keys: '\u200d١٢٣٤٥٦٧٨٩٠-=قوەرتیئحۆپ][\\اسدفگهژکل؛\'زخجڤبنم،./',
    shift: '÷!@#$%^&*)(ـ+XXهڕطێءعؤث}{|آشذإغ\u200cأكڵ:"ضصچظىةـ><؟',
  },
  'kurdish-kurmanji': {
    language: 'ku', name: 'Kurdish Kurmanji', native: 'Kurdî (Kurmancî)', hello: 'silav',
    keys: '"1234567890*-qwertyuiopxû,asdfghjklşîzxcvbnmêç.',
    shift: 'é!\'^+%&/()=?_QWERTYUIOPXÛ;ASDFGHJKLŞÎZXCVBNMÊÇ:',
  },
  uyghur: {
    language: 'ug', name: 'Uighur', native: 'ئۇيغۇرچە',
    keys: '`1234567890-=چۋېرتيۇڭوپ][\\ھسداەىقكل؛\'زشغۈبنم،.ئ',
    shift: '~!@#$%^&*)(—+چۋېرتيۇڭوپ»«|ھسژفگخجۆل:"زشغۈبنم›‹؟',
  },
  syriac: {
    language: 'syr', name: 'Assyrian', native: 'ܐܬܘܪܝܐ',
    keys: '\u070f1234567890-=ܔܨܖܩܦܜܥܗܞܚܓܕ܆ܫܣܝܒܠܐܬܢܡܟܛ][ܤܪܧ܀.ܘܙ܇',
    shift: '\u032e!\u030a\u0325\u0749♰♱܊»)(«+\u0730\u0733\u0736\u073a\u073d\u0740\u0741\u0308\u0304\u0307\u0303\u074a:\u0731\u0734\u0737\u073b\u073e\u0711ـ\u0324\u0331\u0323\u0330\u0732\u0735\u0738\u073c\u073f\u0739\u0742،؛؟',
  },
  bengali: {
    language: 'bn', name: 'Bengali', native: 'ব\u09be\u0982ল\u09be', variant: 'National',
    keys: '`১২৩৪৫৬৭৮৯০-=ঙযডপটচজহগড়[]\\\u09c3\u09c1\u09bfব\u09cd\u09beকতদ;\'\u0981\u09cb\u09c7রনসম,./',
    shift: '~!@#$%^&*()_+\u0982য়ঢফঠছঝঞঘঢ়{}|\u09d7\u09c2\u09c0ভ।অখথধ:"\u0983\u09cc\u09c8লণষশ<>?',
  },
  gujarati: {
    language: 'gu', name: 'Gujarati', native: 'ગ\u0ac1જર\u0abeત\u0ac0', variant: 'InScript', hello: 'નમસ\u0acdત\u0ac7',
    keys: '`૧૨૩૪૫૬૭૮૯૦-ઋ\u0acc\u0ac8\u0abe\u0ac0\u0ac2બહગદજડ\u0abc\u0ac9\u0acb\u0ac7\u0acd\u0abf\u0ac1પરકતચટz\u0a82મનવલસ,.ય',
    shift: '`ઍ\u0ac5૩૪૫૬૭૮()\u0a83\u0ac3ઔઐઆઈઊભઙઘધઝઢઞઑઓએઅઇઉફરખથછઠZ\u0a81ણનવળશષ।?',
  },
  punjabi: {
    language: 'pa', name: 'Punjabi', native: 'ਪ\u0a70ਜ\u0a3eਬ\u0a40', variant: 'InScript',
    keys: '`੧੨੩੪੫੬੭੮੯੦\u0a03=\u0a4c\u0a48\u0a3e\u0a40\u0a42ਬਹਗਦਜਡ\u0a3c\\\u0a4b\u0a47\u0a4d\u0a3f\u0a41ਪਰਕਤਚਟz\u0a02ਮਨਵਲਸ,.ਯ',
    shift: '`੧੨\u0a71ੴ☬੬੭੮()\u0a03+ਔਐਆਈਊਭਙਘਧਝਢਞ|ਓਏਅਇਉਫੜਖਥਛਠ\u0a01\u0a70ਣਨਵਲ਼ਸ਼<।?',
  },
  tamil: {
    language: 'ta', name: 'Tamil', native: 'தம\u0bbfழ\u0bcd', variant: 'InScript', hello: 'வணக\u0bcdகம\u0bcd',
    keys: '\u0bca1234567890-=\u0bcc\u0bc8\u0bbe\u0bc0\u0bc2yஹioஜ[ஞ\\\u0bcb\u0bc7\u0bcd\u0bbf\u0bc1பரகதசட\u0bc6\u0b82மநவலஸ,.ய',
    shift: 'ஒ123₹5678()ஃ+ஔஐஆஈஊyஙioஜ[ஞ|ஓஏஅஇஉபறகதசடஎ\u0b82ணனழளஶஷ।?',
  },
  telugu: {
    language: 'te', name: 'Telugu', native: 'త\u0c46ల\u0c41గ\u0c41', variant: 'InScript', hello: 'నమస\u0c4dక\u0c3eర\u0c02',
    keys: '\u0c4a౧౨౩౪౫౬౭౮౯౦\u0c03\u0c43\u0c4c\u0c48\u0c3e\u0c40\u0c42బహగదజడఞ\\\u0c4b\u0c47\u0c4d\u0c3f\u0c41పరకతచట\u0c46\u0c02మనవలస,.య',
    shift: 'ఒ౧౨#$%^&*()_ఋఔఐఆఈఊభఙఘధఝఢఞ|ఓఏఅఇఉఫఱఖథఛఠఎ\u0c01ణనవళశష.@',
  },
  kannada: {
    language: 'kn', name: 'Kannada', native: 'ಕನ\u0ccdನಡ', variant: 'InScript', hello: 'ನಮಸ\u0ccdಕ\u0cbeರ',
    keys: '\u0cca೧೨೩೪೫೬೭೮೯೦\u0c83\u0cc3\u0ccc\u0cc8\u0cbe\u0cc0\u0cc2ಬಹಗದಜಡ\u0cbc\\\u0ccb\u0cc7\u0ccd\u0cbf\u0cc1ಪರಕತಚಟ\u0cc6\u0c82ಮನವಲಸ,.ಯ',
    shift: 'ಒ೧೨೩೪೫೬೭೮೯೦\u0c83ಋಔಐಆಈಊಭಙಘಧಝಢಞ|ಓಏಅಇಉಫಱಖಥಛಠಎ\u0c82ಣನ಴ಳಶಷ.@',
  },
  malayalam: {
    language: 'ml', name: 'Malayalam', native: 'മലയ\u0d3eള\u0d02', variant: 'InScript', hello: 'നമസ\u0d4dക\u0d3eര\u0d02',
    keys: '\u0d4a൧൨൩൪൫൬൭൮൯൦-\u0d43\u0d4c\u0d48\u0d3e\u0d40\u0d42ബഹഗദജഡ\u200d\u200c\u0d4b\u0d47\u0d4d\u0d3f\u0d41പരകതചട\u0d46\u0d02മനവലസ,.യ',
    shift: 'ഒ!@#$%^&*()\u0d03ഋഔഐആഈഊഭങഘധഝഢഞ\\ഓഏഅഇഉഫറഖഥഛഠഎ\u200bണനഴളശഷ\u200d?',
  },
  odia: {
    language: 'or', name: 'Odia', native: 'ଓଡ\u0b3c\u0b3fଆ', variant: 'InScript', hello: 'ନମସ\u0b4dକ\u0b3eର',
    keys: '`୧୨୩୪୫୬୭୮୯୦\u0b03\u0b43\u0b4c\u0b48\u0b3e\u0b40\u0b42ବହଗଦଜଡ\u0b3c\\\u0b4b\u0b47\u0b4d\u0b3f\u0b41ପରକତଚଟz\u0b02ମନଵଲସ,.ଯ',
    shift: '`୧୨୩୪୫୬୭୮୯୦\u0b03ଋଔଐଆଈଊଭଙଘଧଝଢଞ|ଓଏଅଇଉଫରଖଥଛଠz\u0b01ଣନଵଳଶଷ.@',
  },
  marathi: {
    language: 'mr', name: 'Marathi', native: 'मर\u093eठ\u0940', variant: 'InScript', hello: 'नमस\u094dक\u093eर',
    keys: '\u0962१२३४५६७८९०-\u0943\u094c\u0948\u093e\u0940\u0942बहगदजड\u093c\u0949\u094b\u0947\u094d\u093f\u0941परकतचट\'\u0902मनवलस,.य',
    shift: 'ऌ!\u0945ऽ₹%^॰ॐ()\u0903ऋऔऐआईऊभङघधझढञऑओएअइउफऱखथछठॲ\u0901ण"ꣻळशष।?',
  },
  nepali: {
    language: 'ne', name: 'Nepali', native: 'न\u0947प\u093eल\u0940', hello: 'नमस\u094dत\u0947',
    keys: 'ऽ१२३४५६७८९०-\u200dट\u094c\u0947रतय\u0941\u093f\u094bपइएॐ\u093eसदउगहजकल;\'षडचवबनम,।\u094d',
    shift: '\u093c!@#$%^&*()\u0952\u200cठऔ\u0948\u0943थञ\u0942\u0940ओफईऐ\u0903आशधऊघअझख॥:"ऋढछ\u0901भण\u0902ङ.?',
  },
  thai: {
    language: 'th', name: 'Thai', native: 'ไทย', hello: 'สว\u0e31สด\u0e35',
    keys: '_ๅ/-ภถ\u0e38\u0e36คตจขชๆไำพะ\u0e31\u0e35รนยบลฃฟหกดเ\u0e49\u0e48าสวงผปแอ\u0e34\u0e37ทมใฝ',
    shift: '%+๑๒๓๔\u0e39฿๕๖๗๘๙๐"ฎฑธ\u0e4d\u0e4aณฯญฐ,ฅฤฆฏโฌ\u0e47\u0e4bษศซ.()ฉฮ\u0e3a\u0e4c?ฒฬฦ',
  },
  lao: {
    language: 'lo', name: 'Laotian', native: 'ລາວ', hello: 'ສະບາຍດ\u0eb5',
    keys: '\u200dຢຟໂຖ\u0eb8\u0eb9ຄຕຈຂຊ\u0ecd\u0ebbໄຳພະ\u0eb4\u0eb5ຣນຍບລໜ\u0eb1ຫກດເ\u0ec9\u0ec8າສວງຜປແອ\u0eb6\u0eb7ທມໃຝ',
    shift: '\u200d໑໒໓໔\u0ecc\u0ebc໕໖໗໘໙\u0ecd\u0ebb໐ຳ_+\u0eb4\u0eb5ຮນຽ-}ໝ\u0eb1;.,:\u0eca\u0ecb!?%=₭(ຯອ\u0eb6\u0eb7ໆ`$)',
  },
  khmer: {
    language: 'km', name: 'Cambodian', native: 'ខ\u17d2ម\u17c2រ', hello: 'ស\u17bdស\u17d2ត\u17b8',
    keys: '«១២៣៤៥៦៧៨៩០ឥឲឆ\u17b9\u17c1រតយ\u17bb\u17b7\u17c4ផ\u17c0ឪឮ\u17b6សដថងហ\u17d2កល\u17be\u17cbឋខចវបនម៼។\u17ca',
    shift: '»!ៗ"៛%\u17cd\u17d0\u17cf()\u17cc=ឈ\u17ba\u17c2ឬទ\u17bd\u17bc\u17b8\u17c5ភ\u17bfឧឭ៿\u17c3ឌធអ\u17c7ញគឡ៾\u17c9ឍឃជ៽ពណ\u17c6៻៕?',
  },
  burmese: {
    language: 'my', name: 'Myanmar', native: 'မ\u103cန\u103aမ\u102c', hello: 'မင\u103a\u1039ဂလ\u102cပ\u102b',
    keys: '`၁၂၃၄၅၆၇၈၉၀-=ဆတနမအပကငသစဟဩ၏\u1031\u103b\u102d\u103a\u102b\u1037\u103c\u102f\u1030\u1038\'ဖထခလဘည\u102c,./',
    shift: 'ဎဍၒဋ$%^ရ*()_+ဈဝဣ၎ဤ၌ဥ၍ဿဏဧဪ\\ဗ\u103e\u102e\u1039\u103d\u1036\u1032ဒဓဂ"ဇဌဃဠယဉဦ၊။?',
  },
  shan: {
    language: 'shn', name: 'Shan', native: 'တ\u1086\u1038',
    keys: '`1234567890-=ၸတၼမဢပၵငဝႁ[]\\\u1031\u1084\u102d\u103a\u103d\u1089\u1087\u102f\u1030\u1088\'ၽထၶလယၺ\u1062,./',
    shift: '~!@#$%^&*()_+ꩡၻꧣ႞\u103cၿၷရသႀ{}|\u1035\u1085\u102e\u1082\u1082\u1037\u1086ဒ\u108a\u1038"ၾꩪꧠꩮ\u103b႟\u1083၊။?',
  },
  tibetan: {
    language: 'bo', name: 'Tibetan', native: 'བ\u0f7cད་ས\u0f90ད',
    keys: 'ཨ༡༢༣༤༥༦༧༨༩༠ཧཝཅཆ\u0f7aརཏཡ\u0f74\u0f72\u0f7cཕཙཚཛའསདབངམ་གལཞ།ཟཤཀཁཔནmཐཇཉ',
    shift: '༁༪༫༬༭༮༯༰༱༲༳༼༽༕༖༗\u0fbcཊ\u0fbb\u0f18\u0f19༚༛༜༝༞\u0f71༟ཌ\u0f3e\u0f3f࿏༂༃༆༇༸༴ཥཀྵ\u0f87\u0f86ཎmཋ༺༻',
  },
  dzongkha: {
    language: 'dz', name: 'Dzongkha', native: 'ར\u0fab\u0f7cང་ཁ',
    keys: '༉༡༢༣༤༥༦༧༨༩༠༔།ཀཁགང\u0f72\u0f74\u0f7a\u0f7cཅཆཇཉཝཏཐདནཔཕབམཙཚཛཞཟའཡརལཤསཧཨ',
    shift: '༊༄༅༆཈༎༈༸༴༼༽\u0f7f༑\u0f90\u0f91\u0f92\u0f94\u0f80\u0f84\u0f7b\u0f7d\u0f95\u0f96\u0f97\u0f99\u0fad\u0f9f\u0fa0\u0fa1\u0fa3\u0fa4\u0fa5\u0fa6\u0fa8\u0fa9\u0faa\u0fab\u0fae\u0faf\u0f71\u0fb1\u0fb2\u0fb3\u0fb4\u0fb6\u0fb7\u0fb8',
  },
  cherokee: {
    language: 'chr', name: 'Cherokee', native: 'ᏣᎳᎩ', hello: 'ᎣᏏᏲ',
    keys: '`123ᏙᏦᏜᏋᏖᏒᏄᎿᏳᎪᎳᎡᏛᏔᏯᎤᎢᎣᏁᏕᎶᏩᎠᏍᏗᎩᎦᎯᏚᎸᎵᏨ\'ᎬᏴᏓᎥᎨᎾᏅ,.Ꮒ',
    shift: 'ᏊᎱᏇᏧᎰᎹᏝᏡᎺ()ᎼᎽᏆᏫᏣᏏᏘᏲᎭᏱᏬᏪᏑᏤᏮᏌᏎᏐᏈᏥᎲᎫᎧᎮᏠ"ᏃᏭᏟᏞᏰᎻᎷᏢᎴᏉ',
  },
  inuktitut: {
    language: 'iu', name: 'Inuktitut', native: 'ᐃᓄᒃᑎᑐᑦ', accents: '˙',
    keys: 'ᕻᖕᑉᕐᒃᑦᖅᒻᓐᓪᔾ-ᕝᖏᐃᕿᑭᑎᓯᒥᓂᓕᔨᒡ˙\\ᖑᐅᖁᑯᑐᓱᒧᓄᓗ;\'ᖓᐊᖃᑲᑕᓴᒪ,.ᔭ',
    shift: 'ᕵ1234567890_=ᒋᐱᕆᖖᙱᙳᙵᖤᖠᖦᔅᐞ|ᒍᐳᕈᕕ()ᔪᕗᖢ:"ᒐᐸᕋ?ᕼᓇᓚ<>ᕙ',
  },
  tamazight: {
    language: 'zgh', name: 'Tamazight', native: 'ⵜⴰⵎⴰⵣⵉⵖⵜ', hello: 'ⴰⵣⵓⵍ',
    keys: '²&2"\'(-7_90)=ⴰⵣⴻⵔⵜⵢⵓⵉⵄⵃⵯ$*ⵇⵙⴷⴼⴳⵀⵊⴽⵍⵎ\'ⵡⵅⵛⵖⴱⵏ,;:!',
    shift: '²1234567890°+ⴰⵥⴻⵕⵟⵢⵓⵉⵄⵃⵯ£µⵇⵚⴹⴼⴳⵀⵊⴽⵍⵎ%ⵡⵅⵛⵖⴱⵏ?./§',
  },
  twi: {
    language: 'ak', name: 'Twi', native: 'Twi',
    keys: '`1234567890-=ɛwertyuiop[]\\asdfghjkl;\'zɔcvbnm,./',
    shift: '~!@#₵%^&*()_+ƐWERTYUIOP{}|ASDFGHJKL:"ZƆCVBNM<>?',
  },
  ewe: {
    language: 'ee', name: 'Ewe', native: 'Eʋegbe',
    keys: '`1234567890-=ɛwertyuiopɔʋɖasdfghƒkl;\'zxŋvbnm,./',
    shift: '~!@#₵%^&*()_+ƐWERTYUIOPƆƲƉASDFGHƑKL:"ZXŊVBNM<>?',
  },
  hausa: {
    language: 'ha', name: 'Hausa', native: 'Hausa', hello: 'sannu',
    keys: '`1234567890-=qüertyuiopƴǧ\\asɗfghjklıǝɲxcvbnñ,çş',
    shift: '~!@#₦%^&*()_+QÜERTYUIOPƳǦ|ASƊFGHJKLİƎƝXCVBNÑ<ÇŞ',
  },
  yoruba: {
    language: 'yo', name: 'Yoruba', native: 'Yorùbá',
    keys: '`1234567890-=ẹwertyuiop[]\\asdfghjkl;\'zọcṣbnm,./',
    shift: '~!@#₦%^&*()_+ẸWERTYUIOP{}|ASDFGHJKL:"ZỌCṢBNM<>?',
  },
  igbo: {
    language: 'ig', name: 'Igbo', native: 'Igbo', hello: 'ndewo',
    keys: '`1234567890-=ịwertyuiopọ]\\asdfghjklụ\'zṅcvbnm,./',
    shift: '~!@#₦%^&*()_+ỊWERTYUIOPỌ}|ASDFGHJKLỤ"ZṄCVBNM<>?',
  },
  korean: {
    language: 'ko', name: 'Korean', native: '한국어', variant: '2-set', hello: '안녕',
    keys: '`1234567890-=ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ[]\\ㅁㄴㅇㄹㅎㅗㅓㅏㅣ;\'ㅋㅌㅊㅍㅠㅜㅡ,./',
    shift: '~!@#$%^&*()_+ㅃㅉㄸㄲㅆㅛㅕㅑㅒㅖ{}|ㅁㄴㅇㄹㅎㅗㅓㅏㅣ:"ㅋㅌㅊㅍㅠㅜㅡ<>?',
  },
};
