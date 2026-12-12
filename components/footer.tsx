import Link from "next/link"
import { Github, Linkedin } from "lucide-react"

const ThreadsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z" />
    <path d="M8 11c0-1.105.895-2 2-2h4c1.105 0 2 .895 2 2v2c0 1.105-.895 2-2 2h-4c-1.105 0-2-.895-2-2v-2z" />
    <circle cx="12" cy="16.5" r="1.5" />
  </svg>
)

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
    icon: ThreadsIcon,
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
                <item.icon className="h-5 w-5" />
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
