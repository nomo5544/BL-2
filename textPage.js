/* BibleLink — логіка застосунку.
   Сторінки зберігаються в localStorage, біблійний текст береться з bibleText.json / bibleTextEN.json / bibleTextRU.json. */

const STORAGE_KEY = 'bible_pages';
const LANG_STORAGE_KEY = 'bible_ui_lang';
const SUPPORTED_LANGS = ['uk', 'en', 'ru'];
const DEFAULT_LANG = 'uk';
const MAX_VERSES = 40;        // максимум віршів у підказці для діапазону
const CHAPTER_PREVIEW = 10;   // скільки віршів показувати, якщо вказано лише розділ

const I18N = {
    uk: {
        langLabel: 'Вибір мови',
        welcomeHtml: '<p>«Коли хто говорить, говори, як Божі слова. Коли хто служить, то служи, як від сили, яку дає Бог, щоб Бог прославлявся в усьому Ісусом Христом, що Йому слава та влада на віки вічні, амінь.» (1 Петра 4:11)</p>',
        versionLabel: 'Версія:',
        addBtn: 'додати',
        addBtnAria: 'Додати сторінку',
        pageTitlePlaceholder: 'Назва вкладки (напр. Частина 1)',
        inputPlaceholder: 'Вставте або напишіть текст тут...',
        saveBtn: 'Зберегти',
        cancelBtn: 'Скасувати',
        uploadBtn: 'Завантажити файл',
        fileHint: 'Word (.docx), PDF, TXT',
        fileLoading: 'Завантаження…',
        pdfProgress: (n, total) => `Читання PDF: сторінка ${n} з ${total}…`,
        fileEmptyError: 'У файлі не знайдено тексту.',
        fileReady: (name) => `Готово: ${name}. Перегляньте текст і натисніть «Зберегти» (або Enter).`,
        fileGenericError: 'Не вдалося прочитати файл.',
        untitled: 'Без назви',
        defaultLesson: (n) => `Урок ${n}`,
        deleteTabAria: 'Видалити сторінку',
        deleteConfirm: (title) => `Видалити «${title}»?`,
        deleteSaveFail: 'Не вдалося оновити збережені дані. Зміни можуть зникнути після перезапуску.',
        saveQuotaFail: 'Не вдалося зберегти: сховище браузера заповнене. Видаліть непотрібні сторінки.',
        minUnit: 'хв',
        sessionPrefix: 'сесія: ',
        progressAria: 'Прогрес за часом',
        progressTitle: 'Натисніть, щоб змінити тривалість',
        limitBtnTitle: 'Змінити тривалість смуги прогресу',
        limitPopAria: 'Тривалість смуги прогресу',
        limitSaveBtn: 'так',
        timerStart: 'Старт',
        timerStop: 'Стоп',
        cacheResetConfirm: 'Оновити застосунок до найновішої версії?',
        installBtn: 'Встановити додаток',
        iosInstallTitle: 'Встановлення на iPhone / iPad',
        iosInstallSteps: '1. Натисніть кнопку «Поділитися» у панелі Safari.\n2. Прокрутіть вниз і виберіть «На початковий екран».',
        iosInstallClose: 'Закрити'
    },
    en: {
        langLabel: 'Language',
        welcomeHtml: '<p>“If anyone speaks, let him speak as the oracles of God. If anyone ministers, let him do it as with the ability which God supplies, that in all things God may be glorified through Jesus Christ, to whom belong the glory and the dominion forever and ever. Amen.” (1 Peter 4:11)</p>',
        versionLabel: 'Version:',
        addBtn: 'add',
        addBtnAria: 'Add page',
        pageTitlePlaceholder: 'Tab title (e.g. Part 1)',
        inputPlaceholder: 'Paste or write text here...',
        saveBtn: 'Save',
        cancelBtn: 'Cancel',
        uploadBtn: 'Upload file',
        fileHint: 'Word (.docx), PDF, TXT',
        fileLoading: 'Loading…',
        pdfProgress: (n, total) => `Reading PDF: page ${n} of ${total}…`,
        fileEmptyError: 'No text found in the file.',
        fileReady: (name) => `Ready: ${name}. Review the text and click “Save” (or press Enter).`,
        fileGenericError: 'Failed to read the file.',
        untitled: 'Untitled',
        defaultLesson: (n) => `Lesson ${n}`,
        deleteTabAria: 'Delete page',
        deleteConfirm: (title) => `Delete “${title}”?`,
        deleteSaveFail: 'Failed to update saved data. Changes may be lost after restart.',
        saveQuotaFail: 'Could not save: browser storage is full. Delete unused pages.',
        minUnit: 'min',
        sessionPrefix: 'session: ',
        progressAria: 'Time progress',
        progressTitle: 'Click to change duration',
        limitBtnTitle: 'Change progress bar duration',
        limitPopAria: 'Progress bar duration',
        limitSaveBtn: 'ok',
        timerStart: 'Start',
        timerStop: 'Stop',
        cacheResetConfirm: 'Update the app to the latest version?',
        installBtn: 'Install app',
        iosInstallTitle: 'Install on iPhone / iPad',
        iosInstallSteps: '1. Tap the Share button in Safari.\n2. Scroll down and tap "Add to Home Screen".',
        iosInstallClose: 'Close'
    },
    ru: {
        langLabel: 'Выбор языка',
        welcomeHtml: '<p>«Говорит ли кто, говори как слова Божии; служит ли кто, служи по силе, какую дает Бог, дабы во всем прославлялся Бог через Иисуса Христа, Которому слава и держава во веки веков. Аминь.» (1 Петра 4:11)</p>',
        versionLabel: 'Версия:',
        addBtn: 'добавить',
        addBtnAria: 'Добавить страницу',
        pageTitlePlaceholder: 'Название вкладки (напр. Часть 1)',
        inputPlaceholder: 'Вставьте или напишите текст здесь...',
        saveBtn: 'Сохранить',
        cancelBtn: 'Отменить',
        uploadBtn: 'Загрузить файл',
        fileHint: 'Word (.docx), PDF, TXT',
        fileLoading: 'Загрузка…',
        pdfProgress: (n, total) => `Чтение PDF: страница ${n} из ${total}…`,
        fileEmptyError: 'В файле не найдено текста.',
        fileReady: (name) => `Готово: ${name}. Проверьте текст и нажмите «Сохранить» (или Enter).`,
        fileGenericError: 'Не удалось прочитать файл.',
        untitled: 'Без названия',
        defaultLesson: (n) => `Урок ${n}`,
        deleteTabAria: 'Удалить страницу',
        deleteConfirm: (title) => `Удалить «${title}»?`,
        deleteSaveFail: 'Не удалось обновить сохраненные данные. Изменения могут исчезнуть после перезапуска.',
        saveQuotaFail: 'Не удалось сохранить: хранилище браузера заполнено. Удалите ненужные страницы.',
        minUnit: 'мин',
        sessionPrefix: 'сессия: ',
        progressAria: 'Прогресс по времени',
        progressTitle: 'Нажмите, чтобы изменить длительность',
        limitBtnTitle: 'Изменить длительность полосы прогресса',
        limitPopAria: 'Длительность полосы прогресса',
        limitSaveBtn: 'да',
        timerStart: 'Старт',
        timerStop: 'Стоп',
        cacheResetConfirm: 'Обновить приложение до последней версии?',
        installBtn: 'Установить приложение',
        iosInstallTitle: 'Установка на iPhone / iPad',
        iosInstallSteps: '1. Нажмите кнопку «Поделиться» в панели Safari.\n2. Прокрутите вниз и выберите «На экран „Домой“».',
        iosInstallClose: 'Закрыть'
    }
};

let currentLang = DEFAULT_LANG;

function loadLang() {
    try {
        const saved = localStorage.getItem(LANG_STORAGE_KEY);
        if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) { /* ignore */ }
    return DEFAULT_LANG;
}

function t(key, ...args) {
    const dict = I18N[currentLang] || I18N[DEFAULT_LANG];
    const val = dict[key] !== undefined ? dict[key] : I18N[DEFAULT_LANG][key];
    return typeof val === 'function' ? val(...args) : val;
}

window.BibleI18n = {
    getLang: () => currentLang,
    setLang: (lang) => applyLanguage(lang),
    t
};

const BIBLE_FILES = {
    uk: 'bibleText.json',
    en: 'bibleTextEN.json',
    ru: 'bibleTextRU.json'
};

let bibleData = {};
const bibleCache = {};
const biblePromises = {};
let pages = [];
let currentPageIndex = null;  // null = жодна сторінка не відкрита
let defaultContentHtml = '';
let tooltip = null;
let tooltipLink = null;

const canHover = window.matchMedia ? window.matchMedia('(hover: hover)').matches : true;
const $ = (id) => document.getElementById(id);
// Прив'язує обробник, якщо елемент існує (відсутній елемент не повинен зупиняти запуск усього застосунку)
function on(id, eventName, handler) {
    const el = $(id);
    if (el) el.addEventListener(eventName, handler);
}

