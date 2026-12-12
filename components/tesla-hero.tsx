"use client"

import Link from "next/link"
import { Github, Linkedin, ArrowDown } from "lucide-react"
import { MouseGlowHero } from "@/components/ui/MouseGlow"
import { TeslaBadge } from "@/components/ui/tesla-badge"

const Threads = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z" />
    <path d="M8 11c0-1.105.895-2 2-2h4c1.105 0 2 .895 2 2v2c0 1.105-.895 2-2 2h-4c-1.105 0-2-.895-2-2v-2z" />
    <circle cx="12" cy="16.5" r="1.5" />
  </svg>
)

const palabras = [
  'Backend & Arquitectura',
  'Frontend & UX',
  'DevOps & Cloud',
  'Automatización con IA & Analista BD',
]

export function TeslaHero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex flex-col justify-center bg-pure-white pt-24 pb-12 px-6 lg:px-8 overflow-hidden"
    >
      {/* Atmospheric gradient - subtle depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-[0.03]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_transparent_60%,_var(--color-light-ash)_100%)]" aria-hidden="true" />
      
      <div className="mx-auto max-w-[1200px] w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="tesla-caption !text-primary">
                Ingeniero en Sistemas
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-carbon-dark leading-[1.1] tracking-tight text-balance">
                Jesus Felipe Cordoba Echandia
              </h1>
              <p className="text-lg text-pewter leading-relaxed max-w-xl">
                Construyendo sistemas escalables que transforman datos complejos en decisiones claras.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {palabras.map((palabra, index) => (
                <TeslaBadge key={index} variant="default">
                  {palabra}
                </TeslaBadge>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="#proyectos" className="tesla-btn-primary">
                Ver Proyectos
              </Link>
              <Link href="#contacto" className="tesla-btn-secondary">
                Contactar
              </Link>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <Link
                href="https://github.com/Nesus3Ch4n"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pewter hover:text-carbon-dark transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pewter hover:text-carbon-dark transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.threads.com/@_nesus.b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pewter hover:text-carbon-dark transition-colors"
                aria-label="Threads"
              >
                <Threads className="h-6 w-6" />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative cursor-crosshair">
              <div className="w-72 h-72 rounded-full bg-light-ash flex items-center justify-center">
                <div className="w-64 h-64 rounded-full bg-cloud-gray flex items-center justify-center">
                  <div className="w-56 h-56 rounded-full bg-pure-white border border-border flex items-center justify-center">
                    <span className="text-6xl font-normal text-carbon-dark">JC</span>
                  </div>
                </div>
              </div>
              <MouseGlowHero />
            </div>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="#sobre-mi"
            className="flex flex-col items-center text-pewter hover:text-carbon-dark transition-colors"
          >
            <span className="text-sm mb-2">Descubre más</span>
            <ArrowDown className="h-5 w-5 animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  )
}
