import Image from "next/image"

export default function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <Image src="/images/products/putih.png" alt="Logo Rimba Loka" 
          height={100}
          width={170}  
          className="mt-[-42px]" />
          <div className="mt-[-38px]">
            <p className="font-semibold">PT Rimba Loka Resources Solutions</p>
            <p className="text-sm text-muted-foreground">Your trusted partner for Indonesian exports</p>
          </div>
        </div>

        <address className="not-italic text-sm leading-relaxed text-muted-foreground">
          <span className="font-medium text-foreground">Alamat Kantor</span>
          <br />
          Jl. Prof. Soedarto No.10, Pedalangan, Kec. Banyumanik, Kota Semarang, Jawa Tengah,
          <br />
          Alton Apartement, KOTA SEMARANG, Jawa Tengah
        </address>

        <div className="text-sm text-muted-foreground">
          <p>
            <span className="font-medium text-foreground">Kontak</span>
          </p>
          <p>
            Email:{" "}
            <a className="underline" href="mailto:admin@rimbaloka.com">
              admin@rimbaloka.com
            </a>
          </p>
          <p>
            WhatsApp:{" "}
            <a className="underline" href="https://wa.me/6285121070502" target="_blank" rel="noopener noreferrer">
              0851-2107-0502
            </a>
          </p>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} PT Rimba Loka Resources Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
