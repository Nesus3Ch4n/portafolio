"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Briefcase, Check, ChevronLeft, ChevronRight, MapPin } from "lucide-react"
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

// Orden: de la experiencia más antigua a la más reciente (por fecha de inicio).
const experience = [
  {
    title: "Desarrollador — Proyecto de Grado",
    company: "I.E. Técnico Industrial Donald Rodrigo Tafur",
    period: "Feb 2018 - Nov 2019",
    location: "",
    summary:
      "App web para gestionar pedidos de comidas rápidas en Brother's Burger; trabajo de grado de bachiller.",
    description:
      "Desarrollo de una aplicación web para la gestión de demandas de comidas rápidas para la empresa Brother's Burger. Proyecto presentado como trabajo de grado para obtener el título de bachiller.",
    achievements: [] as string[],
    technologies: ["PHP", "HTML", "CSS", "MySQL"],
  },
  {
    title: "Auxiliar de Investigación en Desarrollo de Software",
    company: "DGI - Universidad Santiago de Cali",
    period: "Feb 2023 - Oct 2024",
    location: "",
    summary:
      "Apps web para procesos administrativos de la universidad: movilidades académicas (SIPAC) e inventario de biblioteca.",
    description:
      "Desarrollo de aplicaciones web para optimizar procesos administrativos universitarios: módulo de movilidades entrantes y salientes del sistema SIPAC y sistema de optimización de inventario para la biblioteca.",
    achievements: [
      "**SIPAC**: módulo de movilidades entrantes y salientes que automatiza la gestión de intercambios académicos de profesores y estudiantes.",
      "**Biblioteca**: sistema de inventario que mejora el seguimiento y control de recursos bibliográficos.",
    ],
    technologies: ["Laravel", "Node.js", "MySQL", "Oracle SQL", "MVC"],
  },
  {
    title: "Desarrollador Full Stack — Proyecto de Grado",
    company: "Talento Tech · Universidad Santiago de Cali",
    period: "Nov 2024 - Ene 2025",
    location: "",
    summary:
      "Dos versiones de una app web para radicación de incapacidades laborales, eliminando procesos manuales.",
    description:
      "Desarrollo de dos versiones de una aplicación web para la radicación de incapacidades laborales, digitalizando procesos administrativos manuales. Implementación de consumo de APIs, JSON y base de datos MySQL.",
    achievements: [] as string[],
    technologies: ["Node.js", "Express", "Laravel", "Bootstrap", "MySQL", "APIs REST"],
  },
  {
    title: "Aprendiz TI (Full Stack + DevOps)",
    company: "Gane SuperGiros · Temporal",
    period: "Abr 2025 - Oct 2025",
    location: "Cali, Valle del Cauca · Presencial",
    summary:
      "Tres módulos para el portal interno PAU: paz y salvo, gestión de datos de empleados y generador de números para sorteos en vivo.",
    description:
      "Desarrollo de 3 proyectos para la plataforma interna Portal PAU de Gane SuperGiros, con resultados de alto valor agregado.",
    achievements: [
      "**Paz y Salvo**: validación de salida de empleados con JWT y notificaciones por email. **En producción; gestión de HR de horas a minutos; 0 incidencias.**",
      "**Datos de Empleados**: módulo de gestión con auditoría, accesos, reportes Excel y paginación. **Migración de 15k+ registros legacy sin downtime; alta concurrencia.**",
      "**Números Aleatorios**: generador para sorteos de Chontico y Lotería del Valle. **Preparación de 45 a 5 min; panel RBAC y logs inmutables; usado en TV en vivo.**",
    ],
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
  },
  {
    title: "Desarrollador Full Stack — TuMismo (QuestLife)",
    company: "Proyecto Personal",
    period: "Oct 2025 - Sep 2026",
    location: "Cali, Valle del Cauca · Remoto",
    summary:
      "SaaS de autogestión gamificada (hábitos, XP, rachas y tienda) en uso diario por más de 6 meses.",
    description:
      "Plataforma SaaS de autogestión personal gamificada: objetivos, hábitos y tareas con XP, niveles, oro, rachas, leaderboard y tienda.",
    achievements: [
      "**Backend Python/FastAPI**: recompensas con reglas de negocio encapsuladas, JWT en Supabase PostgreSQL y cron de recordatorios. **Uso diario 6+ meses; 10k+ eventos; 0 pérdida de datos.**",
      "**Frontend Next.js**: React 19, TypeScript, Tailwind v4, shadcn/ui y SWR; notificaciones in-app y webhooks de Discord. **Racha de 180+ días; UX iterada semanalmente.**",
      "**CI/CD y observabilidad**: lint, typecheck, build y Ruff; ramas protegidas y Sentry en Vercel. **Deploy <3 min; cero regresiones en 6 meses.**",
    ],
    technologies: ["Python", "FastAPI", "Supabase", "PostgreSQL", "JWT", "Next.js", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "SWR", "Vercel", "Sentry"],
  },
  {
    title: "Desarrollador Full Stack — Taller de Motos",
    company: "Freelance · CordiaSolve",
    period: "Jun 2026 - Jul 2026",
    location: "Cali, Valle del Cauca · Híbrido",
    summary:
      "Sistema de gestión para taller de motos: órdenes, inventario, facturación e impresión térmica; entregado en uso.",
    description:
      "Aplicación web de escritorio para gestión integral de un taller de motocicletas: órdenes de trabajo, inventario, vehículos, proveedores, finanzas, caja, reportes y facturación con impresión térmica directa.",
    achievements: [
      "**Backend Python/FastAPI**: API REST con FastAPI, Jinja2 (SSR) y SQLite; tickets y facturas con impresión térmica (win32print). **Entregado y en uso; 0 incidencias.**",
      "**Carga masiva con OCR**: digitalización de catálogos desde imágenes. **Catálogo 2k+ ítems; 85% menos carga manual.**",
      "**Distribución**: empaquetado con PyInstaller como .exe standalone. **45MB; sin dependencias de Python.**",
    ],
    technologies: ["Python", "FastAPI", "SQLite", "Jinja2", "PyInstaller", "win32print", "OCR"],
  },
  {
    title: "Desarrollador Full Stack — Barena (ServeTrack)",
    company: "Proyecto Personal",
    period: "Sep 2026 - Actualidad",
    location: "Cali, Valle del Cauca · Remoto",
    summary:
      "SaaS de torneos de voleibol playa con fixtures automáticos, resultados en vivo y rankings; 2 torneos en producción.",
    description:
      "Plataforma SaaS freemium para gestión integral de torneos de voleibol playa: atletas, equipos, torneos, fixtures automáticos, resultados en tiempo real, estadísticas (ATK/BLK/ACE), rankings y modo espectador público.",
    achievements: [
      "**Backend Python/FastAPI**: fixtures automáticos, brackets eliminatorios y sistema de puntos; 13 migraciones con Alembic, SQLAlchemy 2, Pydantic v2, JWT y RLS en Supabase PostgreSQL. **2 torneos en producción (20+ usuarios concurrentes); 0 caídas; p95 <200ms en fixtures y rankings en vivo.**",
      "**Frontend Next.js**: Next.js 14, React, TypeScript, Tailwind CSS y shadcn/ui; rankings en vivo y modo espectador. **Responsive 320–1440px; FCP <1.5s en 4G.**",
      "**Arquitectura modular**: backend por dominios (torneos, rankings, partidos, equipos, atletas, estadísticas) con SOLID. **13 migraciones sin downtime; RLS en 100% de las tablas multi-tenant.**",
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "Pydantic v2", "JWT", "Supabase", "PostgreSQL", "Next.js 14", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
]

function RichText({ text }: { text: string }) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="text-foreground font-medium">
            {part}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  )
}