/* ---------- Канонічний перелік 66 книг (ключі у відповідних .json файлах) ---------- */
const BIBLE_BOOKS = [
    { uk: "Буття", en: "Genesis", ru: "Бытие" },
    { uk: "Вихід", en: "Exodus", ru: "Исход" },
    { uk: "Левит", en: "Leviticus", ru: "Левит" },
    { uk: "Числа", en: "Numbers", ru: "Числа" },
    { uk: "Повторення Закону", en: "Deuteronomy", ru: "Второзаконие" },
    { uk: "Ісус Навин", en: "Joshua", ru: "Иисус Навин" },
    { uk: "Судді", en: "Judges", ru: "Судьи" },
    { uk: "Рут", en: "Ruth", ru: "Руфь" },
    { uk: "1 Самуїлова", en: "1 Samuel", ru: "1 Царств" },
    { uk: "2 Самуїлова", en: "2 Samuel", ru: "2 Царств" },
    { uk: "1 Царів", en: "1 Kings", ru: "3 Царств" },
    { uk: "2 Царів", en: "2 Kings", ru: "4 Царств" },
    { uk: "1 Хронік", en: "1 Chronicles", ru: "1 Паралипоменон" },
    { uk: "2 Хронік", en: "2 Chronicles", ru: "2 Паралипоменон" },
    { uk: "Ездра", en: "Ezra", ru: "Ездра" },
    { uk: "Неемія", en: "Nehemiah", ru: "Неемия" },
    { uk: "Естер", en: "Esther", ru: "Есфирь" },
    { uk: "Йов", en: "Job", ru: "Иов" },
    { uk: "Псалми", en: "Psalms", ru: "Псалтирь" },
    { uk: "Приповісті", en: "Proverbs", ru: "Притчи" },
    { uk: "Екклезіяст", en: "Ecclesiastes", ru: "Екклезиаст" },
    { uk: "Пісня Над Піснями", en: "Song of Solomon", ru: "Песнь Песней" },
    { uk: "Ісая", en: "Isaiah", ru: "Исаия" },
    { uk: "Єремія", en: "Jeremiah", ru: "Иеремия" },
    { uk: "Плач Єремії", en: "Lamentations", ru: "Плач Иеремии" },
    { uk: "Єзекіїль", en: "Ezekiel", ru: "Иезекииль" },
    { uk: "Даниїл", en: "Daniel", ru: "Даниил" },
    { uk: "Осія", en: "Hosea", ru: "Осия" },
    { uk: "Йоїл", en: "Joel", ru: "Иоиль" },
    { uk: "Амос", en: "Amos", ru: "Амос" },
    { uk: "Овадія", en: "Obadiah", ru: "Авдий" },
    { uk: "Йона", en: "Jonah", ru: "Иона" },
    { uk: "Михей", en: "Micah", ru: "Михей" },
    { uk: "Наум", en: "Nahum", ru: "Наум" },
    { uk: "Авакум", en: "Habakkuk", ru: "Аввакум" },
    { uk: "Софонія", en: "Zephaniah", ru: "Софония" },
    { uk: "Огій", en: "Haggai", ru: "Аггей" },
    { uk: "Захарія", en: "Zechariah", ru: "Захария" },
    { uk: "Малахія", en: "Malachi", ru: "Малахия" },
    { uk: "Від Матвія", en: "Matthew", ru: "Матфея" },
    { uk: "Від Марка", en: "Mark", ru: "Марка" },
    { uk: "Від Луки", en: "Luke", ru: "Луки" },
    { uk: "Від Івана", en: "John", ru: "Иоанна" },
    { uk: "Дії Апостолів", en: "Acts", ru: "Деяния" },
    { uk: "До Римлян", en: "Romans", ru: "Римлянам" },
    { uk: "1 до Коринтян", en: "1 Corinthians", ru: "1 Коринфянам" },
    { uk: "2 до Коринтян", en: "2 Corinthians", ru: "2 Коринфянам" },
    { uk: "До Галатів", en: "Galatians", ru: "Галатам" },
    { uk: "До Ефесян", en: "Ephesians", ru: "Ефесянам" },
    { uk: "До Филип'ян", en: "Philippians", ru: "Филиппийцам" },
    { uk: "До Колосян", en: "Colossians", ru: "Колоссянам" },
    { uk: "1 до Солунян", en: "1 Thessalonians", ru: "1 Фессалоникийцам" },
    { uk: "2 до Солунян", en: "2 Thessalonians", ru: "2 Фессалоникийцам" },
    { uk: "1 до Тимофія", en: "1 Timothy", ru: "1 Тимофею" },
    { uk: "2 до Тимофія", en: "2 Timothy", ru: "2 Тимофею" },
    { uk: "До Тита", en: "Titus", ru: "Титу" },
    { uk: "До Филимона", en: "Philemon", ru: "Филимону" },
    { uk: "До Євреїв", en: "Hebrews", ru: "Евреям" },
    { uk: "Якова", en: "James", ru: "Иакова" },
    { uk: "1 Петра", en: "1 Peter", ru: "1 Петра" },
    { uk: "2 Петра", en: "2 Peter", ru: "2 Петра" },
    { uk: "1 Івана", en: "1 John", ru: "1 Иоанна" },
    { uk: "2 Івана", en: "2 John", ru: "2 Иоанна" },
    { uk: "3 Івана", en: "3 John", ru: "3 Иоанна" },
    { uk: "Юди", en: "Jude", ru: "Иуды" },
    { uk: "Об'явлення", en: "Revelation", ru: "Откровение" }
];

const BOOK_TRANSLATIONS = {};
BIBLE_BOOKS.forEach((entry, idx) => {
    entry.index = idx;
    BOOK_TRANSLATIONS[entry.uk] = entry;
    BOOK_TRANSLATIONS[entry.en] = entry;
    BOOK_TRANSLATIONS[entry.ru] = entry;
});

function getBookName(idx, lang = currentLang) {
    const entry = BIBLE_BOOKS[idx];
    return entry ? (entry[lang] || entry[DEFAULT_LANG]) : '';
}

function translateBookName(book, lang = currentLang) {
    const entry = BOOK_TRANSLATIONS[book];
    if (entry) return entry[lang] || entry[DEFAULT_LANG];
    return book;
}

/* ---------- Словники скорочень для кожної мови ---------- */
const UK_BOOK_ALIASES = {
    "бут": "Буття", "буття": "Буття",
    "вих": "Вихід", "вихід": "Вихід",
    "лев": "Левит", "левит": "Левит",
    "чис": "Числа", "числа": "Числа",
    "повт": "Повторення Закону", "повторення": "Повторення Закону", "втор": "Повторення Закону", "повторення закону": "Повторення Закону",
    "існ": "Ісус Навин", "нав": "Ісус Навин", "ісус навин": "Ісус Навин",
    "суд": "Судді", "суддів": "Судді", "судді": "Судді",
    "рут": "Рут", "Рути": "Рут",
    "1сам": "1 Самуїлова", "1самуїлова": "1 Самуїлова", "1 сам": "1 Самуїлова", "1 самуїлова": "1 Самуїлова",
    "2сам": "2 Самуїлова", "2самуїлова": "2 Самуїлова", "2 сам": "2 Самуїлова", "2 самуїлова": "2 Самуїлова",
    "1цар": "1 Царів", "1царів": "1 Царів", "1 цар": "1 Царів", "1 царів": "1 Царів",
    "2цар": "2 Царів", "2царів": "2 Царів", "2 цар": "2 Царів", "2 царів": "2 Царів",
    "1хр": "1 Хронік", "1хронік": "1 Хронік", "1 хр": "1 Хронік", "1 хронік": "1 Хронік",
    "2хр": "2 Хронік", "2Хр": "2 Хронік", "2Хронік": "2 Хронік", "2 хр": "2 Хронік", "2 хронік": "2 Хронік",
    "езд": "Ездра", "ездри": "Ездра", "ездра": "Ездра",
    "неем": "Неемія", "неемії": "Неемія", "неемія": "Неемія", "неєм": "Неемія",
    "ест": "Естер", "Естер": "Естер",
    "йов": "Йов", "йова": "Йов",
    "пс": "Псалми", "псалом": "Псалми", "псалми": "Псалми", "псалтир": "Псалми", "псалм": "Псалми",
    "прип": "Приповісті", "приповістей": "Приповісті", "приповісті": "Приповісті",
    "еккл": "Екклезіяст", "екклезіяст": "Екклезіяст", "екклезіаст": "Екклезіяст", "ек": "Екклезіяст", "екл": "Екклезіяст",
    "пісн": "Пісня Над Піснями", "пісня": "Пісня Над Піснями", "Пісня Над Піснями": "Пісня Над Піснями",
    "іс": "Ісая", "ісаї": "Ісая", "ісая": "Ісая",
    "єр": "Єремія", "єремії": "Єремія", "єремія": "Єремія", "єрем": "Єремія",
    "плач": "Плач Єремії", "плач єремії": "Плач Єремії",
    "єзк": "Єзекіїль", "єзекіїля": "Єзекіїль", "єзекіїль": "Єзекіїль", "єзек": "Єзекіїль", "єз": "Єзекіїль",
    "дан": "Даниїл", "даниїла": "Даниїл", "даниїл": "Даниїл",
    "ос": "Осія", "осії": "Осія", "осія": "Осія",
    "йоіл": "Йоїл", "йоіла": "Йоїл", "йол": "Йоїл",
    "ам": "Амос", "амоса": "Амос", "амос": "Амос",
    "ов": "Овадія", "овд": "Овадія", "овдій": "Овадія", "овадія": "Овадія",
    "йона": "Йона", "йони": "Йона", "іона": "Йона",
    "мих": "Михей", "михея": "Михей", "михей": "Михей",
    "наум": "Наум", "наума": "Наум",
    "авк": "Авакум", "авакума": "Авакум", "авакум": "Авакум", "авак": "Авакум", "аввакум": "Авакум", "ав": "Авакум",
    "соф": "Софонія", "софонії": "Софонія", "софонія": "Софонія",
    "ог": "Огій", "огія": "Огій", "огій": "Огій", "Аггей": "Огій", "Аг": "Огій", "Агг": "Огій",
    "зах": "Захарія", "захарії": "Захарія", "захарія": "Захарія",
    "мал": "Малахія", "малахії": "Малахія", "малахія": "Малахія",
    "мат": "Від Матвія", "матвія": "Від Матвія", "мт": "Від Матвія", "мф": "Від Матвія", "від матвія": "Від Матвія",
    "мар": "Від Марка", "марка": "Від Марка", "мр": "Від Марка", "марк": "Від Марка", "від марка": "Від Марка", "мк": "Від Марка",
    "лук": "Від Луки", "луки": "Від Луки", "лк": "Від Луки", "від луки": "Від Луки",
    "ів": "Від Івана", "івана": "Від Івана", "від івана": "Від Івана", "іван": "Від Івана",
    "дії": "Дії Апостолів", "Дії": "Дії Апостолів", "Дії апостолів": "Дії Апостолів",
    "рим": "До Римлян", "римлянам": "До Римлян", "римлян": "До Римлян", "До римлян": "До Римлян",
    "1кор": "1 до Коринтян", "1коринтянам": "1 до Коринтян", "1 коринтянам": "1 до Коринтян", "1 кор": "1 до Коринтян", "1 до коринтян": "1 до Коринтян", "1 коринтян": "1 до Коринтян",
    "2кор": "2 до Коринтян", "2коринтянам": "2 до Коринтян", "2 коринтянам": "2 до Коринтян", "2 кор": "2 до Коринтян", "2 до коринтян": "2 до Коринтян", "2 коринтян": "2 до Коринтян",
    "гал": "До Галатів", "галатів": "До Галатів", "до галатів": "До Галатів", "галатам": "До Галатів", "галат": "До Галатів",
    "еф": "До Ефесян", "ефесянам": "До Ефесян", "до ефесян": "До Ефесян", "ефесян": "До Ефесян", "ефес": "До Ефесян",
    "фил": "До Филип'ян", "филип'янам": "До Филип'ян", "до филип'ян": "До Филип'ян", "флп": "До Филип'ян", "филип’ян": "До Филип'ян",
    "кол": "До Колосян", "колосянам": "До Колосян", "колосян": "До Колосян", "до колосян": "До Колосян",
    "1сол": "1 до Солунян", "1Фес": "1 до Солунян", "1 солунянам": "1 до Солунян", "1 сол": "1 до Солунян", "1 до солунян": "1 до Солунян",
    "2сол": "2 до Солунян", "2Фес": "2 до Солунян", "2 сол": "2 до Солунян", "2 до солунян": "2 до Солунян", "2 солунянам": "2 до Солунян",
    "1тим": "1 до Тимофія", "1тимофію": "1 до Тимофія", "1 тимофію": "1 до Тимофія", "1 тим": "1 до Тимофія", "1 Тим": "1 до Тимофія", "1 до Тимофія": "1 до Тимофія", "1 тимофія": "1 до Тимофія",
    "2тим": "2 до Тимофія", "2тимофію": "2 до Тимофія", "2 тим": "2 до Тимофія", "2 до Тимофія": "2 до Тимофія", "2 Тимофія": "2 до Тимофія",
    "тит": "До Тита", "титу": "До Тита", "тита": "До Тита", "до тита": "До Тита",
    "флм": "До Филимона", "филимону": "До Филимона", "до филимона": "До Филимона",
    "євр": "До Євреїв", "євреям": "До Євреїв", "євреїв": "До Євреїв", "до євреїв": "До Євреїв",
    "як": "Якова", "якова": "Якова", "яків": "Якова",
    "1пет": "1 Петра", "1петра": "1 Петра", "1 петра": "1 Петра", "1 пет": "1 Петра", "1Пет": "1 Петра", "1петр": "1 Петра", "1 петр": "1 Петра",
    "2пет": "2 Петра", "2петра": "2 Петра", "2 пет": "2 Петра", "2 петра": "2 Петра", "2Пет": "2 Петра", "2петр": "2 Петра", "2 петр": "2 Петра",
    "1ів": "1 Івана", "1івана": "1 Івана", "1 івана": "1 Івана", "1 ів": "1 Івана", "1 Івана": "1 Івана",
    "2ів": "2 Івана", "2івана": "2 Івана", "2 івана": "2 Івана", "2 ів": "2 Івана",
    "3ів": "3 Івана", "3івана": "3 Івана", "3 івана": "3 Івана", "3 ів": "3 Івана",
    "юди": "Юди", "юд": "Юди",
    "об": "Об'явлення", "об'яв": "Об'явлення", "об'явл": "Об'явлення", "одкр": "Об'явлення", "Об’явлення": "Об'явлення"
};

