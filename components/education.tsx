import { GraduationCap, Award, Calendar } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaBadge } from "@/components/ui/tesla-badge"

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
    description: "Formación integral en ingeniería de software con énfasis en arquitectura de sistemas empresariales y desarrollo full stack. Durante la carrera, implementé proyectos académicos aplicando principios SOLID, MVC y POO, destacando en la optimización de procesos administrativos mediante soluciones tecnológicas escalables. Desarrollé habilidades en análisis de sistemas, modelado de datos y gestión de proyectos de software.",
  },
  {
    degree: "Desarrollador Web Full Stack Avanzado",
    institution: "Talento Tech",
    period: "Nov 2024 - Ene 2025",
    description: "Programación intensiva enfocada en el desarrollo de aplicaciones web completas con arquitecturas modernas. Aprendí a diseñar e implementar sistemas escalables utilizando Node.js, Express y bases de datos relacionales, aplicando principios de diseño de APIs RESTful y buenas prácticas de desarrollo backend.",
  },
  {
    degree: "Técnico Desarrollador de Software",
    institution: "Servicio Nacional de Aprendizaje (SENA)",
    period: "Feb 2017 - Dic 2019",
    description: "Formación técnica enfocada en fundamentos de desarrollo de software, bases de datos relacionales y programación web. Adquirí los cimientos para comprender la arquitectura de sistemas, el modelado de datos y el ciclo de vida del desarrollo de software.",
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

export function Education() {
  return (
    <TeslaSection
      id="educacion"
      variant="ash"
      centered
      label="Formacion"
      title="Educacion y Certificaciones"
      description="Formacion academica continua y certificaciones profesionales que respaldan mi expertise tecnico."
    >
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-pure-white border border-border rounded-[4px]">
              <GraduationCap className="h-6 w-6 text-carbon-dark" />
            </div>
            <h3 className="text-xl font-medium text-carbon-dark">Educacion</h3>
          </div>
          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="bg-pure-white border border-border rounded-[4px] p-6 transition-all duration-200 hover:border-pale-silver"
              >
                <div className="flex items-center gap-2 text-pewter text-sm mb-2">
                  <Calendar className="h-4 w-4" />
                  <span className="font-mono text-xs">{edu.period}</span>
                </div>
                <h4 className="text-base font-medium text-carbon-dark mb-1">{edu.degree}</h4>
                <p className="text-primary text-sm font-medium mb-3">{edu.institution}</p>
                <p className="text-pewter text-sm leading-relaxed">{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-pure-white border border-border rounded-[4px]">
              <Award className="h-6 w-6 text-carbon-dark" />
            </div>
            <h3 className="text-xl font-medium text-carbon-dark">Certificaciones</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="bg-pure-white border border-border rounded-[4px] p-4 transition-all duration-200 hover:border-pale-silver"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <TeslaBadge size="sm">{cert.year}</TeslaBadge>
                </div>
                <h4 className="font-medium text-carbon-dark text-sm mb-1">{cert.name}</h4>
                <p className="text-pewter text-xs mb-2">{cert.issuer}</p>
                <p className="text-[11px] text-primary font-medium">{cert.type}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </TeslaSection>
  )
}
