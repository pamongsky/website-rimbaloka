// "use client"

// import { usePathname, useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
// import { locales, type SupportedLocale } from "@/lib/i18n"

// function replaceLocale(pathname: string, nextLocale: SupportedLocale) {
//   const parts = pathname.split("/")
//   // ['', 'id', ...]
//   if (parts.length >= 2) {
//     parts[1] = nextLocale
//     return parts.join("/") || `/${nextLocale}`
//   }
//   return `/${nextLocale}`
// }

// export function LangSwitcher() {
//   const pathname = usePathname() || "/id"
//   const router = useRouter()

//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="secondary" className="rounded-full">
//           Language
//         </Button>
//       </DropdownMenuTrigger>
//       <DropdownMenuContent align="end">
//         {locales.map((loc) => (
//           <DropdownMenuItem key={loc} onClick={() => router.push(replaceLocale(pathname, loc))}>
//             {loc.toUpperCase()}
//           </DropdownMenuItem>
//         ))}
//       </DropdownMenuContent>
//     </DropdownMenu>
//   )
// }
