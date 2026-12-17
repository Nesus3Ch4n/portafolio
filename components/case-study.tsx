"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, ChevronDown, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

const decisions = [
  {
    title: "Monolito modular en vez de microservicios",
    body: "Un equipo de una persona no sostiene seis deploys. Todo vive aislado por dominio en un solo backend; si un dominio escala, se extrae. 13 migraciones con cero downtime.",
  },
  {
    title: "Seguridad a nivel de fila en vez de bases por torneo",
    body: "Sin operar una base por cliente y con aislamiento total entre torneos. Costo aceptado: más disciplina — cada regla necesita su test.",
  },
  {
    title: "Rankings en vivo sin sockets",
    body: "Con ~20 concurrentes, un servidor con estado es overkill. Actualización inteligente con p95 <200ms. Si el modo espectador crece, se migra a sockets.",
  },
]

const facts = [
  { label: "Estado", value: "En producción" },
  { label: "Usuarios", value: "20+ concurrentes" },
  { label: "Uptime", value: "100% · 2 torneos" },
  { label: "Latencia p95", value: "<200ms" },
  { label: "Migraciones", value: "13 · 0 downtime" },
]

const metrics = ["torneos en producción", "20+ usuarios concurrentes", "0 caídas", "p95 <200ms"]

export function CasoDestacado() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="caso-destacado" className="w-full py-16 lg:py-24 px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 lg:mb-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-primary mb-3">
            Proyecto personal · Barena (ServeTrack)
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground mb-3 leading-[1.05]">
            Caso destacado
          </h2>
          <p className="text-xl sm:text-2xl font-medium tracking-tight text-foreground mb-3 leading-snug">
            De planillas manuales a torneos en vivo
          </p>
          <p className="text-base sm:text-lg leading-relaxed text-muted-foreground max-w-3xl">
            Fixtures a mano, resultados por WhatsApp y cero visibilidad para el público.
            Cada fecha era fricción para organizadores, atletas y espectadores.
          </p>
        </div>

        <div className="bg-card text-card-foreground border border-border rounded-none p-6 sm:p-10 lg:p-12">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-primary mb-3">
                SaaS freemium en producción
              </p>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight leading-tight mb-4">
                Fixtures automáticos y rankings en vivo.
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-xl">
                Proyecto personal con restricción real: plan gratuito y ~20 usuarios
                concurrentes por torneo. Cada decisión se tomó contra ese marco.
              </p>

              <ul className="space-y-4">
                {decisions.map((decision) => (
                  <li key={decision.title} className="flex gap-3">
                    <Check size={16} strokeWidth={2} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[15px]">{decision.title}</p>
                      {expanded && (
                        <p className="text-muted-foreground text-sm leading-relaxed mt-1">{decision.body}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-1.5 text-primary text-sm font-medium hover:underline underline-offset-2 mt-5"
                aria-expanded={expanded}
              >
                {expanded ? "Ver menos" : "Ver más detalles"}
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform duration-200", expanded && "rotate-180")}
                  aria-hidden="true"
                />
              </button>

              <div className="flex flex-wrap gap-1.5 mt-8 mb-8">
                {metrics.map((metric) => (
                  <span
                    key={metric}
                    className="px-2 py-0.5 bg-primary/15 text-primary text-[11px] font-medium border border-primary/25 rounded-full"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="https://barena-bar.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white font-medium px-5 py-2.5 rounded text-sm transition-all duration-150 hover:brightness-110 min-h-[44px]"
                >
                  Ver demo en vivo
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <Link
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2 font-medium px-5 py-2.5 rounded text-sm border border-border transition-all duration-150 hover:bg-muted min-h-[44px]"
                >
                  Cuéntame tu reto
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="hidden lg:block lg:border-l lg:border-border lg:pl-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground mb-4">
                Ficha técnica
              </p>
              <dl className="divide-y divide-border">
                {facts.map((fact) => (
                  <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-[11px] uppercase tracking-[0.08em] text-muted-foreground mb-1">
                      {fact.label}
                    </dt>
                    <dd className="font-medium text-[15px]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground mb-2">
                  Qué haría distinto
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Jobs en segundo plano si un torneo pasa de 200 equipos y
                  monitoreo desde el día uno.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
