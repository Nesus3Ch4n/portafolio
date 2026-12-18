import Link from "next/link"
import { Github, Linkedin, Mail } from "lucide-react"
import { PROFILE } from "@/lib/profile"

const social = [
  {
    name: "GitHub",
    href: "https://github.com/Nesus3Ch4n",
    icon: Github,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/",
    icon: Linkedin,
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@_nesus.b",
    icon: "threads",
  }
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Link href="#inicio" className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-[6px] bg-primary flex items-center justify-center shadow-[0_2px_8px_rgba(62,106,225,0.35)]">
                <span className="text-primary-foreground font-bold text-base tracking-tight">JC</span>
              </div>
              <span className="text-foreground font-semibold text-base">Jesus Cordoba</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
              Ingeniero en Sistemas · {PROFILE.location}. Disponible para trabajo presencial, híbrido o remoto.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors break-all"
            >
              <Mail className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
              {PROFILE.email}
            </a>
          </div>

          <div className="flex justify-center gap-4">
            {social.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label={item.name}
              >
                {item.icon === "threads" ? (
                  <img src="/threads-icon.png" alt="Threads" className="h-5 w-5" />
                ) : (
                  <item.icon className="h-5 w-5" />
                )}
              </Link>
            ))}
          </div>

          <Link href="#contacto" className="tesla-btn-primary">
            Contactar
          </Link>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            {currentYear} CORDIASOLVE | CEO JESUS FELIPE CORDOBA ECHANDIA. TODOS LOS DERECHOS RESERVADOS.
          </p>
        </div>
      </div>
    </footer>
  )
}
