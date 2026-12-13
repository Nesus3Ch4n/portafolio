"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import {
  Code2,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Cloud,
  Server,
  Smartphone,
  Cpu
} from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import {
  CordiaCard,
  CordiaCardIcon,
  CordiaCardTitle,
  CordiaCardFooter,
} from "@/components/ui/cordia-card"
import { cn } from "@/lib/utils"
import { useHorizontalWheel } from "@/hooks/useHorizontalWheel"

const skillCategories = [
  {
    title: "Lenguajes de Programacion",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "PHP", "Rust"],
  },
  {
    title: "Frontend",
    icon: Smartphone,
    skills: ["Laravel", "Next.js", "Vue.js", "Angular", "Tailwind CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js con Express", "Spring Boot", "FastAPI"],
  },
  {
    title: "Bases de Datos",
    icon: Database,
    skills: ["PostgreSQL", "MongoDB", "MySQL"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["Oracle", "AWS", "Docker", "Kubernetes", "Terraform", "GitHub", "GitLab"],
  },
  {
    title: "Arquitectura",
    icon: Cpu,
    skills: ["Microservicios", "REST APIs", "GraphQL", "DDD", "Scream Architecture", "MVC"],
  },
]

function SkillCard({ category }: { category: typeof skillCategories[0] }) {
  return (
    <CordiaCard>
      <CordiaCardIcon className="mb-5">
        <category.icon strokeWidth={1.5} />
      </CordiaCardIcon>
      <CordiaCardTitle className="mb-4 !text-base">{category.title}</CordiaCardTitle>
      <CordiaCardFooter>
        <ul className="space-y-2">
          {category.skills.map((skill) => (
            <li key={skill} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Check size={13} strokeWidth={2} className="text-primary flex-shrink-0" aria-hidden="true" />
              {skill}
            </li>
          ))}
        </ul>
      </CordiaCardFooter>
    </CordiaCard>
  )
}

export function Skills() {
  const scrollRef = useRef<HTMLDivElement>(null)
  useHorizontalWheel(scrollRef)
  const [scrollState, setScrollState] = useState({ left: 0, max: 0, canLeft: false, canRight: true })

  const updateScroll = useCallback(() => {
    if (!scrollRef.current) return
    const left = scrollRef.current.scrollLeft
    const max = scrollRef.current.scrollWidth - scrollRef.current.clientWidth
    setScrollState({ left, max, canLeft: left > 10, canRight: left < max - 10 })
  }, [])

  // Init + resize: calcula overflow real al montar
  useEffect(() => {
    updateScroll()
    window.addEventListener("resize", updateScroll)
    return () => window.removeEventListener("resize", updateScroll)
  }, [updateScroll])

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const cardWidth = 300 + 16 // card + gap
      scrollRef.current.scrollBy({ left: direction === 'left' ? -cardWidth : cardWidth, behavior: "smooth" })
      setTimeout(updateScroll, 350)
    }
  }

  return (
    <TeslaSection
      id="habilidades"
      variant="alt"
      centered
      label="Habilidades Tecnicas"
      title="Stack Tecnologico"
      description="Dominio de tecnologias modernas y herramientas que permiten crear soluciones robustas, escalables, seguras con autenticacion y mantenibles. Desliza para ver más."
    >
      {/* Desktop: grid */}
      <div className="hidden md:grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <SkillCard key={category.title} category={category} />
        ))}
      </div>

      {/* Móvil: carrusel horizontal con < > */}
      <div className="md:hidden relative">
        <div
          ref={scrollRef}
          className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          onScroll={updateScroll}
        >
          {skillCategories.map((category) => (
            <div key={category.title} className="relative flex-shrink-0 w-[280px] sm:w-[320px] snap-center">
              <SkillCard category={category} />
            </div>
          ))}
        </div>

        {/* Gradient fade left */}
        <div
          className={cn(
            "absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
            scrollState.canLeft ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "linear-gradient(90deg, var(--color-background), transparent)" }}
        />

        {/* Gradient fade right */}
        <div
          className={cn(
            "absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
            scrollState.canRight ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "linear-gradient(270deg, var(--color-background), transparent)" }}
        />

        {/* Nav button left */}
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!scrollState.canLeft}
          className={cn(
            "absolute left-1 top-1/2 -translate-y-1/2 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          )}
          aria-label="Habilidad anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Nav button right */}
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!scrollState.canRight}
          className={cn(
            "absolute right-1 top-1/2 -translate-y-1/2 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          )}
          aria-label="Siguiente habilidad"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-1.5 mt-4">
          {skillCategories.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => scrollRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                Math.abs(scrollState.left - (i * 316)) < 160 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
              )}
              aria-label={`Ver stack ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </TeslaSection>
  )
}
