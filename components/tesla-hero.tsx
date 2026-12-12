"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowDown, Check, Github, Linkedin } from "lucide-react"
import { MouseGlowHero } from "@/components/ui/MouseGlow"
import { TeslaBadge } from "@/components/ui/tesla-badge"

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
      className="relative min-h-screen flex flex-col justify-center bg-background pt-24 pb-12 px-6 lg:px-8 overflow-hidden"
    >
      {/* Atmospheric gradient - subtle depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-[0.03]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,_transparent_60%,_var(--color-secondary)_100%)]" aria-hidden="true" />
      
      <div className="mx-auto max-w-[1200px] w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="tesla-caption !text-primary">
                Ingeniería en Sistemas · SaaS & Automatización
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-foreground leading-[1.1] tracking-tight text-balance">
                Jesus Felipe Cordoba Echandia
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Convierto procesos manuales en software que escala: SaaS en producción,
                automatizaciones que ahorran horas y sistemas que aguantan eventos en vivo.
              </p>
            </div>

            <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1" aria-label="Prueba destacada">
              {[
                "2 torneos SaaS en producción",
                "45 min → 5 min en TV en vivo",
                "0 downtime",
              ].map((proof) => (
                <li key={proof} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Check size={14} strokeWidth={2.5} className="text-primary flex-shrink-0" aria-hidden="true" />
                  {proof}
                </li>
              ))}
            </ul>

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
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </Link>
              <Link
                href="https://www.threads.com/@_nesus.b"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Threads"
              >
                <img src="/threads-icon.png" alt="Threads" className="h-6 w-6" />
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <div className="relative cursor-crosshair w-72 h-auto min-h-[288px]">
              <div className="rounded-[4px] overflow-visible border border-border/30 bg-muted p-1">
                <Image
                  src="/hero-photo.png"
                  alt="Jesus Felipe Cordoba Echandia"
                  width={288}
                  height={288}
                  className="object-contain transition-transform duration-500"
                  priority
                />
              </div>
              <MouseGlowHero />
            </div>
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="#sobre-mi"
            className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="text-sm mb-2">Descubre más</span>
            <ArrowDown className="h-5 w-5 animate-bounce" />
          </Link>
        </div>
      </div>
    </section>
  )
}