const EN_BOOK_ALIASES = {
    "genesis": "Буття", "gen": "Буття", "ge": "Буття", "gn": "Буття",
    "exodus": "Вихід", "exod": "Вихід", "exo": "Вихід", "ex": "Вихід",
    "leviticus": "Левит", "lev": "Левит", "lv": "Левит",
    "numbers": "Числа", "num": "Числа", "nu": "Числа", "nm": "Числа",
    "deuteronomy": "Повторення Закону", "deut": "Повторення Закону", "deu": "Повторення Закону", "dt": "Повторення Закону",
    "joshua": "Ісус Навин", "josh": "Ісус Навин", "jos": "Ісус Навин",
    "judges": "Судді", "judg": "Судді", "jdg": "Судді",
    "ruth": "Рут", "rth": "Рут",
    "1 samuel": "1 Самуїлова", "1 sam": "1 Самуїлова", "1 sa": "1 Самуїлова", "1 sm": "1 Самуїлова", "1sam": "1 Самуїлова",
    "2 samuel": "2 Самуїлова", "2 sam": "2 Самуїлова", "2 sa": "2 Самуїлова", "2 sm": "2 Самуїлова", "2sam": "2 Самуїлова",
    "1 kings": "1 Царів", "1 kgs": "1 Царів", "1 ki": "1 Царів", "1 kg": "1 Царів", "1kings": "1 Царів", "1kgs": "1 Царів",
    "2 kings": "2 Царів", "2 kgs": "2 Царів", "2 ki": "2 Царів", "2 kg": "2 Царів", "2kings": "2 Царів", "2kgs": "2 Царів",
    "1 chronicles": "1 Хронік", "1 chron": "1 Хронік", "1 chr": "1 Хронік", "1 ch": "1 Хронік", "1chr": "1 Хронік",
    "2 chronicles": "2 Хронік", "2 chron": "2 Хронік", "2 chr": "2 Хронік", "2 ch": "2 Хронік", "2chr": "2 Хронік",
    "ezra": "Ездра", "ezr": "Ездра",
    "nehemiah": "Неемія", "neh": "Неемія",
    "esther": "Естер", "esth": "Естер", "est": "Естер",
    "job": "Йов", "jb": "Йов",
    "psalms": "Псалми", "psalm": "Псалми", "pslm": "Псалми", "psa": "Псалми", "psm": "Псалми", "pss": "Псалми", "ps": "Псалми",
    "proverbs": "Приповісті", "prov": "Приповісті", "pro": "Приповісті", "prv": "Приповісті",
    "ecclesiastes": "Екклезіяст", "eccles": "Екклезіяст", "eccl": "Екклезіяст", "ecc": "Екклезіяст", "qoh": "Екклезіяст",
    "song of solomon": "Пісня Над Піснями", "song of songs": "Пісня Над Піснями", "song of sol": "Пісня Над Піснями", "song": "Пісня Над Піснями", "sos": "Пісня Над Піснями", "cant": "Пісня Над Піснями", "canticles": "Пісня Над Піснями",
    "isaiah": "Ісая", "isa": "Ісая",
    "jeremiah": "Єремія", "jer": "Єремія",
    "lamentations": "Плач Єремії", "lam": "Плач Єремії",
    "ezekiel": "Єзекіїль", "ezek": "Єзекіїль", "eze": "Єзекіїль", "ezk": "Єзекіїль",
    "daniel": "Даниїл", "dan": "Даниїл", "dn": "Даниїл",
    "hosea": "Осія", "hos": "Осія",
    "joel": "Йоїл", "joe": "Йоїл",
    "amos": "Амос", "amo": "Амос",
    "obadiah": "Овадія", "obad": "Овадія", "oba": "Овадія", "ob": "Овадія",
    "jonah": "Йона", "jon": "Йона", "jnh": "Йона",
    "micah": "Михей", "mic": "Михей",
    "nahum": "Наум", "nah": "Наум",
    "habakkuk": "Авакум", "hab": "Авакум", "hb": "Авакум",
    "zephaniah": "Софонія", "zeph": "Софонія", "zep": "Софонія", "zp": "Софонія",
    "haggai": "Огій", "hag": "Огій", "hg": "Огій",
    "zechariah": "Захарія", "zech": "Захарія", "zec": "Захарія", "zc": "Захарія",
    "malachi": "Малахія", "mal": "Малахія",
    "matthew": "Від Матвія", "matt": "Від Матвія", "mat": "Від Матвія", "mt": "Від Матвія",
    "mark": "Від Марка", "mrk": "Від Марка", "mar": "Від Марка", "mk": "Від Марка",
    "luke": "Від Луки", "luk": "Від Луки", "lk": "Від Луки",
    "john": "Від Івана", "joh": "Від Івана", "jhn": "Від Івана", "jn": "Від Івана",
    "acts": "Дії Апостолів", "act": "Дії Апостолів",
    "romans": "До Римлян", "rom": "До Римлян",
    "1 corinthians": "1 до Коринтян", "1 cor": "1 до Коринтян", "1 co": "1 до Коринтян", "1cor": "1 до Коринтян",
    "2 corinthians": "2 до Коринтян", "2 cor": "2 до Коринтян", "2 co": "2 до Коринтян", "2cor": "2 до Коринтян",
    "galatians": "До Галатів", "gal": "До Галатів",
    "ephesians": "До Ефесян", "eph": "До Ефесян", "ephes": "До Ефесян",
    "philippians": "До Филип'ян", "phil": "До Филип'ян", "php": "До Филип'ян",
    "colossians": "До Колосян", "col": "До Колосян",
    "1 thessalonians": "1 до Солунян", "1 thess": "1 до Солунян", "1 thes": "1 до Солунян", "1 th": "1 до Солунян", "1thess": "1 до Солунян",
    "2 thessalonians": "2 до Солунян", "2 thess": "2 до Солунян", "2 thes": "2 до Солунян", "2 th": "2 до Солунян", "2thess": "2 до Солунян",
    "1 timothy": "1 до Тимофія", "1 tim": "1 до Тимофія", "1 ti": "1 до Тимофія", "1 tm": "1 до Тимофія", "1tim": "1 до Тимофія",
    "2 timothy": "2 до Тимофія", "2 tim": "2 до Тимофія", "2 ti": "2 до Тимофія", "2 tm": "2 до Тимофія", "2tim": "2 до Тимофія",
    "titus": "До Тита", "tit": "До Тита",
    "philemon": "До Филимона", "philem": "До Филимона", "phlm": "До Филимона", "phm": "До Филимона",
    "hebrews": "До Євреїв", "heb": "До Євреїв",
    "james": "Якова", "jas": "Якова", "jm": "Якова",
    "1 peter": "1 Петра", "1 pet": "1 Петра", "1 pe": "1 Петра", "1 pt": "1 Петра", "1pet": "1 Петра",
    "2 peter": "2 Петра", "2 pet": "2 Петра", "2 pe": "2 Петра", "2 pt": "2 Петра", "2pet": "2 Петра",
    "1 john": "1 Івана", "1 jn": "1 Івана", "1 jhn": "1 Івана", "1 jo": "1 Івана", "1john": "1 Івана", "1jn": "1 Івана",
    "2 john": "2 Івана", "2 jn": "2 Івана", "2 jhn": "2 Івана", "2 jo": "2 Івана", "2john": "2 Івана", "2jn": "2 Івана",
    "3 john": "3 Івана", "3 jn": "3 Івана", "3 jhn": "3 Івана", "3 jo": "3 Івана", "3john": "3 Івана", "3jn": "3 Івана",
    "jude": "Юди", "jud": "Юди",
    "revelation": "Об'явлення", "revelations": "Об'явлення", "rev": "Об'явлення", "apoc": "Об'явлення"
};

