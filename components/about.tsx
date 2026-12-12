"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Briefcase, ChevronLeft, ChevronRight } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"
import { cn } from "@/lib/utils"
import { useHorizontalWheel } from "@/hooks/useHorizontalWheel"

const experience = [
  {
    title: "Desarrollador Full Stack — Barena (ServeTrack)",
    company: "Proyecto Personal",
    period: "Sep 2026 - Actualidad",
    location: "Cali, Valle del Cauca · Remoto",
    description:
      "Plataforma SaaS freemium para gestión integral de torneos de voleibol playa: atletas, equipos, torneos, fixtures automáticos, resultados en tiempo real, estadísticas avanzadas (ATK/BLK/ACE), rankings y modo espectador público.",
    achievements: [
      "**Backend Python/FastAPI**: fixtures automáticos, brackets eliminatorios y sistema de puntos con 13 migraciones versionadas con Alembic, SQLAlchemy 2, Pydantic v2, JWT y RLS en Supabase PostgreSQL. **2 torneos en producción (20+ usuarios concurrentes c/u); 0 caídas; latencia <200ms p95 en fixtures/rankings en vivo**.",
      "**Frontend Next.js**: interfaz con Next.js 14, React, TypeScript, Tailwind CSS y shadcn/ui, con rankings en vivo y modo espectador público en tiempo real. **Responsive 320px–1440px validado en móviles de jugadores; FCP <1.5s en 4G**.",
      "**Arquitectura modular**: backend por dominios (torneos, rankings, partidos, equipos, atletas, estadísticas) aplicando SOLID, con documentación de arquitectura, base de datos y modelo freemium. **13 migraciones 0-downtime; RLS 100% tablas multi-tenant**.",
    ],
    technologies: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "Pydantic v2", "JWT", "Supabase", "PostgreSQL", "Next.js 14", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    title: "Desarrollador Full Stack — Sistema Gestión Taller de Motos",
    company: "Freelance - CordiaSolve",
    period: "Jun 2026 - Jul 2026",
    location: "Cali, Valle del Cauca · Híbrido",
    description:
      "Aplicación web de escritorio para gestión integral de taller de motocicletas: órdenes de trabajo, inventario, vehículos, proveedores, finanzas, caja, reportes y facturación con impresión térmica directa. Freelance puntual en paralelo a proyecto personal.",
    achievements: [
      "**Backend Python/FastAPI**: API REST con FastAPI, Jinja2 (SSR) y SQLite, con emisión de tickets y facturas vía impresión térmica directa con win32print. **Entregado y en uso; 0 incidencias reportadas**.",
      "**Carga masiva con OCR**: digitalización de catálogos desde imágenes, reduciendo la carga manual de inventario. **Catálogo 2k+ items; 85% menos carga manual**.",
      "**Distribución**: empaquetado con PyInstaller como .exe standalone sin dependencias de Python. **Standalone 45MB; cero dependencias externas**.",
    ],
    technologies: ["Python", "FastAPI", "SQLite", "Jinja2", "PyInstaller", "win32print", "OCR"],
  },
  {
    title: "Desarrollador Full Stack — TuMismo (QuestLife)",
    company: "Proyecto Personal",
    period: "Oct 2025 - Sep 2026",
    location: "Cali, Valle del Cauca · Remoto",
    description:
      "Plataforma SaaS de autogestión personal gamificada: objetivos, hábitos y tareas con XP, niveles, oro, rachas, leaderboard y tienda. Solapa en septiembre con Barena por transición.",
    achievements: [
      "**Backend Python/FastAPI**: sistema de recompensas con reglas de negocio encapsuladas, JWT en Supabase PostgreSQL y cron de recordatorios. **Uso diario personal 6+ meses; 10k+ eventos procesados; 0 data loss**.",
      "**Frontend Next.js**: UI con Next.js, React 19, TypeScript, Tailwind v4, shadcn/ui y SWR, con notificaciones in-app idempotentes e integración vía webhooks de Discord. **Dogfooding real: habit streak 180+ días; UX iterada semanalmente**.",
      "**CI/CD y observabilidad**: pipelines (lint, typecheck, build, Ruff), protección de ramas y monitoreo con Sentry en Vercel. **Deploy <3 min; zero regressions 6 meses; dogfooding como único usuario**.",
    ],
    technologies: ["Python", "FastAPI", "Supabase", "PostgreSQL", "JWT", "Next.js", "React 19", "TypeScript", "Tailwind CSS", "shadcn/ui", "SWR", "Vercel", "Sentry"],
  },
  {
    title: "Aprendiz TI (Full Stack Developer + DevOps)",
    company: "Gane SuperGiros · Temporal",
    period: "Abr 2025 - Oct 2025",
    location: "Cali, Valle del Cauca · Presencial",
    description:
      "Desarrollo de 3 proyectos clave para la plataforma interna Portal PAU de Gane SuperGiros, con resultados de alto valor agregado:",
    achievements: [
      "**Sistema de Paz y Salvo**: Implementé un sistema de validación de paz y salvo para empleados que finalizan su relación laboral. Incluye autenticación JWT y sistema de notificaciones por email. **En producción; procesa salidas mensuales; redujo gestión HR de horas a minutos; 0 incidencias post-lanzamiento**.",
      "**Actualización de Datos de Empleados**: Desarrollé y migré un módulo completo para reescribir y gestionar datos de empleados con sistema de auditoría, administración de accesos, generación de reportes Excel, paginación y autenticación JWT. **En producción; alta concurrencia soportada; migración 15k+ registros legacy sin downtime**.",
      "**Generación de Números Aleatorios**: Creé un sistema que reduce el tiempo de preparación para los sorteos televisivos de Chontico y Lotería del Valle de 45 minutos a solo 5 minutos. **90% reducción tiempo; 100% trazabilidad; panel admin RBAC + logs inmutables; usado en TV en vivo**."
    ],
    technologies: ["Angular", "TypeScript", "FastAPI", "Python", "Oracle DB", "Docker", "JWT"],
  },
  {
    title: "Auxiliar de Investigación en Desarrollo de Software",
    company: "DGI - Universidad Santiago de Cali",
    period: "Feb 2023 - Oct 2024",
    description:
      "Desarrollo de aplicaciones web para optimizar procesos administrativos universitarios. Implementación del módulo de movilidades entrantes y salientes para el sistema SIPAC, automatizando la gestión de intercambios académicos de profesores y estudiantes. Tambien el desarrollo de sistema de optimización de inventario para la biblioteca universitaria, mejorando el seguimiento y control de recursos bibliográficos.",
    technologies: ["Laravel", "Node.js", "MySQL", "Oracle SQL", "MVC"],
  },
  {
    title: "Desarrollador Full Stack - Proyecto de Grado",
    company: "Talento Tech - Universidad Santiago de Cali",
    period: "Nov 2024 - Ene 2025",
    description:
      "Desarrollo de dos versiones de aplicación web para radicación de incapacidades laborales, digitalizando procesos administrativos manuales y tediosos. Implementación de consumo de APIs, JSON y base de datos MySQL",
    technologies: ["Node.js", "Express", "Laravel", "Bootstrap", "MySQL", "APIs REST"],
  },
  {
    title: "Desarrollador - Proyecto de Grado Estudiantil",
    company: "Institución Educativa Técnico Industrial Donald Rodrigo Tafur",
    period: "Feb 2018 - Nov 2019",
    description:
      "Desarrollo de aplicación web para gestión de demandas de comidas rápidas para la empresa Brother's Burger. Proyecto presentado como trabajo de grado para obtener el título de bachiller.",
    technologies: ["PHP", "HTML", "CSS", "MySQL"],
  }
]

