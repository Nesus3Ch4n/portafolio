import {
  Code2,
  Check,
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

export function Skills() {
  return (
    <TeslaSection
      id="habilidades"
      variant="alt"
      centered
      label="Habilidades Tecnicas"
      title="Stack Tecnologico"
      description="Dominio de tecnologias modernas y herramientas que permiten crear soluciones robustas, escalables, seguras con autenticacion y mantenibles."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <CordiaCard key={category.title}>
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
        ))}
      </div>
    </TeslaSection>
  )
}