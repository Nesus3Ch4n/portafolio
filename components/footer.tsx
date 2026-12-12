import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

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
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Ayudo a empresas a automatizar procesos y escalar con tecnología. Escríbeme y lo hacemos realidad.
            </p>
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
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            {currentYear}{" "}
            <Link
              href="https://cordiasolve.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-semibold hover:text-primary transition-colors"
            >
              CORDIASOLVE
            </Link>{" "}
            | CEO JESUS FELIPE CORDOBA ECHANDIA. TODOS LOS DERECHOS RESERVADOS.
          </p>
        </div>
      </div>
    </footer>
  )
}