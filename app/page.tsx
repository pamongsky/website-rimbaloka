import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { getBestLocale, defaultLocale } from "@/lib/locale"

export default async function RootRedirect() {
  const h = await headers(); 
  const accept = h.get("accept-language") || ""
  const best = getBestLocale(accept)
  if (best === defaultLocale) {
    return null
  }
    
  redirect(`/${best}`)
}
