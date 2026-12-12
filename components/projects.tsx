"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import Link from "next/link"
import { ExternalLink, FolderKanban, Github, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"
import {
  CordiaCard,
  CordiaCardHeader,
  CordiaCardKicker,
  CordiaCardIcon,
  CordiaCardTitle,
  CordiaCardDescription,
  CordiaCardFooter,
} from "@/components/ui/cordia-card"
import { cn } from "@/lib/utils"
import { useHorizontalWheel } from "@/hooks/useHorizontalWheel"

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  github?: string
  demo?: string | null
  featured: boolean
  metrics?: string[]
  caseStudy?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "Sistema de Gestión para Taller de Motos",
    description:
      "Freelance (Jun-Jul 2026) bajo mi marca CordiaSolve: gestión integral de taller con órdenes de trabajo, inventario, vehículos, proveedores, finanzas, caja y facturación con impresión térmica directa vía win32print. **Entregado y en uso; 0 incidencias; OCR catálogo 2k+ items (85% menos carga manual); .exe standalone 45MB sin dependencias**.",
    technologies: ["Python", "FastAPI", "SQLite", "Jinja2", "HTML", "CSS", "JavaScript", "PyInstaller", "win32print", "OCR"],
    featured: true,
    metrics: ["Entregado en uso", "0 incidencias", "OCR 2k items", "Standalone .exe"],
  },
  {
    id: 2,
    title: "Sistema de Generación de Números Aleatorios",
    description:
      "Sistema que automatiza la generación de números para sorteos televisivos (Chontico y Lotería del Valle), reduciendo el tiempo de preparación de 45 minutos a solo 5 minutos. Incluye panel administrativo, sistema de seguridad, gestión de permisos de acceso y autenticación JWT. **90% reducción tiempo; 100% trazabilidad; panel admin RBAC; usado en TV en vivo**.",
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
    github: "https://github.com/Nesus3Ch4n/proyecto-gna-frontend",
    featured: true,
    metrics: ["En producción Gane", "90% tiempo reducido", "TV en vivo", "RBAC + logs inmutables"],
  },
  {
    id: 3,
    title: "Sistema de Paz y Salvo - Portal PAU",
    description:
      "Sistema para validación de paz y salvo de empleados que finalizan su relación laboral en Gane SuperGiros. Implementa autenticación JWT y sistema de notificaciones por email. **En producción; procesa salidas mensuales; HR horas→minutos; 0 incidencias**.",
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
    github: "https://github.com/Nesus3Ch4n/paz-y-salvo-Remaked",
    featured: true,
    metrics: ["En producción Gane", "HR horas→minutos", "0 incidencias", "JWT + email"],
  },
  {
    id: 4,
    title: "Actualización de Datos de Empleados",
    description:
      "Módulo para la plataforma Portal PAU de Gane SuperGiros que permite reescribir y gestionar datos de empleados. Incluye sistema de auditoría, administración de accesos, generación de reportes Excel, paginación y autenticación JWT. **En producción; alta concurrencia; migración 15k+ registros legacy 0-downtime**.",
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
    github: "https://github.com/Nesus3Ch4n/actualizacion-datos-frontend",
    featured: true,
    metrics: ["En producción Gane", "15k+ migración 0-downtime", "Alta concurrencia", "Auditoría + Excel"],
  },
  {
    id: 8,
    title: "Barena (ServeTrack) — SaaS de torneos de voleibol playa",
    description:
      "Proyecto personal (Sep 2026 - Actualidad): SaaS freemium con atletas, equipos, torneos, fixtures automáticos, resultados en tiempo real, estadísticas ATK/BLK/ACE, rankings y modo espectador. Backend modular por dominios con 13 migraciones Alembic y RLS en Supabase. **2 torneos producción (20+ usuarios concurrentes); 0 downtime; latencia <200ms p95; responsive móvil validado**.",
    technologies: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "Pydantic v2", "JWT", "Supabase", "PostgreSQL", "Next.js 14", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    demo: "https://barena-bar.vercel.app",
    featured: true,
    metrics: ["2 torneos producción", "20+ usuarios concurrentes", "0 downtime", "RLS multi-tenant"],
    caseStudy: "#caso-destacado",
  },
  {
    id: 9,
    title: "TuMismo (QuestLife) — SaaS de autogestión gamificada",
    description:
      "Proyecto personal (Oct 2025 - Sep 2026): objetivos, hábitos y tareas con XP, niveles, oro, rachas, leaderboard y tienda. Notificaciones in-app idempotentes, webhooks de Discord, CI/CD y observabilidad con Sentry en Vercel. **Dogfooding 6+ meses; habit streak 180+ días; zero regressions; deploy <3 min**.",
    technologies: ["Python", "FastAPI", "Supabase", "PostgreSQL", "JWT", "Next.js", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "SWR", "Vercel", "Sentry"],
    demo: "https://tumismo.vercel.app",
    featured: true,
    metrics: ["Dogfooding 6+ meses", "180+ día streak", "Zero regressions", "CI/CD completo"],
  },
  {
    id: 5,
    title: "Radicación de Incapacidades Laborales",
    description:
      "Aplicación web para digitalizar y agilizar el proceso de radicación de incapacidades laborales, eliminando procesos manuales y en papel. Proyecto de grado para Talento Tech.",
    technologies: ["Node.js", "Express", "HTML", "CSS", "Bootstrap", "MySQL", "APIs REST"],
    github: "https://github.com/JuanPython1/Module_Example_Incapacidades_SIPAC",
    featured: false,
  },
  {
    id: 6,
    title: "SIPAC - Módulo de Movilidades Académicas",
    description:
      "Módulo para el sistema SIPAC de la Universidad Santiago de Cali que automatiza la gestión de movilidades entrantes y salientes de profesores y estudiantes para intercambios académicos.",
    technologies: ["Laravel", "Node.js", "MySQL", "Oracle SQL", "MVC"],
    demo: null,
    featured: false,
  },
  {
    id: 7,
    title: "Sistema de Gestión de Inventario - Biblioteca",
    description:
      "Sistema de optimización de inventario para la biblioteca de la Universidad Santiago de Cali, mejorando el seguimiento y control de recursos bibliográficos.",
    technologies: ["Laravel", "Node.js", "MySQL", "Oracle SQL"],
    featured: false,
  }
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="relative flex-shrink-0 w-[360px] sm:w-[400px] md:w-[440px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <TeslaBadge variant="primary">Destacado</TeslaBadge>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-none hover:bg-muted"
                aria-label={`GitHub - ${project.title}`}
              >
                <Github className="h-5 w-5" />
              </Link>
            )}
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-1.5 rounded-none hover:bg-muted"
                aria-label={`Demo - ${project.title}`}
              >
                <ExternalLink className="h-5 w-5" />
              </Link>
            )}
          </div>
        </CordiaCardHeader>
        <CordiaCardIcon>
          <FolderKanban strokeWidth={1.5} />
        </CordiaCardIcon>
        <CordiaCardTitle className="mb-3 line-clamp-2">{project.title}</CordiaCardTitle>
        {project.metrics && project.metrics.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.metrics.map((metric, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-primary/10 text-primary text-[11px] font-medium border border-primary/20 rounded-full"
              >
                {metric}
              </span>
            ))}
          </div>
        )}
        <CordiaCardDescription className="mb-4 line-clamp-3">{project.description}</CordiaCardDescription>
        {project.caseStudy && (
          <Link
            href={project.caseStudy}
            className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline underline-offset-4 mb-4"
          >
            Leer caso de estudio
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
        <CordiaCardFooter>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <TeslaBadge key={tech} size="sm" variant="default">{tech}</TeslaBadge>
            ))}
          </div>
        </CordiaCardFooter>
      </CordiaCard>
    </div>
  )
}

