import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/site/navbar"

export function Hero({ t }: { t: any }) {
  return (
    <section className="relative">
      {/* Kirimkan labels ke Navbar */}
      <Navbar
        labels={{
          about: t.nav.about,
          services: t.nav.services,
          products: t.nav.products,
          process: t.nav.process,
          contact: t.nav.contact,
          consult: t.nav.consult,
        }}
      />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 pb-16 pt-10 md:grid-cols-2 md:pt-16">
        <div className="space-y-6">
          <h1 className="text-balance text-4xl font-semibold leading-tight md:text-5xl">{t.hero.title}</h1>
          <p className="text-pretty text-muted-foreground md:text-lg">{t.hero.subtitle}</p>
          <div className="flex gap-3">
            <a href="#products">
              <Button className="rounded-full bg-primary text-primary-foreground">{t.hero.ctaExplore}</Button>
            </a>
            <a href="#contact">
              <Button variant="outline" className="rounded-full bg-transparent">
                {t.hero.ctaContact}
              </Button>
            </a>
          </div>
        </div>
        <div className="relative aspect-square w-full overflow-hidden rounded-xl border bg-card">
          <Image
            alt={t.hero.imageAlt}
            src={`/images/products/pelabuhan-kontainer-ekspor-indonesia.jpg`}
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}