const RU_BOOK_ALIASES = {
    "бытие": "Буття", "бытия": "Буття", "быт": "Буття",
    "исход": "Вихід", "исхода": "Вихід", "исх": "Вихід",
    "левит": "Левит", "левита": "Левит", "лев": "Левит",
    "числа": "Числа", "чисел": "Числа", "чис": "Числа",
    "второзаконие": "Повторення Закону", "второзакония": "Повторення Закону", "втор": "Повторення Закону",
    "иисус навин": "Ісус Навин", "иисуса навина": "Ісус Навин", "иис нав": "Ісус Навин", "нав": "Ісус Навин",
    "судьи": "Судді", "судей": "Судді", "суд": "Судді",
    "руфь": "Рут", "руфи": "Рут", "руф": "Рут",
    "1 царств": "1 Самуїлова", "1 царст": "1 Самуїлова", "1 цар": "1 Самуїлова", "1 сам": "1 Самуїлова", "1 самуила": "1 Самуїлова",
    "2 царств": "2 Самуїлова", "2 царст": "2 Самуїлова", "2 цар": "2 Самуїлова", "2 сам": "2 Самуїлова", "2 самуила": "2 Самуїлова",
    "3 царств": "1 Царів", "3 царст": "1 Царів", "3 цар": "1 Царів",
    "4 царств": "2 Царів", "4 царст": "2 Царів", "4 цар": "2 Царів",
    "1 паралипоменон": "1 Хронік", "1 пар": "1 Хронік",
    "2 паралипоменон": "2 Хронік", "2 пар": "2 Хронік",
    "ездра": "Ездра", "ездры": "Ездра", "езд": "Ездра",
    "неемия": "Неемія", "неемии": "Неемія", "неем": "Неемія",
    "есфирь": "Естер", "есфири": "Естер", "есф": "Естер",
    "иов": "Йов", "иова": "Йов",
    "псалтирь": "Псалми", "псалтири": "Псалми", "псалт": "Псалми", "псалмы": "Псалми", "псалом": "Псалми", "пс": "Псалми",
    "притчи": "Приповісті", "притч": "Приповісті", "притча": "Приповісті", "прит": "Приповісті",
    "екклесиаст": "Екклезіяст", "екклесиаста": "Екклезіяст", "еккл": "Екклезіяст", "екк": "Екклезіяст", "экклесиаст": "Екклезіяст", "эккл": "Екклезіяст",
    "песнь песней": "Пісня Над Піснями", "песни песней": "Пісня Над Піснями", "песнь": "Пісня Над Піснями", "песн": "Пісня Над Піснями",
    "исаия": "Ісая", "исаии": "Ісая", "ис": "Ісая",
    "иеремия": "Єремія", "иеремии": "Єремія", "иер": "Єремія",
    "плач иеремии": "Плач Єремії", "плач": "Плач Єремії",
    "иезекииль": "Єзекіїль", "иезекииля": "Єзекіїль", "иезек": "Єзекіїль", "иез": "Єзекіїль",
    "даниил": "Даниїл", "даниила": "Даниїл", "дан": "Даниїл",
    "осия": "Осія", "осии": "Осія", "ос": "Осія",
    "иоиль": "Йоїл", "иоиля": "Йоїл", "иоил": "Йоїл",
    "амос": "Амос", "амоса": "Амос", "ам": "Амос",
    "авдий": "Овадія", "авдия": "Овадія", "авд": "Овадія",
    "иона": "Йона", "ионы": "Йона", "ион": "Йона",
    "михей": "Михей", "михея": "Михей", "мих": "Михей",
    "наум": "Наум", "наума": "Наум",
    "аввакум": "Авакум", "аввакума": "Авакум", "аввак": "Авакум", "авв": "Авакум",
    "софония": "Софонія", "софонии": "Софонія", "соф": "Софонія",
    "аггей": "Огій", "аггея": "Огій", "агг": "Огій", "аг": "Огій",
    "захария": "Захарія", "захарии": "Захарія", "зах": "Захарія",
    "малахия": "Малахія", "малахии": "Малахія", "мал": "Малахія",
    "от матфея": "Від Матвія", "матфея": "Від Матвія", "матфей": "Від Матвія", "матф": "Від Матвія", "мф": "Від Матвія", "мат": "Від Матвія", "мт": "Від Матвія",
    "от марка": "Від Марка", "марка": "Від Марка", "марк": "Від Марка", "мк": "Від Марка", "мар": "Від Марка", "мр": "Від Марка",
    "от луки": "Від Луки", "луки": "Від Луки", "лука": "Від Луки", "лук": "Від Луки", "лк": "Від Луки",
    "от иоанна": "Від Івана", "иоанна": "Від Івана", "иоанн": "Від Івана", "иоан": "Від Івана", "ин": "Від Івана",
    "деяния апостолов": "Дії Апостолів", "деяния": "Дії Апостолів", "деян": "Дії Апостолів",
    "к римлянам": "До Римлян", "римлянам": "До Римлян", "римл": "До Римлян", "рим": "До Римлян",
    "1 к коринфянам": "1 до Коринтян", "1 коринфянам": "1 до Коринтян", "1 коринф": "1 до Коринтян", "1 кор": "1 до Коринтян",
    "2 к коринфянам": "2 до Коринтян", "2 коринфянам": "2 до Коринтян", "2 коринф": "2 до Коринтян", "2 кор": "2 до Коринтян",
    "к галатам": "До Галатів", "галатам": "До Галатів", "галат": "До Галатів", "гал": "До Галатів",
    "к ефесянам": "До Ефесян", "ефесянам": "До Ефесян", "ефес": "До Ефесян", "еф": "До Ефесян",
    "к филиппийцам": "До Филип'ян", "филиппийцам": "До Филип'ян", "филип": "До Филип'ян", "флп": "До Филип'ян", "фил": "До Филип'ян",
    "к колоссянам": "До Колосян", "колоссянам": "До Колосян", "колос": "До Колосян", "кол": "До Колосян",
    "1 к фессалоникийцам": "1 до Солунян", "1 фессалоникийцам": "1 до Солунян", "1 фессал": "1 до Солунян", "1 фес": "1 до Солунян", "1 сол": "1 до Солунян",
    "2 к фессалоникийцам": "2 до Солунян", "2 фессалоникийцам": "2 до Солунян", "2 фессал": "2 до Солунян", "2 фес": "2 до Солунян", "2 сол": "2 до Солунян",
    "1 к тимофею": "1 до Тимофія", "1 тимофею": "1 до Тимофія", "1 тимофея": "1 до Тимофія", "1 тим": "1 до Тимофія",
    "2 к тимофею": "2 до Тимофія", "2 тимофею": "2 до Тимофія", "2 тимофея": "2 до Тимофія", "2 тим": "2 до Тимофія",
    "к титу": "До Тита", "титу": "До Тита", "тит": "До Тита",
    "к филимону": "До Филимона", "филимону": "До Филимона", "филимон": "До Филимона", "флм": "До Филимона",
    "к евреям": "До Євреїв", "евреям": "До Євреїв", "евр": "До Євреїв",
    "иакова": "Якова", "иаков": "Якова", "иак": "Якова",
    "1 петра": "1 Петра", "1 петр": "1 Петра", "1 пет": "1 Петра",
    "2 петра": "2 Петра", "2 петр": "2 Петра", "2 пет": "2 Петра",
    "1 иоанна": "1 Івана", "1 иоанн": "1 Івана", "1 иоан": "1 Івана", "1 ин": "1 Івана",
    "2 иоанна": "2 Івана", "2 иоанн": "2 Івана", "2 иоан": "2 Івана", "2 ин": "2 Івана",
    "3 иоанна": "3 Івана", "3 иоанн": "3 Івана", "3 иоан": "3 Івана", "3 ин": "3 Івана",
    "иуды": "Юди", "иуда": "Юди", "иуд": "Юди",
    "откровение": "Об'явлення", "откровения": "Об'явлення", "откр": "Об'явлення"
};

/* ---------- Розпізнавання посилань ---------- */
function normKey(s) {
    return s.toLowerCase().replace(/[’ʼ`´]/g, "'").replace(/\./g, '').replace(/\s+/g, '');
}

function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function keyToPattern(key) {
    const k = key.replace(/^(\d)\s*/, '$1 ').trim(); // «1кор» = «1 кор» = «1Кор»
    let out = '';
    for (let i = 0; i < k.length; i++) {
        const ch = k[i];
        if (/\s/.test(ch)) {
            const prev = k[i - 1] || '';
            out += /\d/.test(prev) ? '\\s*' : '\\.?\\s*';
        } else if (/['’ʼ`´]/.test(ch)) {
            out += "['’ʼ`´]";
        } else {
            out += escapeRegex(ch);
        }
    }
    return out;
}

const RANGE = '\\d{1,3}(?:\\s*[-–—]\\s*\\d{1,3})?';

function buildRecognizer(primaryAliases, fallbackSources) {
    const map = {};
    const addSource = (src, excludeKeys) => {
        for (const key in src) {
            const n = normKey(key);
            if (excludeKeys && excludeKeys.has(n)) continue;
            if (!(n in map)) map[n] = { key, bookUk: src[key] };
        }
    };
    addSource(primaryAliases);
    for (const [src, exclude] of fallbackSources) addSource(src, exclude);

    const lookup = {};
    const patternKeys = [];
    for (const n in map) {
        const entry = BOOK_TRANSLATIONS[map[n].bookUk];
        if (!entry) continue;
        lookup[n] = entry.index;
        patternKeys.push({ key: map[n].key, len: n.length });
    }
    patternKeys.sort((a, b) => b.len - a.len);
    const bookPattern = patternKeys.map(k => keyToPattern(k.key)).join('|');
    const regexSrc =
        `(?<![\\p{L}\\p{N}'’ʼ])(${bookPattern})(?:\\.\\s*|\\s+)(\\d{1,3})` +
        `(?:\\s*([:.])\\s*(${RANGE}(?:,\\s?${RANGE})*))?(?![\\p{L}\\p{N}])`;
    return { lookup, regexSrc };
}

const RU_CONFLICT_IN_UK = new Set(['1цар', '2цар', '1царст', '2царст']);
const UK_FALSE_POS_IN_RU = new Set(['об', '1цар', '2цар']);

const RECOGNIZERS = {
    uk: buildRecognizer(UK_BOOK_ALIASES, [[EN_BOOK_ALIASES], [RU_BOOK_ALIASES, RU_CONFLICT_IN_UK]]),
    en: buildRecognizer(EN_BOOK_ALIASES, [[UK_BOOK_ALIASES], [RU_BOOK_ALIASES, RU_CONFLICT_IN_UK]]),
    ru: buildRecognizer(RU_BOOK_ALIASES, [[UK_BOOK_ALIASES, UK_FALSE_POS_IN_RU], [EN_BOOK_ALIASES]])
};

// Зберігаємо bookLookup для сумісності (усі значення — канонічні ключі bibleText.json)
const bookLookup = {};
for (const n in RECOGNIZERS.uk.lookup) {
    bookLookup[n] = BIBLE_BOOKS[RECOGNIZERS.uk.lookup[n]].uk;
}

function findReferences(text, lang = currentLang) {
    const rec = RECOGNIZERS[lang] || RECOGNIZERS[DEFAULT_LANG];
    const re = new RegExp(rec.regexSrc, 'giu');
    const found = [];
    let m;
    while ((m = re.exec(text)) !== null) {
        const norm = normKey(m[1]);
        const idx = rec.lookup[norm];
        const verses = m[4] ? m[4].replace(/\s+/g, '').replace(/[–—]/g, '-') : '';
        if (idx === undefined) {
            re.lastIndex = m.index + m[1].length;
            continue;
        }
        found.push({ start: m.index, end: m.index + m[0].length, book: getBookName(idx, lang), chapter: m[2], verses });
    }
    return found;
}

const BLOCK_TAGS = new Set(['P', 'DIV', 'LI', 'UL', 'OL', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6',
    'BLOCKQUOTE', 'TABLE', 'TR', 'TD', 'TH', 'BR', 'PRE', 'HR']);

function wrapTextPart(node, from, to, ref) {
    let target = node;
    if (from > 0) target = node.splitText(from);
    if (to - from < target.nodeValue.length) target.splitText(to - from);
    const span = document.createElement('span');
    span.className = 'bible-link';
    span.dataset.book = ref.book;
    span.dataset.chapter = ref.chapter;
    span.dataset.verses = ref.verses;
    target.parentNode.replaceChild(span, target);
    span.appendChild(target);
}

