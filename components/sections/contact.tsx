import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Contact({ t }: { t: any }) {
  return (
    <section id="contact" className="border-t bg-muted/20 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <Card>
          <CardHeader>
            <CardTitle>{t.contact.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1 text-muted-foreground">
            <p>{t.contact.lead}</p>
            <p>
              <span className="font-medium">{t.contact.emailLabel}:</span>{" "}
              <a href="mailto:admin@rimbaloka.com" className="text-primary underline underline-offset-4">
                admin@rimbaloka.com
              </a>
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
