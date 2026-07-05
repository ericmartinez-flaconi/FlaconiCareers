const dictionaries = {
  en: () => import('@/dictionaries/en.json').then((module) => module.default),
  de: () => import('@/dictionaries/de.json').then((module) => module.default),
};

export const getDictionary = async (locale) => {
  if (!dictionaries[locale]) {
    console.error(`Invalid locale requested: "${locale}"`);
    return dictionaries['en'](); // Fallback to English
  }
  return dictionaries[locale]();
};
