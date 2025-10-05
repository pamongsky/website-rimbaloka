import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Process({ t }: { t: any }) {
  return (
    <section id="process" className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">{t.process.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {t.process.steps.map((s: { num: number; title: string; desc: string }, i: number) => (
            <Card key={i} className="border">
              <CardHeader className="flex-row items-center gap-3">
                <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-primary-foreground text-xs">
                  {s.num}
                </div>
                <CardTitle className="text-base">{s.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{s.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
