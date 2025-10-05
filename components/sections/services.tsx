import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type ServiceItem = {
  title: string;
  description: string;
};

export function Services({ t }: { t: any }) {
  return (
    <section id="services" className="border-t bg-muted/20 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">{t.services.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((item: ServiceItem, i: number) => (
            <Card key={i} className="border bg-card">
              <CardHeader>
                <CardTitle className="text-base">{item.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{t.services.desc} {item.description}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
