import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type ProductItem = {
  name: string;
  imgQuery: string;
  description: string;
  image: string;
};

export function Products({ t }: { t: any }) {
  return (
    <section id="products" className="py-12">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-2xl font-semibold">{t.products.title}</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {t.products.items.map((p: ProductItem, i: number) => (
            <Card key={i} className="overflow-hidden">
              <div className="aspect-[4/3] w-full bg-muted">
                <img
                  alt={p.name}
                  src={p.image}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-base">{p.name}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">  {p.description}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
