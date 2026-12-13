"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { GraduationCap, Award, Calendar, ChevronLeft, ChevronRight, X } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"
import {
  CordiaCard,
  CordiaCardHeader,
  CordiaCardIcon,
  CordiaCardTitle,
  CordiaCardDescription,
  CordiaCardFooter,
} from "@/components/ui/cordia-card"
import { cn } from "@/lib/utils"
import { useHorizontalWheel } from "@/hooks/useHorizontalWheel"

const education = [
  {
    degree: "Maestría en Gerencia de Proyectos",
    institution: "Corporación Universitaria Iberoamericana",
    period: "Ago 2026 - Presente",
    description: "Programa de posgrado en curso orientado a la dirección estratégica de proyectos, abarcando metodologías de gestión, planificación de alcances, cronogramas, costos, riesgos y liderazgo de equipos multidisciplinarios, con aplicación directa al desarrollo de software y la transformación digital."
  },
  {
    degree: "Ingeniería en Sistemas",
    institution: "Universidad Santiago de Cali",
    period: "Feb 2020 - Abr 2026",
    description: "Formación integral en ingeniería de software con énfasis en arquitectura de sistemas empresariales y desarrollo full stack. Durante la carrera, implementé proyectos académicos aplicando principios SOLID, MVC y POO, destacando en la optimización de procesos administrativos mediante soluciones tecnológicas escalables. Desarrollé habilidades en análisis de sistemas, modelado de datos y gestión de proyectos de software."
  },
  {
    degree: "Desarrollador Web Full Stack Avanzado",
    institution: "Talento Tech",
    period: "Nov 2024 - Ene 2025",
    description: "Programación intensiva enfocada en el desarrollo de aplicaciones web completas con arquitecturas modernas. Aprendí a diseñar e implementar sistemas escalables utilizando Node.js, Express y bases de datos relacionales, aplicando principios de diseño de APIs RESTful y buenas prácticas de desarrollo backend."
  },
  {
    degree: "Técnico Desarrollador de Software",
    institution: "Servicio Nacional de Aprendizaje (SENA)",
    period: "Feb 2017 - Dic 2019",
    description: "Formación técnica enfocada en fundamentos de desarrollo de software, bases de datos relacionales y programación web. Adquirí los cimientos para comprender la arquitectura de sistemas, el modelado de datos y el ciclo de vida del desarrollo de software."
  }
]

const certifications = [
  {
    name: "Diplomado en Derechos Humanos, Etnoeducacion y Catedra de estudios Afrocolombianos",
    issuer: "Universidad de las Americas y el Caribe Internacional - REMAFRO",
    year: "2026",
    type: "Diplomado"
  },
  {
    name: "Coach para docentes",
    issuer: "Organización Iberoamericana de Coaching",
    year: "2024",
    type: "Certificación"
  },
  {
    name: "Inglés B2",
    issuer: "Grupo Interactivas",
    year: "2024",
    type: "Idioma"
  },
  {
    name: "Photoshop Avanzado",
    issuer: "Grupo Interactivas",
    year: "2024",
    type: "Curso"
  },
  {
    name: "Microsoft Office 365",
    issuer: "Grupo Interactivas",
    year: "2024",
    type: "Curso"
  }
]

const MAX_DESC_LENGTH = 120

function EducationCard({ edu, index }: { edu: typeof education[0]; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = edu.description.length > MAX_DESC_LENGTH
  const displayText = expanded || !isLong ? edu.description : edu.description.slice(0, MAX_DESC_LENGTH) + "..."

  return (
    <div className="relative flex-shrink-0 w-[340px] sm:w-[380px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <span className="flex items-center gap-2 text-muted-foreground text-xs">
            <Calendar className="h-3.5 w-3.5" />
            <span className="font-mono text-[11px]">{edu.period}</span>
          </span>
          <CordiaCardIcon>
            <GraduationCap strokeWidth={1.5} />
          </CordiaCardIcon>
        </CordiaCardHeader>
        <CordiaCardTitle className="mb-1 line-clamp-1 !text-base">{edu.degree}</CordiaCardTitle>
        <p className="text-primary text-xs font-medium mb-2 line-clamp-1">{edu.institution}</p>
        <CordiaCardDescription className="mb-3 min-h-[2.5rem] !text-xs">{displayText}</CordiaCardDescription>
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-primary text-xs font-medium hover:underline flex items-center gap-1"
            aria-expanded={expanded}
          >
            {expanded ? "Ver menos" : "Ver más"}
          </button>
        )}
      </CordiaCard>
    </div>
  )
}

function CertificationCard({ cert }: { cert: typeof certifications[0] }) {
  return (
    <div className="relative flex-shrink-0 w-[300px] sm:w-[340px] snap-center">
      <CordiaCard>
        <CordiaCardHeader>
          <TeslaBadge size="sm">{cert.year}</TeslaBadge>
          <CordiaCardIcon>
            <Award strokeWidth={1.5} />
          </CordiaCardIcon>
        </CordiaCardHeader>
        <CordiaCardTitle className="mb-1 !text-sm">{cert.name}</CordiaCardTitle>
        <CordiaCardDescription className="mb-2 !text-xs">{cert.issuer}</CordiaCardDescription>
        <CordiaCardFooter>
          <p className="text-[11px] text-primary font-medium">{cert.type}</p>
        </CordiaCardFooter>
      </CordiaCard>
    </div>
  )
}

function Modal({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-card border border-border rounded-none max-w-md w-full max-h-[80vh] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.15)]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="text-lg font-medium text-foreground">{title}</h3>
          <button type="button" onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground transition-colors rounded-none hover:bg-muted" aria-label="Cerrar">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {children}
        </div>
      </div>
    </div>
  )
}

