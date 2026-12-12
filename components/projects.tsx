import Link from "next/link"
import { ExternalLink, Github, ArrowRight } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  github?: string
  demo?: string | null
  featured: boolean
  metrics?: string[]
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
    demo: "https://barena-bat.vercel.app",
    featured: true,
    metrics: ["2 torneos producción", "20+ usuarios concurrentes", "0 downtime", "RLS multi-tenant"],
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

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured)
  const otherProjects = projects.filter((p) => !p.featured)

  return (
    <TeslaSection
      id="proyectos"
      variant="white"
      label="Proyectos"
      title="Trabajo Destacado"
      description="Una seleccion de proyectos que demuestran mi experiencia en desarrollo de software y resolucion de problemas complejos."
    >
      <div className="grid lg:grid-cols-3 gap-6 mb-12">
        {featuredProjects.map((project) => (
          <div
            key={project.title}
            className="bg-pure-white border border-border rounded-[4px] p-6 flex flex-col h-full transition-all duration-200 hover:border-pale-silver"
          >
            <div className="flex-1">
              <div className="flex items-center justify-between mb-4">
                <TeslaBadge variant="primary">Destacado</TeslaBadge>
                <div className="flex items-center gap-2">
                  {project.github && (
                    <Link
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pewter hover:text-carbon-dark transition-colors"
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
                      className="text-pewter hover:text-carbon-dark transition-colors"
                      aria-label={`Demo - ${project.title}`}
                    >
                      <ExternalLink className="h-5 w-5" />
                    </Link>
                  )}
                </div>
              </div>
              <h3 className="text-lg font-medium text-carbon-dark mb-3">{project.title}</h3>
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
              <p className="text-pewter text-sm leading-relaxed mb-4">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border">
              {project.technologies.map((tech) => (
                <TeslaBadge key={tech} size="sm">{tech}</TeslaBadge>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {otherProjects.map((project) => (
          <div
            key={project.title}
            className="bg-pure-white border border-border rounded-[4px] p-6 flex flex-col h-full transition-all duration-200 hover:border-pale-silver"
          >
            <div className="flex-1">
              <div className="flex items-center justify-end gap-2 mb-4">
                {project.github && (
                  <Link
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pewter hover:text-carbon-dark transition-colors"
                  >
                    <Github className="h-4 w-4" />
                  </Link>
                )}
                {project.demo && (
                  <Link
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pewter hover:text-carbon-dark transition-colors"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                )}
              </div>
              <h3 className="text-base font-medium text-carbon-dark mb-2">{project.title}</h3>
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
              <p className="text-pewter text-sm leading-relaxed mb-4">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.technologies.map((tech) => (
                <TeslaBadge key={tech} size="sm">{tech}</TeslaBadge>
              ))}
            </div>
          </div>
        ))}
      </div>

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
