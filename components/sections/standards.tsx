import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Standards({ t }: { t: any }) {
  return (
    <section className="border-t bg-muted/20 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">{t.standards.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.standards.items.map((it: { title: string; desc: string }, i: number) => (
            <Card key={i}>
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
