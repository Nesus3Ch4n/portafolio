"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  Home,
  User,
  Code2,
  FolderKanban,
  GraduationCap,
  Newspaper,
  Mail,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Inicio", href: "#inicio", icon: Home },
  { name: "Sobre Mí", href: "#sobre-mi", icon: User },
  { name: "Skills", href: "#habilidades", icon: Code2 },
  { name: "Proyectos", href: "#proyectos", icon: FolderKanban },
  { name: "Estudios", href: "#educacion", icon: GraduationCap },
  { name: "Blog", href: "#blog", icon: Newspaper },
  { name: "Contacto", href: "#contacto", icon: Mail },
]

export function MobileBottomNav() {
  const [activeSection, setActiveSection] = useState("inicio")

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
    <nav
      className="tesla-bottom-nav lg:hidden"
      aria-label="Navegación principal móvil"
    >
      <div className="flex items-stretch">
        {navigation.map((item) => {
          const isActive = activeSection === item.href.replace("#", "")
          return (
            <Link
              key={item.name}
              href={item.href}
              aria-label={item.name}
              aria-current={isActive ? "true" : undefined}
              className="flex-1 min-w-0 flex flex-col items-center gap-0.5 py-2"
            >
              <span
                className={cn(
                  "flex items-center justify-center rounded-full px-4 py-1 transition-all duration-200",
                  isActive ? "bg-primary/15" : "bg-transparent"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5 transition-colors",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                />
              </span>
              <span
                className={cn(
                  "text-[9px] font-medium leading-none truncate max-w-full transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {item.name}
              </span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