// Шукає посилання в тексті всередині DOM (а не в сирому HTML), тож атрибути не ламаються,
// а посилання, розділене тегами (<b>Мт</b> 5:3), теж знаходиться.
function linkifyReferences(root, lang = currentLang) {
    const segs = [];
    let text = '';
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = walker.nextNode())) {
        if (n.nodeType === 1) {
            if (BLOCK_TAGS.has(n.tagName)) text += '\n';
            continue;
        }
        segs.push({ node: n, start: text.length, len: n.nodeValue.length });
        text += n.nodeValue;
    }
    const refs = findReferences(text, lang);
    for (let i = refs.length - 1; i >= 0; i--) {
        const ref = refs[i];
        for (let j = segs.length - 1; j >= 0; j--) {
            const s = segs[j];
            if (s.start >= ref.end) continue;
            if (s.start + s.len <= ref.start) break;
            wrapTextPart(s.node, Math.max(ref.start, s.start) - s.start,
                Math.min(ref.end, s.start + s.len) - s.start, ref);
        }
    }
    return root;
}

/* ---------- Санітизація вставленого HTML ----------
   Зберігаємо все форматування (жирний, курсив, кольори, шрифти, розміри, відступи,
   списки, таблиці, вирівнювання), але прибираємо виконуваний код і картинки. */
const ALLOWED_TAGS = new Set(['P', 'DIV', 'SPAN', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL', 'INS',
    'SUB', 'SUP', 'SMALL', 'BIG', 'FONT', 'CENTER', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'UL', 'OL', 'LI', 'DL', 'DT', 'DD',
    'BLOCKQUOTE', 'A', 'HR', 'PRE', 'CODE', 'MARK', 'CITE', 'Q',
    'TABLE', 'CAPTION', 'COLGROUP', 'COL', 'THEAD', 'TBODY', 'TFOOT', 'TR', 'TD', 'TH', 'IMG']);
const DROP_TAGS = new Set(['SCRIPT', 'STYLE', 'IFRAME', 'OBJECT', 'EMBED', 'SVG', 'MATH', 'VIDEO', 'AUDIO',
    'CANVAS', 'FORM', 'INPUT', 'BUTTON', 'TEXTAREA', 'SELECT', 'LINK', 'META', 'TITLE', 'HEAD', 'NOSCRIPT',
    'TEMPLATE', 'SOURCE', 'PICTURE']);
const ALLOWED_STYLE_PROPS = new Set([
    'color', 'background', 'background-color',
    'font', 'font-family', 'font-size', 'font-weight', 'font-style', 'font-variant',
    'text-decoration', 'text-decoration-line', 'text-decoration-color', 'text-decoration-style',
    'text-align', 'text-indent', 'text-transform', 'line-height', 'letter-spacing', 'word-spacing',
    'vertical-align', 'white-space',
    'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left',
    'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    'border', 'border-top', 'border-right', 'border-bottom', 'border-left',
    'border-width', 'border-style', 'border-color', 'border-collapse', 'border-spacing',
    'padding-inline-start', 'margin-inline-start', 'table-layout',
    'list-style', 'list-style-type', 'width', 'height']);
const SAFE_STYLE_VALUE = /^[#\p{L}\p{N}\s(),.%"'\-+!\/]+$/u;
const UNSAFE_STYLE_VALUE = /url\s*\(|expression|javascript|@import|behavior|binding/i;

function cleanStyle(style) {
    const out = [];
    for (const decl of style.split(';')) {
        const i = decl.indexOf(':');
        if (i < 0) continue;
        const prop = decl.slice(0, i).trim().toLowerCase();
        const value = decl.slice(i + 1).trim();
        if (ALLOWED_STYLE_PROPS.has(prop) && value && SAFE_STYLE_VALUE.test(value) && !UNSAFE_STYLE_VALUE.test(value)) {
            out.push(`${prop}: ${value}`);
        }
    }
    return out.join('; ');
}

// Дозволені прості атрибути (старий HTML: <font color>, align, ширина таблиць тощо)
const SIMPLE_ATTRS = {
    FONT: { color: /^[#\w(),.\s%-]{1,40}$/, size: /^[+-]?\d$/, face: /^[\p{L}\p{N}\s,'"-]{1,80}$/u },
    P: { align: /^(left|right|center|justify)$/i },
    DIV: { align: /^(left|right|center|justify)$/i },
    H1: { align: /^(left|right|center|justify)$/i }, H2: { align: /^(left|right|center|justify)$/i },
    H3: { align: /^(left|right|center|justify)$/i }, H4: { align: /^(left|right|center|justify)$/i },
    TABLE: { align: /^(left|right|center)$/i, border: /^\d{1,2}$/, cellpadding: /^\d{1,2}$/, cellspacing: /^\d{1,2}$/, width: /^\d{1,4}%?$/ },
    TD: { align: /^(left|right|center|justify)$/i, valign: /^(top|middle|bottom)$/i, colspan: /^\d{1,2}$/, rowspan: /^\d{1,2}$/, width: /^\d{1,4}%?$/ },
    TH: { align: /^(left|right|center|justify)$/i, valign: /^(top|middle|bottom)$/i, colspan: /^\d{1,2}$/, rowspan: /^\d{1,2}$/, width: /^\d{1,4}%?$/ },
    OL: { type: /^[1aAiI]$/, start: /^\d{1,4}$/ },
    COL: { width: /^\d{1,4}$/, span: /^\d{1,2}$/ },
    COLGROUP: { span: /^\d{1,2}$/ },
    IMG: { alt: /^[^<>]{0,300}$/, width: /^\d{1,4}$/, height: /^\d{1,4}$/ }
};

const BLOCKISH = new Set(['P', 'DIV', 'LI', 'UL', 'OL', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'BLOCKQUOTE', 'TABLE',
    'THEAD', 'TBODY', 'TFOOT', 'TR', 'TD', 'TH', 'PRE', 'HR', 'BR', 'DL', 'DT', 'DD', 'CAPTION', 'COLGROUP', 'COL']);
function isBetweenBlocks(node) {
    const prev = node.previousElementSibling, next = node.nextElementSibling;
    const parent = node.parentElement;
    const inContainer = parent && /^(UL|OL|TABLE|THEAD|TBODY|TFOOT|TR|DL|BODY)$/i.test(parent.tagName);
    return inContainer || (prev && BLOCKISH.has(prev.tagName)) || (next && BLOCKISH.has(next.tagName));
}

function sanitizeInto(src, dest) {
    for (const child of Array.from(src.childNodes)) {
        if (child.nodeType === 3) {
            // переноси рядків між блоками (з вихідного HTML) не повинні давати порожні рядки
            if (/^\s*$/.test(child.nodeValue) && child.nodeValue.includes('\n') && isBetweenBlocks(child)) continue;
            dest.appendChild(document.createTextNode(child.nodeValue));
        } else if (child.nodeType === 1) {
            const tag = child.tagName.toUpperCase();
            if (DROP_TAGS.has(tag)) continue;
            if (!ALLOWED_TAGS.has(tag)) { sanitizeInto(child, dest); continue; } // прибираємо тег, лишаємо текст
            if (tag === 'IMG' && !/^https:\/\//i.test((child.getAttribute('src') || '').trim())) continue; // data: та інше не зберігаємо
            const el = document.createElement(tag.toLowerCase());
            if (tag === 'IMG') {
                el.setAttribute('src', child.getAttribute('src').trim());
                el.setAttribute('referrerpolicy', 'no-referrer');
                el.setAttribute('loading', 'lazy');
            }
            const style = child.getAttribute('style');
            if (style) { const cs = cleanStyle(style); if (cs) el.setAttribute('style', cs); }
            const rules = SIMPLE_ATTRS[tag];
            if (rules) {
                for (const name in rules) {
                    const v = child.getAttribute(name);
                    if (v && rules[name].test(v)) el.setAttribute(name, v);
                }
            }
            if (tag === 'A') {
                const href = (child.getAttribute('href') || '').trim();
                if (/^(https?:|mailto:)/i.test(href)) {
                    el.setAttribute('href', href);
                    el.setAttribute('target', '_blank');
                    el.setAttribute('rel', 'noopener noreferrer');
                }
            }
            sanitizeInto(child, el);
            dest.appendChild(el);
        }
    }
}


/* ---------- Списки з Microsoft Word ----------
   Word не створює <ul>/<ol>: кожен пункт — абзац (class="MsoListParagraph") із маркером-текстом
   («·», «o», «1.» та купою нерозривних пробілів). Перетворюємо їх на справжні вкладені списки,
   як це робить Google Docs. */
const WORD_BULLET_RE = /^[\s\u00a0]*([·•○◦▪■□●o§\-–—\uF0B7\uF0A7\uF0D8\uF076\uF0FC\uF0A8])[\s\u00a0]{2,}/;
const WORD_ORDERED_RE = /^[\s\u00a0]*((?:\d{1,3}|[a-zA-Zа-яіїєґА-ЯІЇЄҐ]|[ivxlcdmIVXLCDM]{1,6})[.)])[\s\u00a0]{2,}/;

function cssLengthToPt(value) {
    const m = /^(-?[\d.]+)(pt|px|cm|mm|in|pc)?$/i.exec((value || '').trim());
    if (!m) return 0;
    const unit = (m[2] || '').toLowerCase();
    return unit === 'px' ? parseFloat(m[1]) * 0.75 : parseFloat(m[1]) * (TO_PT[unit] || 0);
}

function stripLeadingChars(root, count) {
    const walker = root.ownerDocument.createTreeWalker(root, 4 /* SHOW_TEXT */);
    const nodes = [];
    let t;
    while ((t = walker.nextNode())) nodes.push(t);
    for (const node of nodes) {
        if (count <= 0) break;
        const len = node.nodeValue.length;
        if (len <= count) { count -= len; node.nodeValue = ''; }
        else { node.nodeValue = node.nodeValue.slice(count); count = 0; }
    }
    root.querySelectorAll('*').forEach((el) => {
        if (!el.textContent && !el.querySelector('img, br, hr')) el.remove();
    });
}

function isWordListPara(el) {
    return el.tagName === 'P' && (/MsoList/i.test(el.className || '') || /mso-list/i.test(el.getAttribute('style') || ''));
}

// Розпізнає маркер, видаляє його з абзацу й повертає опис пункту (або null, якщо це не список)
function parseWordListPara(p) {
    const text = p.textContent;
    let m = WORD_BULLET_RE.exec(text);
    let ordered = false;
    if (!m) { m = WORD_ORDERED_RE.exec(text); ordered = !!m; }
    if (!m) return null;
    const marker = m[1];
    stripLeadingChars(p, m[0].length);
    let level = 1;
    const lv = /level(\d)/i.exec(p.getAttribute('style') || '');
    if (lv) level = Math.min(6, +lv[1]);
    else {
        const pt = cssLengthToPt(p.style.marginLeft);
        if (pt > 0) level = Math.min(6, Math.max(1, Math.round(pt / 36)));
    }
    let type = 'disc';
    let start = null;
    if (!ordered) {
        if (/^[o○◦]$/.test(marker)) type = 'circle';
        else if (/^[▪■□§\uF0A7]$/.test(marker)) type = 'square';
    } else {
        const core = marker.replace(/[.)]$/, '');
        if (/^\d+$/.test(core)) { type = 'decimal'; start = +core; }
        else if (/^(i|ii|iii|iv|v|vi|vii|viii|ix|x|xi|xii)$/.test(core)) type = 'lower-roman';
        else if (/^(I|II|III|IV|V|VI|VII|VIII|IX|X|XI|XII)$/.test(core)) type = 'upper-roman';
        else type = core === core.toUpperCase() ? 'upper-alpha' : 'lower-alpha';
    }
    return { ordered, type, start, level };
}

function convertWordLists(root) {
    const doc = root.ownerDocument;
    function walk(parent) {
        let stack = [];
        for (const node of Array.from(parent.childNodes)) {
            if (node.nodeType === 3 && !node.nodeValue.trim()) continue; // пробіли між пунктами не рвуть список
            const info = node.nodeType === 1 && isWordListPara(node) ? parseWordListPara(node) : null;
            if (!info) {
                stack = [];
                if (node.nodeType === 1) walk(node);
                continue;
            }
            while (stack.length && stack[stack.length - 1].level > info.level) stack.pop();
            let top = stack[stack.length - 1];
            if (top && top.level === info.level && top.ordered !== info.ordered) { stack.pop(); top = stack[stack.length - 1]; }
            if (!top || top.level < info.level) {
                const list = doc.createElement(info.ordered ? 'ol' : 'ul');
                list.style.listStyleType = info.type;
                if (info.ordered && info.start > 1) list.setAttribute('start', info.start);
                if (top && top.lastLi) top.lastLi.appendChild(list);
                else if (top) top.list.appendChild(list);
                else parent.insertBefore(list, node);
                top = { list, level: info.level, ordered: info.ordered, lastLi: null };
                stack.push(top);
            }
            const li = doc.createElement('li');
            for (const prop of ['line-height', 'margin-top', 'margin-bottom', 'text-align']) {
                const v = node.style.getPropertyValue(prop);
                if (v) li.style.setProperty(prop, v);
            }
            while (node.firstChild) li.appendChild(node.firstChild);
            top.list.appendChild(li);
            top.lastLi = li;
            parent.removeChild(node);
        }
    }
    walk(root);
}

// Повертає <div> із безпечною копією переданого HTML.
function sanitizeHtml(html) {
    const body = new DOMParser().parseFromString(String(html), 'text/html').body;
    convertWordLists(body);
    const out = document.createElement('div');
    sanitizeInto(body, out);
    return out;
}

/* ---------- Відображення як у Google Docs ----------
   Docs задає розміри в pt (11pt — звичайний текст) і px. Щоб зберегти пропорції
   (заголовки, відступи, інтервали), але зробити текст зручним для читання,
   значення множаться на коефіцієнт --k-pt / --k-px зі style.css.
   У збереженому тексті лишаються вихідні значення. */
const UNIT_RE = /(-?\d*\.?\d+)(pt|px|cm|mm|in|pc)\b/gi;
const TO_PT = { pt: 1, cm: 28.3465, mm: 2.83465, in: 72, pc: 12 }; // Word користується см та дюймами
const FONT_SIZE_EM = { 1: 0.63, 2: 0.82, 3: 1, 4: 1.13, 5: 1.5, 6: 2, 7: 3 };

function scaleDocUnits(root) {
    root.querySelectorAll('[style]').forEach((el) => {
        const st = el.getAttribute('style');
        const scaled = st.replace(UNIT_RE, (m, n, u) => {
            u = u.toLowerCase();
            if (u === 'px') return `calc(${n}px * var(--k-px))`;
            return `calc(${+(parseFloat(n) * TO_PT[u]).toFixed(2)}pt * var(--k-pt))`;
        });
        if (scaled !== st) el.setAttribute('style', scaled);
    });
    root.querySelectorAll('font[size]').forEach((el) => {
        const em = FONT_SIZE_EM[el.getAttribute('size').replace('+', '')];
        if (em && !/font-size/.test(el.getAttribute('style') || '')) el.style.fontSize = em + 'em';
    });
    // Ширини стовпців таблиці в px → відсотки: пропорції зберігаються, таблиця вміщується в екран
    root.querySelectorAll('table').forEach((table) => {
        const cols = Array.from(table.querySelectorAll('col'));
        const widths = cols.map(c => Number(c.getAttribute('width')) || 0);
        const total = widths.reduce((a, b) => a + b, 0);
        if (!total) return;
        cols.forEach((c, i) => {
            c.removeAttribute('width');
            if (widths[i]) c.style.width = (widths[i] / total * 100).toFixed(2) + '%';
        });
    });
    // Заголовки без власного розміру (вставлені не з Docs) отримують стандартний вигляд
    root.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h) => {
        if (!/font-size/.test(h.getAttribute('style') || '') && !h.querySelector('[style*="font-size"]')) {
            h.classList.add('plain-h');
        }
    });
    return root;
}

function hasVisibleText(container) { return container.textContent.trim().length > 0; }

/* ---------- Вірші та підказка ---------- */
function setBibleData(data, lang = currentLang) {
    const d = data || {};
    bibleCache[lang] = d;
    if (lang === currentLang) bibleData = d;
}

function loadBibleForLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
    if (bibleCache[lang]) {
        if (lang === currentLang) bibleData = bibleCache[lang];
        return Promise.resolve(bibleCache[lang]);
    }
    if (lang === currentLang) bibleData = {};
    if (typeof fetch !== 'function') return Promise.resolve(null);
    if (!biblePromises[lang]) {
        const file = BIBLE_FILES[lang] || BIBLE_FILES[DEFAULT_LANG];
        biblePromises[lang] = fetch(file)
            .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
            .then(data => {
                bibleCache[lang] = data;
                if (lang === currentLang) bibleData = data;
                return data;
            })
            .catch(err => {
                delete biblePromises[lang];
                console.error(`Не вдалося завантажити ${file}:`, err);
                return null;
            });
    }
    return biblePromises[lang];
}

