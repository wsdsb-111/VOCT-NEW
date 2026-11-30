import zhCN from "./locales/zh-CN.js";
import enUS from "./locales/en-US.js";
import v951LegacyUi from "./locales/v9-5-1-legacy-ui.js";

export const UI_LANGUAGES = Object.freeze(["zh-CN", "en-US", "ru", "fr", "de", "es", "pl", "ko", "ja"]);
export const UI_CATALOGS = Object.freeze({
  "zh-CN": Object.freeze({ ...zhCN, legacyUiV951: v951LegacyUi["zh-CN"] }),
  "en-US": Object.freeze({ ...enUS, legacyUiV951: v951LegacyUi["en-US"] })
});
// The bundled original game-facing catalogs supply the base UI. These labels
// cover the V9 navigation which has no equivalent in the original catalogs.
const regionalNavigation = {
  fr: ["Langue de l’interface", "Optimisation", "Chronique", "Diagnostic", "Style", "Parchemin nomade", "Héraldique chevaleresque", "Rouleau à l’encre"],
  de: ["Oberflächensprache", "Optimierung", "Chronik", "Diagnose", "Darstellung", "Nomadenpergament", "Ritterwappen", "Tuscherolle"],
  es: ["Idioma de la interfaz", "Optimización", "Crónica", "Diagnóstico", "Estilo", "Pergamino nómada", "Heráldica caballeresca", "Rollo de tinta"],
  pl: ["Język interfejsu", "Optymalizacja", "Kronika", "Diagnostyka", "Styl", "Pergamin nomadów", "Heraldyka rycerska", "Zwój tuszowy"],
  ru: ["Язык интерфейса", "Оптимизация", "Хроника", "Диагностика", "Оформление", "Кочевой пергамент", "Рыцарская геральдика", "Тушевой свиток"],
  ja: ["表示言語", "最適化", "世界年代記", "診断", "表示スタイル", "遊牧の羊皮紙", "騎士の紋章", "水墨の巻物"],
  ko: ["인터페이스 언어", "최적화", "세계 연대기", "진단", "인터페이스 스타일", "유목 양피지", "기사 문장", "수묵 두루마리"]
};
export function normalizeUiLanguage(value) {
  return UI_LANGUAGES.includes(value) ? value : "zh-CN";
}

export function toRendererLanguage(locale) {
  return locale === "zh-CN" ? "zh" : locale === "en-US" ? "en" : locale;
}

export function createUiTranslator(i18n, language) {
  const locale = normalizeUiLanguage(language);
  const base = UI_CATALOGS[locale] || UI_CATALOGS["en-US"];
  const navigation = regionalNavigation[locale];
  let catalog = base;
  if (navigation) {
    const [uiLanguage, optimization, worldline, providerDiagnostics, themeGroup, themeParchment, themeKnight, themeInk] = navigation;
    catalog = { ...base, settings: { ...base.settings, uiLanguage }, legacyUi: {
      ...base.legacyUi, nav: { optimization, worldline, providerDiagnostics, themeGroup, themeParchment, themeKnight, themeInk }
    } };
  }
  i18n.addResourceBundle(locale, "v95", catalog, true, true);
  const translate = i18n.getFixedT(locale, "v95");
  return (key, params = {}) => {
    const localValue = typeof key === "string" ? key.split(".").reduce((value, part) => Object.hasOwn(value || {}, part) ? value[part] : undefined, catalog) : undefined;
    const value = typeof localValue === "string" ? translate(key, params) : null;
    return typeof value === "string" && value && value !== key && !value.includes("{{") ? value : catalog.common.unavailable;
  };
}
