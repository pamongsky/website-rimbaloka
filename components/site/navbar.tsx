"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
// import { LangSwitcher } from "./lang-switcher"
import { cn } from "@/lib/utils"

type NavLabels = {
  about: string
  services: string
  products: string
  process: string
  contact: string
  consult: string
}

export function Navbar({ labels }: { labels: NavLabels }) {
  return (
    <header className="sticky top-0 z-50 border-b backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
  href="/"
  className="flex items-center gap-2 font-semibold tracking-tight"
>
  <span>
    <span className="text-primary">PT Rimba Loka</span>{" "}
    <span className={cn("text-foreground/80")}>Resources Solutions</span>
  </span>
</Link>
        {/* ... rest of the code ... */}
        <div className="flex items-center gap-2">
          <a href="#about">
            <Button variant="ghost" className="rounded-full">
              {labels.about}
            </Button>
          </a>
          <a href="#services">
            <Button variant="ghost" className="rounded-full">
              {labels.services}
            </Button>
          </a>
          <a href="#products">
            <Button variant="ghost" className="rounded-full">
              {labels.products}
            </Button>
          </a>
          <a href="#process">
            <Button variant="ghost" className="rounded-full">
              {labels.process}
            </Button>
          </a>
          <a href="#consultation">
            <Button variant="ghost" className="rounded-full">
              {labels.consult}
            </Button>
          </a>
          <a href="#contact">
            <Button variant="outline" className="rounded-full bg-transparent">
              {labels.contact}
            </Button>
          </a>
          {/* <LangSwitcher /> */}
        </div>
      </nav>
    </header>
  )
}