function getVerses(book, chapter, spec, lang = currentLang) {
    const resolvedBook = translateBookName(book, lang);
    const verses = [];
    let more = false;
    if (!spec) {
        for (let i = 1; ; i++) {
            const t = bibleData[`${resolvedBook} ${chapter}:${i}`];
            if (t === undefined) break;
            if (verses.length >= CHAPTER_PREVIEW) { more = true; break; }
            verses.push({ num: i, text: t });
        }
        return { verses, more };
    }
    const nums = [];
    for (const part of spec.split(',')) {
        const m = part.match(/^(\d+)(?:-(\d+))?$/);
        if (!m) continue;
        const a = +m[1];
        const b = m[2] ? +m[2] : a;
        for (let i = a; i <= Math.max(a, b); i++) {
            if (nums.length >= MAX_VERSES) { more = true; break; }
            nums.push(i);
        }
    }
    for (const i of nums) {
        const t = bibleData[`${resolvedBook} ${chapter}:${i}`];
        if (t !== undefined) verses.push({ num: i, text: t });
    }
    return { verses, more };
}

function showTooltip(event, result, link) {
    hideTooltip();
    tooltip = document.createElement('div');
    tooltip.id = 'bible-tooltip';
    tooltip.className = 'bible-tooltip';
    result.verses.forEach((v, i) => {
        if (i) tooltip.appendChild(document.createElement('br'));
        const num = document.createElement('span');
        num.className = 'verse-num';
        num.textContent = v.num;
        tooltip.appendChild(num);
        tooltip.appendChild(document.createTextNode(' ' + v.text));
    });
    if (result.more) {
        tooltip.appendChild(document.createElement('br'));
        tooltip.appendChild(document.createTextNode('…'));
    }
    document.body.appendChild(tooltip);
    tooltipLink = link;
    updateTooltipPosition(event);
    requestAnimationFrame(() => { if (tooltip) tooltip.classList.add('show'); });
}

function hideTooltip() {
    if (tooltip) { tooltip.remove(); tooltip = null; tooltipLink = null; }
}

function updateTooltipPosition(event) {
    if (!tooltip) return;
    const gap = 15;
    const w = tooltip.offsetWidth;
    const h = tooltip.offsetHeight;
    const scrollX = window.scrollX, scrollY = window.scrollY;
    let left = event.pageX + gap;
    let top = event.pageY + gap;
    if (left + w > scrollX + window.innerWidth - 10) left = event.pageX - w - gap;
    if (left < scrollX + 5) left = scrollX + 5;
    if (top + h > scrollY + window.innerHeight - 10) top = event.pageY - h - gap;
    if (top < scrollY + 5) top = scrollY + 5;
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
}

function showForLink(link, event) {
    const { book, chapter, verses } = link.dataset;
    const result = getVerses(book, chapter, verses, currentLang);
    if (result.verses.length) {
        showTooltip(event, result, link);
        return;
    }
    if (!bibleCache[currentLang] && biblePromises[currentLang]) {
        const langAtHover = currentLang;
        biblePromises[langAtHover].then(() => {
            if (currentLang !== langAtHover || !link.isConnected) return;
            const delayed = getVerses(book, chapter, verses, currentLang);
            if (delayed.verses.length) showTooltip(event, delayed, link);
        });
    }
}

// Слухачі додаються ОДИН раз (контейнер #textcontent не перестворюється).
function setupEventListeners(container) {
    container.addEventListener('mouseover', (e) => {
        if (!canHover) return;
        const link = e.target.closest('.bible-link');
        if (link) showForLink(link, e);
    });
    container.addEventListener('mousemove', (e) => { if (canHover && tooltip) updateTooltipPosition(e); });
    container.addEventListener('mouseout', (e) => {
        if (canHover && e.target.closest('.bible-link')) hideTooltip();
    });
    // Сенсорні екрани: тап показує підказку, тап деінде ховає її
    container.addEventListener('click', (e) => {
        if (canHover) return;
        const link = e.target.closest('.bible-link');
        if (!link) return;
        if (tooltipLink === link) { hideTooltip(); return; }
        const r = link.getBoundingClientRect();
        showForLink(link, { pageX: r.left + window.scrollX, pageY: r.bottom + window.scrollY });
    });
    document.addEventListener('click', (e) => {
        if (!canHover && !e.target.closest('.bible-link')) hideTooltip();
    });
}

/* ---------- Збереження ---------- */
function loadPages() {
    let raw = null;
    try { raw = localStorage.getItem(STORAGE_KEY); } catch (e) { return []; }
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) throw new Error('очікувався масив');
        return parsed
            .filter(p => p && typeof p.content === 'string')
            .map(p => ({ title: String(p.title || t('untitled')).slice(0, 100), content: p.content }));
    } catch (e) {
        console.error('Пошкоджені дані, зроблено резервну копію:', e);
        try { localStorage.setItem(STORAGE_KEY + '_corrupt_backup', raw); } catch (_) { /* немає місця */ }
        return [];
    }
}

function savePages() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
        return true;
    } catch (e) {
        console.error('Не вдалося зберегти:', e);
        return false;
    }
}

/* ---------- Вкладки та сторінки ---------- */
function renderTabs() {
    const container = $('side-tabs');
    container.replaceChildren();
    pages.forEach((page, index) => {
        const tab = document.createElement('div');
        tab.className = 'side-tab' + (index === currentPageIndex ? ' active' : '');
        tab.dataset.index = index;
        tab.tabIndex = 0;
        tab.setAttribute('role', 'button');
        const del = document.createElement('span');
        del.className = 'delete-tab';
        del.textContent = '✕';
        del.setAttribute('aria-label', t('deleteTabAria'));
        tab.appendChild(del);
        tab.appendChild(document.createTextNode(page.title));
        container.appendChild(tab);
    });
    const folder = document.querySelector('.folder-container');
    if (folder) folder.classList.toggle('empty-folder', pages.length === 0);
    updateLangSwitcher();
}

