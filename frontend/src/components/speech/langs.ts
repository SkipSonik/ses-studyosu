/** Languages a speech project can be set to: auto (by the text's script) and the ones Higgs speaks well. */
export const LANG_CHOICES = ["auto", "ru", "en", "tr", "uk", "de", "fr", "es", "it", "pt", "pl", "zh", "ja", "ko"] as const;

/** The language a new project starts in. Auto takes any text that is not Russian for English, so a Turkish window
 * starts in Turkish: Latin script gives the server nothing to tell Turkish from English by. */
export const defaultContentLang = (uiLang: string): string => (uiLang.startsWith("tr") ? "tr" : "auto");
