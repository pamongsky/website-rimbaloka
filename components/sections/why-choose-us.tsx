import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function WhyChooseUs({ t }: { t: any }) {
  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">{t.why.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.why.items.map((it: { title: string; desc: string }, i: number) => (
            <Card key={i} className="border bg-card">
              <CardHeader>
                <CardTitle className="text-base">{it.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{it.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