function showEmptyState() {
    hideTooltip();
    currentPageIndex = null;
    $('textcontent').innerHTML = t('welcomeHtml') || defaultContentHtml; // власна статична розмітка
    resetTimer();
    renderTabs();
    updateTimerVisibility();
}

function loadPage(index) {
    const page = pages[index];
    if (!page) { showEmptyState(); return; }
    hideTooltip();
    currentPageIndex = index;
    const root = linkifyReferences(scaleDocUnits(sanitizeHtml(page.content)), currentLang);
    $('textcontent').replaceChildren(...root.childNodes);
    renderTabs();
    updateTimerVisibility();
}

function deletePage(index) {
    const page = pages[index];
    if (!page || !confirm(t('deleteConfirm', page.title))) return;
    pages.splice(index, 1);
    if (!savePages()) alert(t('deleteSaveFail'));
    if (pages.length === 0) showEmptyState();
    else if (index === currentPageIndex) loadPage(Math.min(index, pages.length - 1));
    else { if (index < currentPageIndex) currentPageIndex--; renderTabs(); }
}

/* ---------- Діалог додавання ---------- */
function openAddDialog() {
    setFileStatus(t('fileHint'));
    $('addDialog').style.display = 'flex';
    $('pageTitle').value = '';
    $('inputArea').innerHTML = '';
    $('pageTitle').focus();
}

function closeAddDialog() { $('addDialog').style.display = 'none'; }

function saveNewPage() {
    const clean = sanitizeHtml($('inputArea').innerHTML);
    if (!hasVisibleText(clean)) return; // порожній текст не зберігаємо
    const title = $('pageTitle').value.trim().slice(0, 60) || t('defaultLesson', pages.length + 1);
    pages.push({ title, content: clean.innerHTML });
    if (!savePages()) {
        pages.pop();
        alert(t('saveQuotaFail'));
        return;
    }
    closeAddDialog();
    loadPage(pages.length - 1);
}

/* ---------- Завантаження файлу в діалозі (Word .docx, PDF, TXT) ---------- */
const scriptLoads = {};
function loadScriptOnce(src) {
    if (!scriptLoads[src]) {
        scriptLoads[src] = new Promise((resolve, reject) => {
            const el = document.createElement('script');
            el.src = src;
            el.onload = resolve;
            el.onerror = () => { delete scriptLoads[src]; reject(new Error('Не вдалося завантажити ' + src)); };
            document.head.appendChild(el);
        });
    }
    return scriptLoads[src];
}

function setFileStatus(text, kind) {
    const el = $('fileStatus');
    if (!el) return;
    el.textContent = text;
    el.className = 'file-import-hint' + (kind ? ' ' + kind : '');
}

function setupFileImport() {
    const area = $('inputArea');
    if (!area || $('importFileBtn')) return;
    const row = document.createElement('div');
    row.className = 'file-import-row';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'importFileBtn';
    btn.className = 'file-import-btn';
    btn.textContent = t('uploadBtn');
    const status = document.createElement('span');
    status.id = 'fileStatus';
    status.className = 'file-import-hint';
    status.textContent = t('fileHint');
    const input = document.createElement('input');
    input.type = 'file';
    input.id = 'fileInput';
    input.hidden = true;
    input.accept = '.docx,.pdf,.txt,.doc,.gdoc,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/pdf,text/plain';
    row.append(btn, status, input);
    area.parentNode.insertBefore(row, area);

    btn.addEventListener('click', () => input.click());
    input.addEventListener('change', async () => {
        const file = input.files && input.files[0];
        input.value = '';
        if (!file) return;
        btn.disabled = true;
        setFileStatus(t('fileLoading'));
        try {
            await loadScriptOnce('importFile.js');
            const result = await window.BibleImport.fileToHtml(file, (n, total) => setFileStatus(t('pdfProgress', n, total)));
            const clean = sanitizeHtml(result.html);
            if (!hasVisibleText(clean)) throw new Error(t('fileEmptyError'));
            area.replaceChildren(...clean.childNodes);
            area.scrollTop = 0;
            const title = $('pageTitle');
            if (title && !title.value.trim()) title.value = result.title.slice(0, 60);
            setFileStatus(t('fileReady', file.name), 'ok');
        } catch (e) {
            setFileStatus(e && e.message ? e.message : t('fileGenericError'), 'error');
        } finally {
            btn.disabled = false;
        }
    });
}

/* ---------- Таймер (рахує за реальним часом, а не за кількістю тиків) ---------- */
const timer = { running: false, base: 0, startedAt: 0, interval: null };

function timerElapsedMs() {
    return timer.base + (timer.running ? Date.now() - timer.startedAt : 0);
}

/* Смуга прогресу вгорі екрана: заповнюється разом із таймером за запланований час.
   Запускається, зупиняється й скидається разом із таймером. Тривалість змінюється кліком по смузі
   або по цифрах таймера (зберігається в пам'яті пристрою). */
const PLANNED_MINUTES_KEY = 'bible_timer_minutes';
const DEFAULT_PLANNED_MINUTES = 30;

function plannedMinutes() {
    try {
        const v = parseFloat(localStorage.getItem(PLANNED_MINUTES_KEY));
        if (v >= PLANNED_MIN && v <= PLANNED_MAX) return v;
    } catch (e) { /* ignore */ }
    return DEFAULT_PLANNED_MINUTES;
}

function updateProgress(elapsedMs) {
    const bar = $('timer-progress');
    if (!bar) return;
    const totalMs = plannedMinutes() * 60000;
    bar.firstChild.style.width = Math.min(100, elapsedMs / totalMs * 100) + '%';
    bar.classList.toggle('overtime', elapsedMs > totalMs);
    bar.setAttribute('aria-valuemax', Math.round(totalMs / 1000));
    bar.setAttribute('aria-valuenow', Math.min(Math.round(elapsedMs / 1000), Math.round(totalMs / 1000)));
}

const PLANNED_MIN = 0.5;   // найменша тривалість, хв
const PLANNED_MAX = 1440;  // найбільша тривалість, хв (доба)
const PLANNED_PRESETS = [30, 40, 50, 60];

function formatMinutes(m) {
    return (Number.isInteger(m) ? String(m) : String(+m.toFixed(1))) + ' ' + t('minUnit');
}

function refreshLimitLabel() {
    const btn = $('timer-limit-btn');
    if (btn) btn.textContent = t('sessionPrefix') + formatMinutes(plannedMinutes());
}

// Зберігає тривалість смуги (у хвилинах). Повертає false, якщо значення некоректне.
function setPlannedMinutes(n) {
    if (!(n >= PLANNED_MIN && n <= PLANNED_MAX)) return false;
    try { localStorage.setItem(PLANNED_MINUTES_KEY, String(n)); } catch (e) { /* ignore */ }
    refreshLimitLabel();
    updateTimerDisplay();
    return true;
}

function closeLimitEditor() {
    const pop = $('timer-limit-pop');
    if (pop) pop.hidden = true;
}

function openLimitEditor() {
    const pop = $('timer-limit-pop');
    const input = $('timer-limit-input');
    if (!pop || !input) return;
    pop.hidden = false;
    input.classList.remove('invalid');
    input.value = String(+plannedMinutes().toFixed(1));
    input.focus();
    input.select();
}

function saveLimitFromInput() {
    const input = $('timer-limit-input');
    const n = parseFloat(String(input.value).replace(',', '.'));
    if (!setPlannedMinutes(n)) {
        input.classList.add('invalid');
        input.focus();
        return false;
    }
    closeLimitEditor();
    return true;
}

function setupTimerProgress() {
    if ($('timer-progress')) return;
    // смуга
    const bar = document.createElement('div');
    bar.id = 'timer-progress';
    bar.className = 'timer-progress';
    bar.hidden = true;
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-label', t('progressAria'));
    bar.setAttribute('aria-valuemin', '0');
    bar.title = t('progressTitle');
    const fill = document.createElement('div');
    fill.className = 'timer-progress-fill';
    bar.appendChild(fill);
    document.body.appendChild(bar);

    // кнопка з поточною тривалістю поруч із таймером
    const limitBtn = document.createElement('button');
    limitBtn.type = 'button';
    limitBtn.id = 'timer-limit-btn';
    limitBtn.className = 'timer-limit-btn';
    limitBtn.hidden = true;
    limitBtn.title = t('limitBtnTitle');
    document.body.appendChild(limitBtn);

    // панель налаштування
    const pop = document.createElement('div');
    pop.id = 'timer-limit-pop';
    pop.className = 'timer-limit-pop';
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', t('limitPopAria'));
    const label = document.createElement('label');
    label.htmlFor = 'timer-limit-input';
    const row = document.createElement('div');
    row.className = 'timer-limit-row';
    const input = document.createElement('input');
    input.id = 'timer-limit-input';
    // текстове поле з числовою клавіатурою: приймає і «7,5», і «7.5» (type=number у деяких браузерах не приймає кому)
    input.type = 'text';
    input.inputMode = 'decimal';
    input.autocomplete = 'off';
    input.maxLength = 7;
    const save = document.createElement('button');
    save.type = 'button';
    save.id = 'timer-limit-save';
    save.className = 'timer-limit-save';
    save.textContent = t('limitSaveBtn');
    row.append(input, save);
    const presets = document.createElement('div');
    presets.className = 'timer-limit-presets';
    for (const m of PLANNED_PRESETS) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'timer-limit-preset';
        b.dataset.minutes = String(m);
        b.textContent = String(m);
        presets.appendChild(b);
    }
    pop.append(label, row, presets);
    document.body.appendChild(pop);
    refreshLimitLabel();

    const toggle = () => (pop.hidden ? openLimitEditor() : closeLimitEditor());
    limitBtn.addEventListener('click', toggle);
    bar.addEventListener('click', toggle);
    on('timer-display', 'click', toggle);
    save.addEventListener('click', saveLimitFromInput);
    input.addEventListener('input', () => input.classList.remove('invalid'));
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); saveLimitFromInput(); }
        else if (e.key === 'Escape') { e.preventDefault(); closeLimitEditor(); }
    });
    presets.addEventListener('click', (e) => {
        const b = e.target.closest('.timer-limit-preset');
        if (b && setPlannedMinutes(+b.dataset.minutes)) closeLimitEditor();
    });
    // клік поза панеллю закриває її
    document.addEventListener('click', (e) => {
        if (pop.hidden) return;
        if (!e.target.closest('#timer-limit-pop, #timer-limit-btn, #timer-progress, #timer-display')) closeLimitEditor();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !pop.hidden) closeLimitEditor();
    });
}

// Коротке затемнення кнопки під час натискання (повертається до свого кольору)
function flashButton(el) {
    if (!el) return;
    el.classList.add('pressed');
    setTimeout(() => el.classList.remove('pressed'), 220);
}

