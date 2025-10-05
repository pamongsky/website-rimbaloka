import { locales, defaultLocale, type SupportedLocale } from "./i18n"

export function getBestLocale(acceptLanguage: string): SupportedLocale {
  const supported = new Set(locales)
  const candidates = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().toLowerCase())
    .filter(Boolean)

  for (const cand of candidates) {
    // cocokkan full code dulu (en-US), lalu prefix (en)
    if (supported.has(cand as SupportedLocale)) return cand as SupportedLocale
    const prefix = cand.split("-")[0]
    if (supported.has(prefix as SupportedLocale)) return prefix as SupportedLocale
  }
  return defaultLocale
}