function ExperienceCard({ job, onOpen }: { job: (typeof experience)[number]; onOpen: () => void }) {
  const visibleTech = job.technologies.slice(0, 6)
  const extraTech = job.technologies.length - visibleTech.length

  return (
    <div className="relative flex-shrink-0 w-[380px] sm:w-[420px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <span className="text-xs font-mono text-muted-foreground bg-muted px-2.5 py-0.5 rounded-full whitespace-nowrap">
            {job.period}
          </span>
          <CordiaCardIcon>
            <Briefcase strokeWidth={1.5} />
          </CordiaCardIcon>
        </CordiaCardHeader>
        <CordiaCardTitle className="mb-1 line-clamp-2">{job.title}</CordiaCardTitle>
        <p className="text-primary text-sm font-medium mb-1">{job.company}</p>
        {job.location && (
          <p className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
            <MapPin size={12} strokeWidth={2} className="flex-shrink-0" aria-hidden="true" />
            {job.location}
          </p>
        )}
        <CordiaCardDescription className={cn("mb-3", !job.location && "mt-2")}>
          {job.summary}
        </CordiaCardDescription>
        <button
          type="button"
          onClick={onOpen}
          className="text-primary text-xs font-medium hover:underline underline-offset-2 flex items-center gap-1 mb-4 self-start"
          aria-label={`Ver más sobre ${job.title}`}
        >
          Ver más
          <ChevronRight size={13} strokeWidth={2} aria-hidden="true" />
        </button>
        <CordiaCardFooter>
          <div className="flex flex-wrap gap-1.5">
            {visibleTech.map((tech) => (
              <TeslaBadge key={tech} size="sm" variant="default">
                {tech}
              </TeslaBadge>
            ))}
            {extraTech > 0 && (
              <TeslaBadge size="sm" variant="default">
                +{extraTech}
              </TeslaBadge>
            )}
          </div>
        </CordiaCardFooter>
      </CordiaCard>
    </div>
  )
}

