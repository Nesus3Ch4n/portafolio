"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import Link from "next/link"
import { Check, ExternalLink, FolderKanban, Github, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"
import { Modal } from "@/components/ui/modal"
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
  period?: string
  description: string
  technologies: string[]
  github?: string
  demo?: string | null
  featured: boolean
  metrics?: string[]
  highlights?: string[]
  caseStudy?: string
}

// Orden: de los proyectos más antiguos a los más recientes (por fecha de inicio).
const projects: Project[] = [
  {
    id: 3,
    title: "Sistema de Paz y Salvo — Portal PAU",
    period: "Abr – Oct 2025",
    description:
      "Validación de paz y salvo para empleados que finalizan su relación laboral en Gane SuperGiros, con autenticación JWT y notificaciones por email.",
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
    github: "https://github.com/Nesus3Ch4n/paz-y-salvo-Remaked",
    featured: true,
    metrics: ["En producción Gane", "HR horas→minutos", "0 incidencias", "JWT + email"],
    highlights: [
      "En producción en Gane SuperGiros; procesa salidas mensuales.",
      "Gestión de RRHH de horas a minutos; 0 incidencias.",
      "Autenticación JWT y notificaciones por email.",
    ],
  },
  {
    id: 4,
    title: "Actualización de Datos de Empleados",
    period: "Abr – Oct 2025",
    description:
      "Módulo del Portal PAU para reescribir y gestionar datos de empleados, con auditoría, control de accesos, reportes Excel y paginación.",
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
    github: "https://github.com/Nesus3Ch4n/actualizacion-datos-frontend",
    featured: true,
    metrics: ["En producción Gane", "15k+ migración 0-downtime", "Alta concurrencia", "Auditoría + Excel"],
    highlights: [
      "En producción con alta concurrencia.",
      "Migración de 15k+ registros legacy sin downtime.",
      "Auditoría, control de accesos y reportes Excel.",
    ],
  },
  {
    id: 2,
    title: "Sistema de Generación de Números Aleatorios",
    period: "Abr – Oct 2025",
    description:
      "Automatiza la generación de números para sorteos televisivos (Chontico y Lotería del Valle) con panel administrativo, permisos por rol y autenticación JWT.",
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
    github: "https://github.com/Nesus3Ch4n/proyecto-gna-frontend",
    featured: true,
    metrics: ["En producción Gane", "90% tiempo reducido", "TV en vivo", "RBAC + logs inmutables"],
    highlights: [
      "En producción en Gane SuperGiros; usado en TV en vivo.",
      "Preparación de sorteos de 45 a 5 minutos (90% menos).",
      "Panel con RBAC y logs inmutables; 100% trazabilidad.",
    ],
  },
  {
    id: 9,
    title: "TuMismo (QuestLife) — SaaS de autogestión gamificada",
    period: "Oct 2025 – Sep 2026",
    description:
      "SaaS de autogestión gamificada: objetivos, hábitos y tareas con XP, niveles, oro, rachas, leaderboard y tienda.",
    technologies: ["Python", "FastAPI", "Supabase", "PostgreSQL", "JWT", "Next.js", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "SWR", "Vercel", "Sentry"],
    demo: "https://tumismo.vercel.app",
    featured: true,
    metrics: ["Dogfooding 6+ meses", "180+ día streak", "Zero regressions", "CI/CD completo"],
    highlights: [
      "Dogfooding real por 6+ meses; racha de 180+ días.",
      "CI/CD completo (lint, typecheck, build, Ruff) y Sentry en Vercel.",
      "Deploy <3 min; cero regresiones en 6 meses.",
    ],
  },
  {
    id: 1,
    title: "Sistema de Gestión para Taller de Motos",
    period: "Jun – Jul 2026",
    description:
      "Freelance bajo mi marca CordiaSolve: gestión integral de taller con órdenes de trabajo, inventario, vehículos, proveedores, finanzas y facturación con impresión térmica.",
    technologies: ["Python", "FastAPI", "SQLite", "Jinja2", "HTML", "CSS", "JavaScript", "PyInstaller", "win32print", "OCR"],
    featured: true,
    metrics: ["Entregado en uso", "0 incidencias", "OCR 2k items", "Standalone .exe"],
    highlights: [
      "Entregado y en uso; 0 incidencias reportadas.",
      "Carga de catálogo con OCR: 2k+ ítems, 85% menos carga manual.",
      "Distribuido como .exe standalone de 45MB sin dependencias.",
    ],
  },
  {
    id: 8,
    title: "Barena (ServeTrack) — SaaS de torneos de voleibol playa",
    period: "Sep 2026 – Actualidad",
    description:
      "SaaS freemium con atletas, equipos, torneos, fixtures automáticos, resultados en vivo, estadísticas ATK/BLK/ACE, rankings y modo espectador.",
    technologies: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "Pydantic v2", "JWT", "Supabase", "PostgreSQL", "Next.js 14", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    demo: "https://barena-bar.vercel.app",
    featured: true,
    metrics: ["torneos en producción", "20+ usuarios concurrentes", "0 downtime", "RLS multi-tenant"],
    highlights: [
      "2 torneos en producción (20+ usuarios concurrentes); 0 caídas.",
      "Latencia p95 <200ms en fixtures y rankings en vivo.",
      "13 migraciones sin downtime y RLS en todas las tablas multi-tenant.",
    ],
    caseStudy: "#caso-destacado",
  },
  {
    id: 6,
    title: "SIPAC — Módulo de Movilidades Académicas",
    period: "Feb 2023 – Oct 2024",
    description:
      "Módulo del sistema SIPAC de la Universidad Santiago de Cali que automatiza la gestión de movilidades entrantes y salientes de profesores y estudiantes.",
    technologies: ["Laravel", "Node.js", "MySQL", "Oracle SQL", "MVC"],
    demo: null,
    featured: false,
    highlights: [
      "Módulo de movilidades entrantes y salientes para intercambios académicos.",
      "Automatiza procesos administrativos de la universidad.",
    ],
  },
  {
    id: 7,
    title: "Sistema de Gestión de Inventario — Biblioteca",
    period: "Feb 2023 – Oct 2024",
    description:
      "Sistema de optimización de inventario para la biblioteca de la Universidad Santiago de Cali, mejorando el seguimiento y control de recursos bibliográficos.",
    technologies: ["Laravel", "Node.js", "MySQL", "Oracle SQL"],
    featured: false,
    highlights: [
      "Seguimiento y control de recursos bibliográficos.",
      "Optimización del proceso de inventario de la biblioteca universitaria.",
    ],
  },
  {
    id: 5,
    title: "Radicación de Incapacidades Laborales",
    period: "Nov 2024 – Ene 2025",
    description:
      "App web para digitalizar la radicación de incapacidades laborales, eliminando procesos manuales y en papel. Proyecto de grado para Talento Tech.",
    technologies: ["Node.js", "Express", "HTML", "CSS", "Bootstrap", "MySQL", "APIs REST"],
    github: "https://github.com/JuanPython1/Module_Example_Incapacidades_SIPAC",
    featured: false,
    highlights: [
      "Dos versiones de la app con consumo de APIs REST, JSON y MySQL.",
      "Digitaliza un proceso administrativo manual y tedioso.",
    ],
  }
]

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <div className="relative flex-shrink-0 w-[360px] sm:w-[400px] md:w-[440px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <div className="flex flex-col gap-1.5">
            <TeslaBadge variant="primary">Destacado</TeslaBadge>
            {project.period && (
              <span className="text-[11px] font-mono text-muted-foreground">{project.period}</span>
            )}
          </div>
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
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-4">
          {project.caseStudy && (
            <Link
              href={project.caseStudy}
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline underline-offset-4"
            >
              Leer caso de estudio
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex items-center gap-1 text-primary text-sm font-medium hover:underline underline-offset-4"
            aria-label={`Ver más sobre ${project.title}`}
          >
            Ver más
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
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

function OtherProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <div className="relative flex-shrink-0 w-[320px] sm:w-[360px] md:w-[380px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <div className="flex flex-col gap-1">
            <CordiaCardKicker>Proyecto</CordiaCardKicker>
            {project.period && (
              <span className="text-[10px] font-mono text-muted-foreground">{project.period}</span>
            )}
          </div>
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
        <button
          type="button"
          onClick={() => onOpen(project)}
          className="inline-flex items-center gap-1 text-primary text-xs font-medium hover:underline underline-offset-2 mb-3 self-start"
          aria-label={`Ver más sobre ${project.title}`}
        >
          Ver más
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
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

function ProjectModalContent({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {project.period && <span className="font-mono">{project.period}</span>}
        {project.featured && <span className="text-primary font-medium">Proyecto destacado</span>}
      </div>
      <CordiaCardDescription>{project.description}</CordiaCardDescription>
      {project.highlights && project.highlights.length > 0 && (
        <div>
          <CordiaCardKicker className="mb-2">Puntos clave</CordiaCardKicker>
          <ul className="space-y-2">
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                <Check size={14} strokeWidth={2} className="text-primary flex-shrink-0 mt-1" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}
      {project.metrics && project.metrics.length > 0 && (
        <div>
          <CordiaCardKicker className="mb-2">Métricas</CordiaCardKicker>
          <div className="flex flex-wrap gap-1.5">
            {project.metrics.map((metric, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-primary/10 text-primary text-[11px] font-medium border border-primary/20 rounded-full"
              >
                {metric}
              </span>
            ))}
          </div>
        </div>
      )}
      <div>
        <CordiaCardKicker className="mb-2">Tecnologías</CordiaCardKicker>
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <TeslaBadge key={tech} size="sm" variant="default">{tech}</TeslaBadge>
          ))}
        </div>
      </div>
      {(project.github || project.demo || project.caseStudy) && (
        <div className="flex flex-wrap gap-4 pt-1">
          {project.github && (
            <Link
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline underline-offset-4"
            >
              <Github className="h-4 w-4" aria-hidden="true" /> Ver código
            </Link>
          )}
          {project.demo && (
            <Link
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline underline-offset-4"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Ver demo
            </Link>
          )}
          {project.caseStudy && (
            <Link
              href={project.caseStudy}
              className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline underline-offset-4"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" /> Leer caso de estudio
            </Link>
          )}
        </div>
      )}
    </div>
  )
}

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  const [featuredScroll, setFeaturedScroll] = useState({ left: 0, max: 0, canLeft: false, canRight: true })
  const [otherScroll, setOtherScroll] = useState({ left: 0, max: 0, canLeft: false, canRight: true })
  const [selected, setSelected] = useState<Project | null>(null)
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
              <ProjectCard key={project.id} project={project} onOpen={setSelected} />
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
              "absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-4 z-20",
              "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
              "text-muted-foreground hover:text-foreground transition-all duration-200",
              "disabled:opacity-0 disabled:pointer-events-none",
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
              "absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-4 z-20",
              "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
              "text-muted-foreground hover:text-foreground transition-all duration-200",
              "disabled:opacity-0 disabled:pointer-events-none",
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
                <OtherProjectCard key={project.id} project={project} onOpen={setSelected} />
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
                "absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-4 z-20",
                "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
                "text-muted-foreground hover:text-foreground transition-all duration-200",
                "disabled:opacity-0 disabled:pointer-events-none",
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
                "absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-4 z-20",
                "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
                "text-muted-foreground hover:text-foreground transition-all duration-200",
                "disabled:opacity-0 disabled:pointer-events-none",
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
          Échale un vistazo a mi GitHub
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? ""}>
        {selected && <ProjectModalContent project={selected} />}
      </Modal>
    </TeslaSection>
  )
}