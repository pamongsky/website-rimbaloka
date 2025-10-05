import type { Metadata } from "next"
import { getDict, isSupportedLocale, type SupportedLocale } from "@/lib/i18n"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { Products } from "@/components/sections/products"
import { Contact } from "@/components/sections/contact"
import { About } from "@/components/sections/about"
import { WhyChooseUs } from "@/components/sections/why-choose-us"
import { Standards } from "@/components/sections/standards"
import { Process } from "@/components/sections/process"
import { notFound } from "next/navigation"
import ConsultationSection from "@/components/sections/consultation"

export const dynamic = "force-static"

export async function generateMetadata({
  params,
}: {
  params: { lang: string }
}): Promise<Metadata> {
  const lang = (params.lang || "id") as SupportedLocale
  if (!isSupportedLocale(lang)) {
    return { title: "Rimba Loka" }
  }
  const t = await getDict(lang)
  return {
  title: t.meta.title,
  description: t.meta.description,

    // alternates: {
    //   languages: {
    //     en: "/en",
    //     id: "/id",
    //     ja: "/ja",
    //     ko: "/ko",
    //   },
    // },
  }
}

export default async function Page({
  params,
}: {
  params: { lang: string }
}) {
  const lang = (params.lang || "id") as SupportedLocale
  if (!isSupportedLocale(lang)) notFound()
  const t = await getDict(lang)

  return (
    <main className="min-h-dvh">
      <Hero t={t} />
      <About t={t} />
      <Services t={t} />
      <WhyChooseUs t={t} />
      <Standards t={t} />
      <Products t={t} />
      <Process t={t} />
      <ConsultationSection />
      <Contact t={t} />
    </main>
  )
}