// ---------- Carrusel de Educación (independiente) ----------
function EducationCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  useHorizontalWheel(scrollRef)
  const [scrollState, setScrollState] = useState({ left: 0, max: 0, canLeft: false, canRight: true })

  const updateScroll = useCallback(() => {
    if (!scrollRef.current) return
    const left = scrollRef.current.scrollLeft
    const max = scrollRef.current.scrollWidth - scrollRef.current.clientWidth
    setScrollState({ left, max, canLeft: left > 10, canRight: left < max - 10 })
  }, [])

  useEffect(() => {
    updateScroll()
    const t = setTimeout(updateScroll, 300)
    window.addEventListener("resize", updateScroll)
    return () => {
      clearTimeout(t)
      window.removeEventListener("resize", updateScroll)
    }
  }, [updateScroll])

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({ left: direction === 'left' ? -356 : 356, behavior: "smooth" })
    setTimeout(updateScroll, 350)
  }

  const goTo = (i: number) => {
    const child = scrollRef.current?.children[i] as HTMLElement | undefined
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
    setTimeout(updateScroll, 350)
  }

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-card border border-border rounded-none">
          <GraduationCap className="h-5 w-5 text-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground">Educacion</h3>
      </div>
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          onScroll={updateScroll}
        >
          {education.map((edu, index) => (
            <EducationCard key={index} edu={edu} index={index} />
          ))}
        </div>
        <div
          className={cn(
            "absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
            scrollState.canLeft ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "linear-gradient(90deg, var(--color-background), transparent)" }}
        />
        <div
          className={cn(
            "absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
            scrollState.canRight ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "linear-gradient(270deg, var(--color-background), transparent)" }}
        />
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!scrollState.canLeft}
          className={cn(
            "absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-card"
          )}
          aria-label="Educación anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!scrollState.canRight}
          className={cn(
            "absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-card"
          )}
          aria-label="Siguiente educación"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="flex justify-center gap-1.5 mt-4">
          {education.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => goTo(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                Math.abs(scrollState.left - (i * 356)) < 178 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
              )}
              aria-label={`Ver educación ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ---------- Carrusel de Certificaciones (independiente) ----------
function CertificationsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)
  useHorizontalWheel(scrollRef)
  const [scrollState, setScrollState] = useState({ left: 0, max: 0, canLeft: false, canRight: true })

  const updateScroll = useCallback(() => {
    if (!scrollRef.current) return
    const left = scrollRef.current.scrollLeft
    const max = scrollRef.current.scrollWidth - scrollRef.current.clientWidth
    setScrollState({ left, max, canLeft: left > 10, canRight: left < max - 10 })
  }, [])

  useEffect(() => {
    updateScroll()
    const t = setTimeout(updateScroll, 300)
    window.addEventListener("resize", updateScroll)
    return () => {
      clearTimeout(t)
      window.removeEventListener("resize", updateScroll)
    }
  }, [updateScroll])

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return
    scrollRef.current.scrollBy({ left: direction === 'left' ? -316 : 316, behavior: "smooth" })
    setTimeout(updateScroll, 350)
  }

  const goTo = (i: number) => {
    const child = scrollRef.current?.children[i] as HTMLElement | undefined
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })
    setTimeout(updateScroll, 350)
  }

  return (
    <div className="min-w-0">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-card border border-border rounded-none">
          <Award className="h-5 w-5 text-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground">Certificaciones</h3>
      </div>
      <div className="relative">
        <div
          ref={scrollRef}
          className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
          onScroll={updateScroll}
        >
          {certifications.map((cert) => (
            <CertificationCard key={cert.name} cert={cert} />
          ))}
        </div>
        <div
          className={cn(
            "absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
            scrollState.canLeft ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "linear-gradient(90deg, var(--color-background), transparent)" }}
        />
        <div
          className={cn(
            "absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10 transition-opacity",
            scrollState.canRight ? "opacity-100" : "opacity-0"
          )}
          style={{ background: "linear-gradient(270deg, var(--color-background), transparent)" }}
        />
        <button
          type="button"
          onClick={() => scroll('left')}
          disabled={!scrollState.canLeft}
          className={cn(
            "absolute left-1 sm:left-0 top-1/2 -translate-y-1/2 sm:-translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-card"
          )}
          aria-label="Certificación anterior"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll('right')}
          disabled={!scrollState.canRight}
          className={cn(
            "absolute right-1 sm:right-0 top-1/2 -translate-y-1/2 sm:translate-x-4 z-20",
            "p-2 bg-card/90 backdrop-blur-sm border border-border rounded-full",
            "text-muted-foreground hover:text-foreground transition-all duration-200",
            "disabled:opacity-0 disabled:pointer-events-none",
            "hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] hover:bg-card"
          )}
          aria-label="Siguiente certificación"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="flex justify-center gap-1.5 mt-4">
          {certifications.map((_, i) => (
            <button
              type="button"
              key={i}
              onClick={() => goTo(i)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                Math.abs(scrollState.left - (i * 316)) < 158 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
              )}
              aria-label={`Ver certificación ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function Education() {
  const [modalContent, setModalContent] = useState<{ title: string; content: string } | null>(null)

  const openModal = (title: string, content: string) => {
    setModalContent({ title, content })
  }

  return (
    <TeslaSection
      id="educacion"
      variant="alt"
      centered
      label="Formacion"
      title="Educacion y Certificaciones"
      description="Formacion academica continua y certificaciones profesionales que respaldan mi expertise tecnico. Desliza para ver más."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <EducationCarousel />
        <CertificationsCarousel />
      </div>

      <Modal
        isOpen={!!modalContent}
        onClose={() => setModalContent(null)}
        title={modalContent?.title || ""}
      >
        <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">{modalContent?.content || ""}</p>
      </Modal>
    </TeslaSection>
  )
}
