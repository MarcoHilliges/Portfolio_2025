import type { Localized } from "~/data/portfolio";

/** Gibt den Text in der aktuellen Sprache zurück. */
export const useL = () => {
  const { locale } = useI18n();
  return (value: Localized) => value[locale.value as keyof Localized] ?? value.de;
};