export function About() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrollState, setScrollState] = useState({ left: 0, max: 0, canLeft: false, canRight: true })
  const [selected, setSelected] = useState<(typeof experience)[number] | null>(null)

  useHorizontalWheel(scrollRef)

  const updateScroll = useCallback(() => {
    if (scrollRef.current) {
      const left = scrollRef.current.scrollLeft
      const max = scrollRef.current.scrollWidth - scrollRef.current.clientWidth
      setScrollState({ left, max, canLeft: left > 10, canRight: left < max - 10 })
    }
  }, [])

  // Init + resize: calcula overflow real al montar
  useEffect(() => {
    updateScroll()
    window.addEventListener("resize", updateScroll)
    return () => window.removeEventListener("resize", updateScroll)
  }, [updateScroll])

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const cardWidth = 436 // card + gap
      scrollRef.current.scrollBy({ left: direction === "left" ? -cardWidth : cardWidth, behavior: "smooth" })
      setTimeout(updateScroll, 300)
    }
  }

  return (
    <TeslaSection
      id="sobre-mi"
      variant="default"
      label="Sobre Mí"
      title="Experiencia Profesional"
      description="Ingeniero en Sistemas con experiencia en desarrollo full stack, backend, bases de datos y automatización de procesos. Aquí está mi trayectoria, de la más antigua a la más reciente."
    >
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          onScroll={updateScroll}
        >
          {experience.map((job) => (
            <ExperienceCard key={job.title} job={job} onOpen={() => setSelected(job)} />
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
          onClick={() => scroll("left")}
          disabled={!scrollState.canLeft}
          className={cn(
            "absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          )}
          aria-label="Experiencia anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Nav button right */}
        <button
          type="button"
          onClick={() => scroll("right")}
          disabled={!scrollState.canRight}
          className={cn(
            "absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          )}
          aria-label="Siguiente experiencia"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Scroll indicator dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {experience.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() =>
                scrollRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
              }
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                Math.abs(scrollState.left - i * 452) < 225 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
              )}
              aria-label={`Ver experiencia ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title ?? ""}>
        {selected && (
          <div className="space-y-5">
            <div>
              <p className="text-primary text-sm font-medium">{selected.company}</p>
              <p className="flex flex-wrap items-center gap-x-2 text-xs text-muted-foreground mt-1">
                <span className="font-mono">{selected.period}</span>
                {selected.location && (
                  <span className="inline-flex items-center gap-1">
                    · <MapPin size={12} strokeWidth={2} aria-hidden="true" /> {selected.location}
                  </span>
                )}
              </p>
            </div>
            <CordiaCardDescription>{selected.description}</CordiaCardDescription>
            {selected.achievements.length > 0 && (
              <div>
                <CordiaCardKicker className="mb-2">Logros clave</CordiaCardKicker>
                <ul className="space-y-2">
                  {selected.achievements.map((achievement, idx) => (
                    <li key={idx} className="flex gap-2 text-sm text-muted-foreground leading-relaxed">
                      <Check size={14} strokeWidth={2} className="text-primary flex-shrink-0 mt-1" aria-hidden="true" />
                      <RichText text={achievement} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <CordiaCardKicker className="mb-2">Tecnologías</CordiaCardKicker>
              <div className="flex flex-wrap gap-1.5">
                {selected.technologies.map((tech) => (
                  <TeslaBadge key={tech} size="sm" variant="default">
                    {tech}
                  </TeslaBadge>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </TeslaSection>
  )
}