function OtherProjectCard({ project }: { project: Project }) {
  return (
    <div className="relative flex-shrink-0 w-[320px] sm:w-[360px] md:w-[380px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <CordiaCardKicker>Proyecto</CordiaCardKicker>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-none hover:bg-muted"
                aria-label={`GitHub - ${project.title}`}
              >
                <Github className="h-4 w-4" />
              </Link>
            )}
            {project.demo && (
              <Link
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-none hover:bg-muted"
                aria-label={`Demo - ${project.title}`}
              >
                <ExternalLink className="h-4 w-4" />
              </Link>
            )}
          </div>
        </CordiaCardHeader>
        <CordiaCardIcon>
          <FolderKanban strokeWidth={1.5} />
        </CordiaCardIcon>
        <CordiaCardTitle className="mb-2 line-clamp-1 !text-base">{project.title}</CordiaCardTitle>
        {project.metrics && project.metrics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2">
            {project.metrics.map((metric, i) => (
              <span
                key={i}
                className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] font-medium border border-primary/20 rounded-full"
              >
                {metric}
              </span>
            ))}
          </div>
        )}
        <CordiaCardDescription className="mb-3 line-clamp-2">{project.description}</CordiaCardDescription>
        <CordiaCardFooter>
          <div className="flex flex-wrap gap-1">
            {project.technologies.map((tech) => (
              <TeslaBadge key={tech} size="sm" variant="default">{tech}</TeslaBadge>
            ))}
          </div>
        </CordiaCardFooter>
      </CordiaCard>
    </div>
  )
}

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  const [featuredScroll, setFeaturedScroll] = useState({ left: 0, max: 0, canLeft: false, canRight: true })
  const [otherScroll, setOtherScroll] = useState({ left: 0, max: 0, canLeft: false, canRight: true })
  const featuredRef = useRef<HTMLDivElement>(null)
  const otherRef = useRef<HTMLDivElement>(null)

  useHorizontalWheel(featuredRef)
  useHorizontalWheel(otherRef)

  const updateScroll = useCallback((ref: React.RefObject<HTMLDivElement>, setter: React.Dispatch<React.SetStateAction<{ left: number; max: number; canLeft: boolean; canRight: boolean }>>) => {
    if (ref.current) {
      const left = ref.current.scrollLeft
      const max = ref.current.scrollWidth - ref.current.clientWidth
      setter({ left, max, canLeft: left > 10, canRight: left < max - 10 })
    }
  }, [])

  const scroll = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right', setter: React.Dispatch<React.SetStateAction<{ left: number; max: number; canLeft: boolean; canRight: boolean }>>) => {
    if (ref.current) {
      const cardWidth = 416 + 16 // approx card + gap
      ref.current.scrollBy({ left: direction === 'left' ? -cardWidth : cardWidth, behavior: "smooth" })
      // Update after scroll animation
      setTimeout(() => updateScroll(ref, setter), 300)
    }
  }

  // Init + resize: calcula overflow real al montar
  useEffect(() => {
    updateScroll(featuredRef, setFeaturedScroll)
    updateScroll(otherRef, setOtherScroll)
    const onResize = () => {
      updateScroll(featuredRef, setFeaturedScroll)
      updateScroll(otherRef, setOtherScroll)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <TeslaSection
      id="proyectos"
      variant="default"
      label="Proyectos"
      title="Trabajo Destacado"
      description="Una selección de proyectos que demuestran mi experiencia en desarrollo de software y resolución de problemas complejos. Desliza para ver más."
    >
      {/* Featured Projects Carousel */}
      <div className="mb-12">
        <div className="relative">
          <div
            ref={featuredRef}
            className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
            onScroll={() => updateScroll(featuredRef, setFeaturedScroll)}
          >
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {/* Gradient fade left */}
          <div
            className={cn(
              "absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
              featuredScroll.canLeft ? "opacity-100" : "opacity-0"
            )}
            style={{ background: "linear-gradient(90deg, var(--color-background), transparent)" }}
          />

          {/* Gradient fade right */}
          <div
            className={cn(
              "absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
              featuredScroll.canRight ? "opacity-100" : "opacity-0"
            )}
            style={{ background: "linear-gradient(270deg, var(--color-background), transparent)" }}
          />

          {/* Nav left */}
          <button
            type="button"
            onClick={() => scroll(featuredRef, 'left', setFeaturedScroll)}
            disabled={!featuredScroll.canLeft}
            className={cn(
              "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-4 z-20",
              "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
              "text-muted-foreground hover:text-foreground transition-all duration-200",
              "disabled:opacity-0 disabled:pointer-events-none disabled:-translate-x-2",
              "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
            )}
            aria-label="Proyecto anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Nav right */}
          <button
            type="button"
            onClick={() => scroll(featuredRef, 'right', setFeaturedScroll)}
            disabled={!featuredScroll.canRight}
            className={cn(
              "absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-4 z-20",
              "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
              "text-muted-foreground hover:text-foreground transition-all duration-200",
              "disabled:opacity-0 disabled:pointer-events-none disabled:translate-x-2",
              "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
            )}
            aria-label="Siguiente proyecto"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Dots */}
          <div className="flex justify-center gap-1.5 mt-4">
            {featuredProjects.map((_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => featuredRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
                className={cn(
                  "w-2 h-2 rounded-full transition-all duration-200",
                  Math.abs(featuredScroll.left - (i * 432)) < 220 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
                )}
                aria-label={`Ver proyecto destacado ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Other Projects Carousel */}
      {otherProjects.length > 0 && (
        <>
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-medium text-foreground">Otros Proyectos</h3>
          </div>
          <div className="relative">
            <div
              ref={otherRef}
              className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
              onScroll={() => updateScroll(otherRef, setOtherScroll)}
            >
              {otherProjects.map((project) => (
                <OtherProjectCard key={project.id} project={project} />
              ))}
            </div>

            <div
              className={cn(
                "absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
                otherScroll.canLeft ? "opacity-100" : "opacity-0"
              )}
              style={{ background: "linear-gradient(90deg, var(--color-background), transparent)" }}
            />
            <div
              className={cn(
                "absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
                otherScroll.canRight ? "opacity-100" : "opacity-0"
              )}
              style={{ background: "linear-gradient(270deg, var(--color-background), transparent)" }}
            />

            <button
              type="button"
              onClick={() => scroll(otherRef, 'left', setOtherScroll)}
              disabled={!otherScroll.canLeft}
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-4 z-20",
                "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
                "text-muted-foreground hover:text-foreground transition-all duration-200",
                "disabled:opacity-0 disabled:pointer-events-none disabled:-translate-x-2",
                "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
              )}
              aria-label="Proyecto anterior"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scroll(otherRef, 'right', setOtherScroll)}
              disabled={!otherScroll.canRight}
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-4 z-20",
                "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
                "text-muted-foreground hover:text-foreground transition-all duration-200",
                "disabled:opacity-0 disabled:pointer-events-none disabled:translate-x-2",
                "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
              )}
              aria-label="Siguiente proyecto"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="flex justify-center gap-1.5 mt-4">
              {otherProjects.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => otherRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-200",
                    Math.abs(otherScroll.left - (i * 380)) < 200 ? "bg-primary w-5" : "bg-border hover:bg-pale-silver"
                  )}
                  aria-label={`Ver proyecto ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </>
      )}

      <div className="mt-12 text-center">
        <Link
          href="https://github.com/Nesus3Ch4n"
          target="_blank"
          rel="noopener noreferrer"
          className="tesla-btn-secondary"
        >
          Hechale un vistazo a mi Github
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </TeslaSection>
  )
}