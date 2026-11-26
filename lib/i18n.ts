import { enMessages, type SiteMessages } from "@/messages/en";
import { ruMessages } from "@/messages/ru";

export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";

/** Query parameter that selects the language: `/?lang=en`. No parameter means the default locale. */
export const langParam = "lang";

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function getMessages(locale: Locale): SiteMessages {
  return locale === "ru" ? ruMessages : enMessages;
}

/** Reads the locale from a query string such as `?lang=en`; anything unknown falls back to the default. */
export function localeFromSearch(search: string): Locale {
  const value = new URLSearchParams(search).get(langParam);
  return isLocale(value) ? value : defaultLocale;
}

/** Home URL for a locale: `/` for the default locale, `/?lang=en` otherwise. */
export function localeHref(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/?${langParam}=${locale}`;
}
