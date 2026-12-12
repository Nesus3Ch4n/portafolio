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
    <footer className="border-t border-border bg-pure-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8">
          <div className="flex flex-col items-center gap-4 text-center">
            <Link href="#inicio" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-[4px] bg-carbon-dark flex items-center justify-center">
                <span className="text-white font-medium text-sm">JC</span>
              </div>
              <span className="text-carbon-dark font-medium text-sm">Jesus Cordoba</span>
            </Link>
            <p className="text-sm text-pewter max-w-xs leading-relaxed">
              En cada software desarrollado reside una galaxia de historias; permite que la fuerza me guíe para ser parte de la tuya.
            </p>
          </div>

          <div className="flex justify-center gap-4">
            {social.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-pewter hover:text-carbon-dark transition-colors"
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
          <p className="text-center text-sm text-pewter">
            {currentYear} CORDIASOLVE | CEO JESUS FELIPE CORDOBA ECHANDIA. TODOS LOS DERECHOS RESERVADOS.
          </p>
        </div>
      </div>
    </footer>
  )
}
