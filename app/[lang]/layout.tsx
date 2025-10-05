import type { ReactNode } from "react"
import { isSupportedLocale, type SupportedLocale } from "@/lib/i18n"
import SiteFooter from "@/components/site/footer"

export default function LangLayout({
  children,
  params,
}: {
  children: ReactNode
  params: { lang: string }
}) {
  const lang = (params.lang || "id") as SupportedLocale
  if (!isSupportedLocale(lang)) {
    return children
  }
  return (
    <>
      {children}
      <SiteFooter />
    </>
  )
}
