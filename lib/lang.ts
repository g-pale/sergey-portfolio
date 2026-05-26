import type { Lang } from "@/lib/content";

export const LANG_COOKIE = "lang";
export const LANG_STORAGE_KEY = "lang";
export const DEFAULT_LANG: Lang = "en";

export function parseLang(value: string | undefined | null): Lang {
  return value === "ru" ? "ru" : DEFAULT_LANG;
}

export function langCookieValue(lang: Lang): string {
  return `${LANG_COOKIE}=${lang};path=/;max-age=31536000;SameSite=Lax`;
}