function updateTimerDisplay() {
    const ms = timerElapsedMs();
    const total = Math.floor(ms / 1000);
    const mm = String(Math.floor(total / 60)).padStart(2, '0');
    const ss = String(total % 60).padStart(2, '0');
    const el = $('timer-display');
    if (el) el.textContent = `${mm}:${ss}`;
    updateProgress(ms);
}

function toggleTimer() {
    const btn = $('timer-toggle');
    if (timer.running) {
        timer.base = timerElapsedMs();
        timer.running = false;
        clearInterval(timer.interval);
        btn.textContent = t('timerStart');
        btn.className = 'timer-btn start';
    } else {
        timer.startedAt = Date.now();
        timer.running = true;
        timer.interval = setInterval(updateTimerDisplay, 250);
        btn.textContent = t('timerStop');
        btn.className = 'timer-btn stop';
    }
    updateTimerDisplay();
}

function resetTimer() {
    timer.running = false;
    timer.base = 0;
    clearInterval(timer.interval);
    const btn = $('timer-toggle');
    if (btn) { btn.textContent = t('timerStart'); btn.className = 'timer-btn start'; }
    updateTimerDisplay();
}

// Таймер видно лише тоді, коли відкрито сторінку з текстом
function updateTimerVisibility() {
    const hide = currentPageIndex === null;
    const box = $('pwa-timer');
    if (box) box.hidden = hide;
    const bar = $('timer-progress');
    if (bar) bar.hidden = hide;
    const limitBtn = $('timer-limit-btn');
    if (limitBtn) limitBtn.hidden = hide;
    if (hide) closeLimitEditor();
}

/* ---------- Закладки й кнопка «+» ховаються під час прокрутки вниз ---------- */
function setupScrollHiding() {
    const HIDE_AFTER = 12; // px: скільки прокрутити, щоб сховати
    const SHOW_BELOW = 4;  // px: показуємо лише коли сторінка майже на самому початку
    let hidden = false;
    let waiting = false;
    const update = () => {
        waiting = false;
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        if (!hidden && y > HIDE_AFTER) { hidden = true; document.body.classList.add('scrolled-down'); }
        else if (hidden && y <= SHOW_BELOW) { hidden = false; document.body.classList.remove('scrolled-down'); }
    };
    window.addEventListener('scroll', () => {
        if (!waiting) { waiting = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
}

/* ---------- Версія, service worker ---------- */
async function displayVersion() {
    const el = $('app-version');
    if (!el) return;
    try {
        let text = '';
        const cached = window.caches ? await caches.match('sw.js') : null;
        if (cached) {
            text = await cached.text();
        } else {
            const response = await fetch('sw.js');
            if (response.ok) text = await response.text();
        }
        const m = text.match(/v\d+\.\d+/);
        if (m) el.textContent = m[0];
    } catch (e) {
        console.warn('Не вдалося зчитати версію з sw.js');
    }
}

function resetAppCache() {
    if (!confirm(t('cacheResetConfirm'))) return;
    const tasks = [];
    if (navigator.serviceWorker) {
        tasks.push(navigator.serviceWorker.getRegistrations()
            .then(regs => Promise.all(regs.map(r => r.unregister()))));
    }
    if (window.caches) {
        tasks.push(caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))));
    }
    Promise.all(tasks).then(() => window.location.reload());
}

/* ---------- Встановлення PWA ---------- */
let deferredInstallPrompt = null;

function isStandaloneMode() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
        window.navigator.standalone === true;
}

function isIOSDevice() {
    const ua = window.navigator.userAgent || '';
    const isAppleMobile = /iPad|iPhone|iPod/.test(ua);
    const isIpadOS = window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1;
    return isAppleMobile || isIpadOS;
}

function updateInstallButton() {
    const btn = $('install-app-btn');
    if (!btn) return;
    if (isStandaloneMode()) {
        btn.hidden = true;
        return;
    }
    const isSafari = /^((?!chrome|android).)*safari/i.test(window.navigator.userAgent || '');
    btn.hidden = !(deferredInstallPrompt || (isIOSDevice() && isSafari));
}

function openIosInstallDialog() {
    const dialog = $('iosInstallDialog');
    if (dialog) dialog.style.display = 'flex';
}

function closeIosInstallDialog() {
    const dialog = $('iosInstallDialog');
    if (dialog) dialog.style.display = 'none';
}

async function handleInstallClick() {
    if (deferredInstallPrompt) {
        const promptEvent = deferredInstallPrompt;
        deferredInstallPrompt = null;
        try {
            await promptEvent.prompt();
            await promptEvent.userChoice;
        } catch (e) { /* ignore */ }
        updateInstallButton();
    } else if (isIOSDevice()) {
        openIosInstallDialog();
    }
}

function setupPwaInstall() {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredInstallPrompt = e;
        updateInstallButton();
    });

    window.addEventListener('appinstalled', () => {
        deferredInstallPrompt = null;
        closeIosInstallDialog();
        updateInstallButton();
    });

    on('install-app-btn', 'click', handleInstallClick);
    on('ios-install-close', 'click', closeIosInstallDialog);
    const iosDialog = $('iosInstallDialog');
    if (iosDialog) {
        iosDialog.addEventListener('click', (e) => {
            if (e.target === iosDialog) closeIosInstallDialog();
        });
    }

    if (window.matchMedia) {
        const mql = window.matchMedia('(display-mode: standalone)');
        const onChange = () => updateInstallButton();
        if (mql.addEventListener) mql.addEventListener('change', onChange);
        else if (mql.addListener) mql.addListener(onChange);
    }

    updateInstallButton();
}

/* ---------- Локалізація інтерфейсу ---------- */
function updateLangSwitcher() {
    const switcher = $('lang-switcher');
    if (!switcher) return;
    const folder = $('folder-container');
    const isEmpty = !folder || folder.classList.contains('empty-folder');
    switcher.setAttribute('aria-label', t('langLabel'));
    switcher.querySelectorAll('.lang-btn').forEach((btn) => {
        const active = btn.dataset.lang === currentLang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        const label = isEmpty ? btn.dataset.full : btn.dataset.short;
        if (label) btn.textContent = label;
    });
}

function applyLanguage(lang, opts) {
    if (!SUPPORTED_LANGS.includes(lang)) lang = DEFAULT_LANG;
    currentLang = lang;
    try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    if (document.documentElement) document.documentElement.lang = lang;

    loadBibleForLang(lang);
    updateLangSwitcher();

    const verLabel = $('app-version-label');
    if (verLabel) verLabel.textContent = t('versionLabel');

    const addBtn = $('add-tab-btn');
    if (addBtn) {
        addBtn.textContent = t('addBtn');
        addBtn.setAttribute('aria-label', t('addBtnAria'));
    }

    const pageTitle = $('pageTitle');
    if (pageTitle) pageTitle.placeholder = t('pageTitlePlaceholder');
    const inputArea = $('inputArea');
    if (inputArea) inputArea.setAttribute('placeholder', t('inputPlaceholder'));
    const saveBtn = $('saveBtn');
    if (saveBtn) saveBtn.textContent = t('saveBtn');
    const cancelBtn = $('cancelBtn');
    if (cancelBtn) cancelBtn.textContent = t('cancelBtn');
    const importBtn = $('importFileBtn');
    if (importBtn) importBtn.textContent = t('uploadBtn');
    const fileStatus = $('fileStatus');
    if (fileStatus && !fileStatus.classList.contains('ok') && !fileStatus.classList.contains('error')) {
        fileStatus.textContent = t('fileHint');
    }

    const bar = $('timer-progress');
    if (bar) {
        bar.setAttribute('aria-label', t('progressAria'));
        bar.title = t('progressTitle');
    }
    const limitBtn = $('timer-limit-btn');
    if (limitBtn) limitBtn.title = t('limitBtnTitle');
    const pop = $('timer-limit-pop');
    if (pop) pop.setAttribute('aria-label', t('limitPopAria'));
    const limitSave = $('timer-limit-save');
    if (limitSave) limitSave.textContent = t('limitSaveBtn');
    refreshLimitLabel();

    const timerToggle = $('timer-toggle');
    if (timerToggle) timerToggle.textContent = timer.running ? t('timerStop') : t('timerStart');

    const installBtn = $('install-app-btn');
    if (installBtn) installBtn.textContent = t('installBtn');
    const iosTitle = $('ios-install-title');
    if (iosTitle) iosTitle.textContent = t('iosInstallTitle');
    const iosSteps = $('ios-install-steps');
    if (iosSteps) iosSteps.textContent = t('iosInstallSteps');
    const iosClose = $('ios-install-close');
    if (iosClose) iosClose.textContent = t('iosInstallClose');

    if (currentPageIndex === null && $('textcontent')) {
        $('textcontent').innerHTML = t('welcomeHtml') || defaultContentHtml;
    } else if (currentPageIndex !== null && (!opts || !opts.skipPageReload)) {
        loadPage(currentPageIndex);
    }
    if ($('side-tabs') && pages.length) {
        renderTabs();
    }
}

/* ---------- Ініціалізація ---------- */
function init() {
    defaultContentHtml = $('textcontent').innerHTML;
    currentLang = loadLang();
    pages = loadPages();

    setupEventListeners($('textcontent'));

    const langSwitcher = $('lang-switcher');
    if (langSwitcher) {
        langSwitcher.addEventListener('click', (e) => {
            const btn = e.target.closest('.lang-btn');
            if (btn && btn.dataset.lang) applyLanguage(btn.dataset.lang);
        });
    }

    on('add-tab-btn', 'click', openAddDialog);
    on('saveBtn', 'click', saveNewPage);
    on('cancelBtn', 'click', closeAddDialog);
    on('timer-toggle', 'click', toggleTimer);
    on('resetTimerBtn', 'click', () => { flashButton($('resetTimerBtn')); resetTimer(); });
    on('app-version', 'click', resetAppCache);

    // Enter у полі вводу зберігає сторінку (Shift+Enter — новий рядок)
    $('inputArea').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); saveNewPage(); }
    });
    $('pageTitle').addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('inputArea').focus(); }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && $('addDialog').style.display === 'flex') closeAddDialog();
        if (e.key === 'Escape' && $('iosInstallDialog') && $('iosInstallDialog').style.display === 'flex') closeIosInstallDialog();
    });

    const tabs = $('side-tabs');
    tabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.side-tab');
        if (!tab) return;
        const index = Number(tab.dataset.index);
        if (e.target.closest('.delete-tab')) deletePage(index);
        else loadPage(index);
    });
    tabs.addEventListener('keydown', (e) => {
        const tab = e.target.closest('.side-tab');
        if (tab && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); loadPage(Number(tab.dataset.index)); }
    });

    document.addEventListener('visibilitychange', updateTimerDisplay);
    setupScrollHiding();
    setupFileImport();
    setupTimerProgress();
    setupPwaInstall();

    resetTimer();
    applyLanguage(currentLang, { skipPageReload: true });
    if (pages.length) loadPage(0); else showEmptyState();

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(err => console.error('SW:', err));
    }
    if (isStandaloneMode() && navigator.storage && navigator.storage.persist) {
        navigator.storage.persist().catch(() => {});
    }
    displayVersion();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
