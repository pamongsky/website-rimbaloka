import { Card, CardContent } from "@/components/ui/card"

export function About({ t }: { t: any }) {
  return (
    <section id="about" className="border-t bg-muted/20 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">{t.about.title}</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card>
            <CardContent className="space-y-4 pt-6 text-muted-foreground">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="space-y-3 pt-6 text-muted-foreground">
              <ul className="list-disc pl-5">
                {t.about.bullets.map((b: string, i: number) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <p className="font-medium text-foreground">{t.about.consultNote}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
