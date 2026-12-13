"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { DarkModeToggle } from "@/components/dark-mode-toggle"

const navigation = [
  { name: "Inicio", href: "#inicio" },
  { name: "Sobre Mí", href: "#sobre-mi" },
  { name: "Habilidades", href: "#habilidades" },
  { name: "Proyectos", href: "#proyectos" },
  { name: "Educación", href: "#educacion" },
  { name: "Blog", href: "#blog" },
  { name: "Contacto", href: "#contacto" },
]

export function TeslaHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("inicio")
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => {
              const aRect = a.target.getBoundingClientRect()
              const bRect = b.target.getBoundingClientRect()
              const aCenter = Math.abs(aRect.top + aRect.height / 2 - window.innerHeight / 2)
              const bCenter = Math.abs(bRect.top + bRect.height / 2 - window.innerHeight / 2)
              return aCenter - bCenter
            })
          if (visible.length > 0) {
            setActiveSection(visible[0].target.id)
          }
        },
        { threshold: [0.1, 0.3, 0.5], rootMargin: "-50px 0px -50px 0px" }
      )
      navigation.forEach((item) => {
        const el = document.getElementById(item.href.replace("#", ""))
        if (el) observer.observe(el)
      })
      return () => observer.disconnect()
    }, 100)
    return () => clearTimeout(timeoutId)
  }, [])

  return (
    <header
      className={cn(
        "tesla-nav",
        scrolled && "shadow-[0_1px_3px_rgba(0,0,0,0.05)]"
      )}
    >
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="#inicio" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-[6px] bg-primary flex items-center justify-center shadow-[0_2px_8px_rgba(62,106,225,0.35)]">
              <span className="text-primary-foreground font-bold text-base tracking-tight">JC</span>
            </div>
            <span className="text-foreground font-semibold text-base hidden sm:block">
              Jesus Cordoba
            </span>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="tesla-btn-ghost !px-2"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => {
            const isActive = activeSection === item.href.replace("#", "")
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-150",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.name}
              </Link>
            )
          })}
        </div>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end lg:items-center lg:gap-6">
          <DarkModeToggle />
          <div className="w-px h-6 bg-border" aria-hidden="true" />
          <Link href="#contacto" className="tesla-btn-primary !min-h-[40px]">
            Contactar
          </Link>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
          <div className="space-y-1 px-6 py-4 max-h-[calc(100dvh-72px)] overflow-y-auto">
            {navigation.map((item) => {
              const isActive = activeSection === item.href.replace("#", "")
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "block py-2 text-sm font-medium transition-colors",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.name}
                </Link>
              )
            })}
            <div className="flex items-center justify-between py-2 border-t border-border">
              <span className="text-sm text-muted-foreground">Tema</span>
              <DarkModeToggle />
            </div>
            <Link
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="tesla-btn-primary w-full mt-4"
            >
              Contactar
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}