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

interface Skill {
  name: string
  slug?: string
}

const skillCategories: { title: string; icon: typeof Code2; skills: Skill[] }[] = [
  {
    title: "Lenguajes de Programación",
    icon: Code2,
    skills: [
      { name: "JavaScript", slug: "javascript" },
      { name: "TypeScript", slug: "typescript" },
      { name: "Python", slug: "python" },
      { name: "PHP", slug: "php" },
      { name: "Rust", slug: "rust" },
    ],
  },
  {
    title: "Frontend",
    icon: Smartphone,
    skills: [
      { name: "Next.js", slug: "nextdotjs" },
      { name: "Vue.js", slug: "vuedotjs" },
      { name: "Angular", slug: "angular" },
      { name: "Tailwind CSS", slug: "tailwindcss" },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js con Express", slug: "express" },
      { name: "Spring Boot", slug: "springboot" },
      { name: "FastAPI", slug: "fastapi" },
      { name: "Laravel", slug: "laravel" },
    ],
  },
  {
    title: "Bases de Datos",
    icon: Database,
    skills: [
      { name: "PostgreSQL", slug: "postgresql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "MySQL", slug: "mysql" },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      { name: "Oracle", slug: "oracle" },
      { name: "AWS", slug: "amazonwebservices" },
      { name: "Docker", slug: "docker" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "Terraform", slug: "terraform" },
      { name: "GitHub", slug: "github" },
      { name: "GitLab", slug: "gitlab" },
    ],
  },
  {
    title: "Arquitectura",
    icon: Cpu,
    skills: [
      { name: "Microservicios" },
      { name: "REST APIs" },
      { name: "GraphQL", slug: "graphql" },
      { name: "DDD" },
      { name: "SCREAM Architecture" },
      { name: "MVC" },
    ],
  },
]

/* Icono de marca desde Simple Icons CDN en gris neutro (se ve igual en
   claro y oscuro). Si el slug no existe o falla la red, cae al check. */
function SkillIcon({ slug }: { slug?: string }) {
  const [failed, setFailed] = useState(false)

  if (!slug || failed) {
    return <Check size={13} strokeWidth={2} className="text-primary flex-shrink-0" aria-hidden="true" />
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${slug}/7a7a7a`}
      alt=""
      width={14}
      height={14}
      loading="lazy"
      className="h-3.5 w-3.5 flex-shrink-0"
      onError={() => setFailed(true)}
      aria-hidden="true"
    />
  )
}

function SkillCard({ category }: { category: (typeof skillCategories)[number] }) {
  return (
    <CordiaCard>
      <CordiaCardIcon className="mb-5">
        <category.icon strokeWidth={1.5} />
      </CordiaCardIcon>
      <CordiaCardTitle className="mb-4 !text-base">{category.title}</CordiaCardTitle>
      <CordiaCardFooter>
        <ul className="space-y-2">
          {category.skills.map((skill) => (
            <li key={skill.name} className="flex items-center gap-2 text-sm text-muted-foreground">
              <SkillIcon slug={skill.slug} />
              {skill.name}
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
      label="Habilidades Técnicas"
      title="Stack Tecnológico"
      description="Tecnologías y herramientas que uso para construir soluciones robustas, seguras y mantenibles. Desliza para ver más."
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
