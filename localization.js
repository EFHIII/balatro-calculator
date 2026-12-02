const languageSelect = document.getElementById('languageSelect');
const languagePreferenceKey = 'balatro-calculator-language';
const savedLanguage = readPreference(languagePreferenceKey);
let calculatorLanguage = savedLanguage === 'en' || savedLanguage === 'zh-CN'
  ? savedLanguage
  : preferredLanguage();

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Keep the active selection usable when browser storage is unavailable.
  }
}

function preferredLanguage() {
  for (const language of navigator.languages) {
    if (/^en(?:-|$)/i.test(language)) return 'en';
    if (/^zh(?:$|-(?:Hans|CN|SG)(?:-|$))/i.test(language)) return 'zh-CN';
  }
  return 'en';
}

const modifierLabels = Array.from(document.querySelectorAll('.modifierName .descContent'), name => {
  const description = name.closest('.tooltiptext').querySelector('.desc .descContent');
  return { name, description, englishName: name.textContent, englishDescription: description.innerHTML };
});

function translate(text) {
  return calculatorLanguage === 'zh-CN' ? zhCN[text] ?? text : text;
}

function levelLabel(level) {
  return calculatorLanguage === 'zh-CN' ? `${level} 级` : `lvl.${level}`;
}

const breakdownMessages = {
  chips: value => `${chipc}${value >= 0 ? '+' : ''}${value}${endc} ${translate('Chips')}`,
  mult: value => `${multc}${value >= 0 ? '+' : ''}${value}${endc} ${translate('Mult')}`,
  timesMult: value => `${prodc}${value}${endc} ${translate('Mult')}`,
  multRange: (min, max) => {
    const separator = calculatorLanguage === 'zh-CN' ? ' 至 ' : ' - ';
    return `${breakdownMessages.mult(min)}${separator}${breakdownMessages.mult(max)}`;
  },
  gainChips: value => `${calculatorLanguage === 'zh-CN' ? '获得 ' : 'gain '}${breakdownMessages.chips(value)}`,
  gainMoney: (value, chance = 2) => {
    const money = `${moneyc}$${value}${endc}`;
    if(calculatorLanguage === 'zh-CN') {
      return `${chance < 2 ? `有 ${probc}${chance}/2${endc} 的几率` : ''}获得 ${money}`;
    }
    return `${chance < 2 ? `${probc}${chance} in 2${endc} chance to ` : ''}gain ${money}`;
  },
  chanceTimesMult: (chance, value) => {
    const effect = breakdownMessages.timesMult(value);
    return calculatorLanguage === 'zh-CN'
      ? `有 ${probc}${chance}/2${endc} 的几率获得 ${effect}`
      : `${probc}${chance} in 2${endc} chance for ${effect}`;
  },
  card: (rank, suit, wild) => calculatorLanguage === 'zh-CN'
    ? `${wild ? translate('Wild Card') : zhSuit(suit)} ${zhRanks[rank]}`
    : `${rankNames[rank]} of ${wild ? 'Wild' : suitNames[suit]}`,
  observatory: value => `${translate('Observatory')}${calculatorLanguage === 'zh-CN' ? '：' : ': '}${breakdownMessages.timesMult(value)}`,
};

function formatBreakdownDescription(description) {
  if(typeof description === 'string') return translate(description);
  const [type, ...values] = description;
  return breakdownMessages[type](...values);
}

function localizePage() {
  document.documentElement.lang = calculatorLanguage;
  document.title = translate('Balatro Calculator');
  languageSelect.value = calculatorLanguage;
  languageSelect.setAttribute('aria-label', translate('Language'));

  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.dataset.i18n ||= element.textContent;
    element.textContent = translate(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-title]')) {
    element.title = translate(element.dataset.i18nTitle);
  }
  document.getElementById('SearchVal').placeholder = translate('Joker Name');

  for (const { name, description, englishName, englishDescription } of modifierLabels) {
    name.textContent = translate(englishName);
    description.innerHTML = calculatorLanguage === 'zh-CN' ? zhModifiers[englishName]() : englishDescription;
  }
}
