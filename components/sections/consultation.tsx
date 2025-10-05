"use client"

export default function ConsultationSection() {
  const waText = encodeURIComponent(`Subject: Export Consultation Request

Name: [Please fill in]
Company: [Please fill in]
Commodity of interest: [Please fill in]

Thank you.`);
  // Ganti 0 di depan ke 62 untuk tautan wa.me
  const waNumber = "6285121070502"
  const waLink = `https://wa.me/${waNumber}?text=${waText}`
  const mailLink = `mailto:admin@rimbaloka.com?subject=${encodeURIComponent("Product Export Consultation Request ")}`

  return (
    <section id="consultation" className="mx-auto max-w-6xl px-4 py-16">
      <div className="rounded-2xl border bg-muted/30 p-6 md:p-10">
        <div className="grid items-center gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="text-3xl font-bold text-pretty">Siap Berdiskusi? Mari mulai dengan Konsultasi Singkat.</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Ceritakan kebutuhan Anda: spesifikasi, volume, timeline, dan tujuan pengiriman. Kami akan menyiapkan
              penawaran yang relevan beserta estimasi biaya, timeline, dan opsi pengiriman terbaik.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={mailLink} className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:opacity-90">
                Email 
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border px-4 py-2 hover:bg-accent"
              >
                WhatsApp
              </a>
            </div>

            {/* <p className="mt-3 text-xs text-muted-foreground">Email: admin@rimbaloka.com • WhatsApp: 0851-2107-0502</p> */}
          </div>
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-xl">
              <img
                src={"/images/products/tim-ekspor-menganalisis-dokumen-dan-kontainer.jpg"}
                alt="Tim konsultasi berdiskusi"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