function ExperienceCard({ job, index }: { job: typeof experience[0]; index: number }) {
  return (
    <div className="relative flex-shrink-0 w-[380px] sm:w-[420px] snap-center">
      <div className="group bg-card border border-border rounded-[4px] transition-all duration-300 hover:border-pale-silver hover:shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
        <div className="p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-muted rounded-[4px] flex-shrink-0">
              <Briefcase className="h-5 w-5 text-foreground" />
            </div>
            <div className="text-xs font-mono text-muted-foreground bg-muted px-2.5 py-0.5 rounded-full whitespace-nowrap flex-shrink-0">
              {job.period}
            </div>
          </div>
          <h3 className="text-base font-medium text-foreground mb-1 line-clamp-2">{job.title}</h3>
          <p className="text-primary text-sm font-medium mb-3">{job.company}</p>
          <p className="text-muted-foreground leading-relaxed mb-4 text-sm">{job.description}</p>
          {job.achievements && job.achievements.length > 0 && (
            <div className="mb-4 border-t border-border pt-4">
              <p className="text-xs font-medium text-foreground mb-2 uppercase tracking-wider">Logros clave</p>
              <ul className="space-y-2">
                {job.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex gap-2 text-xs text-muted-foreground leading-relaxed">
                    <span className="text-primary flex-shrink-0 mt-0.5">•</span>
                    <span dangerouslySetInnerHTML={{ __html: achievement.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>') }} />
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
            {job.technologies.map((tech) => (
              <TeslaBadge key={tech} size="sm" variant="default">{tech}</TeslaBadge>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function About() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [scrollState, setScrollState] = useState({ left: 0, max: 0, canLeft: false, canRight: true })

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

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const cardWidth = 440 + 16 // card + gap
      scrollRef.current.scrollBy({ left: direction === 'left' ? -cardWidth : cardWidth, behavior: "smooth" })
      setTimeout(updateScroll, 300)
    }
  }

  return (
    <TeslaSection
      id="sobre-mi"
      variant="default"
      label="Sobre Mí"
      title="Experiencia Profesional"
      description="Soy un ingeniero en sistemas apasionado por crear soluciones tecnologicas que impactan positivamente en las organizaciones. Con experiencia en desarrollo full stack y automatización de procesos, he trabajado en proyectos que optimizan tiempos y recursos de manera significativa. Desliza para ver más."
    >
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          onScroll={updateScroll}
        >
          {experience.map((job, index) => (
            <ExperienceCard key={index} job={job} index={index} />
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
            "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none disabled:-translate-x-2",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
          )}
          aria-label="Experiencia anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* Nav button right */}
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!scrollState.canRight}
          className={cn(
            "absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none disabled:translate-x-2",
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
              onClick={() => scrollRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                Math.abs(scrollState.left - (i * 456)) < 230 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
              )}
              aria-label={`Ver experiencia ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </TeslaSection>
  )
}