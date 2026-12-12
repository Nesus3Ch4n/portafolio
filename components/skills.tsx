import {
  Code2,
  Database,
  Cloud,
  Server,
  Smartphone,
  Cpu
} from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"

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
      variant="ash"
      centered
      label="Habilidades Tecnicas"
      title="Stack Tecnologico"
      description="Dominio de tecnologias modernas y herramientas que permiten crear soluciones robustas, escalables, seguras con autenticacion y mantenibles."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="bg-pure-white border border-border rounded-[4px] p-6 transition-all duration-200 hover:border-pale-silver"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-light-ash rounded-[4px]">
                <category.icon className="h-5 w-5 text-carbon-dark" />
              </div>
              <h3 className="font-medium text-carbon-dark text-sm">{category.title}</h3>
            </div>
            <ul className="space-y-2">
              {category.skills.map((skill) => (
                <li key={skill} className="text-sm text-pewter">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </TeslaSection>
  )
}
