"use client"

import Link from "next/link"
import { ArrowRight, Check, ExternalLink } from "lucide-react"

const decisions = [
  {
    title: "Monolito modular en vez de microservicios",
    body: "Un equipo de una persona no sostiene seis deploys. Torneos, rankings, partidos y atletas viven aislados por dominio en un solo FastAPI; si un dominio escala, se extrae. Costo aceptado: deploys acoplados. 13 migraciones Alembic con cero downtime.",
  },
  {
    title: "Multi-tenancy con RLS en vez de esquemas por torneo",
    body: "Row Level Security cubre el 100% de las tablas multi-tenant sin operar una base por cliente. Costo aceptado: más disciplina — cada policy necesita su test.",
  },
  {
    title: "Rankings en vivo con SWR en vez de WebSockets",
    body: "Con ~20 concurrentes, un socket con estado en free tier es overkill. Polling inteligente da p95 <200ms en endpoints. Costo aceptado: segundos de latencia en vez de realtime; si el modo espectador crece, se migra a sockets.",
  },
]

const facts = [
  { label: "Estado", value: "En producción" },
  { label: "Usuarios", value: "20+ concurrentes" },
  { label: "Uptime", value: "100% · 2 torneos" },
  { label: "Latencia p95", value: "<200ms" },
  { label: "Migraciones", value: "13 · 0 downtime" },
  { label: "Stack", value: "FastAPI · Supabase · Next.js 14" },
]

const metrics = ["2 torneos en producción", "20+ usuarios concurrentes", "0 caídas", "p95 <200ms"]

export function CasoDestacado() {
  return (
    <section id="caso-destacado" className="w-full py-16 lg:py-24 px-6 lg:px-8 bg-background">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 lg:mb-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground mb-3">
            Caso destacado · Barena ServeTrack
          </p>
          <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-foreground mb-4 leading-[1.15]">
            De planillas manuales a torneos en vivo
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl">
            Organizar torneos de voleibol playa significaba fixtures armados a mano, resultados por
            WhatsApp y cero visibilidad para el público. Cada fecha era fricción para
            organizadores, atletas y espectadores.
          </p>
        </div>

        <div className="bg-foreground text-background rounded-none p-6 sm:p-10 lg:p-12">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-primary mb-3">
                SaaS freemium en producción
              </p>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight leading-tight mb-4">
                Fixtures automáticos, resultados en tiempo real y rankings vivos.
              </h3>
              <p className="text-background/70 text-sm leading-relaxed mb-8 max-w-xl">
                Proyecto personal con restricción real: free tier (Supabase + Vercel) y ~20
                usuarios concurrentes por torneo. Cada decisión se tomó contra ese marco.
              </p>

              <ul className="space-y-6">
                {decisions.map((decision) => (
                  <li key={decision.title} className="flex gap-3">
                    <Check size={16} strokeWidth={2} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[15px] mb-1">{decision.title}</p>
                      <p className="text-background/70 text-sm leading-relaxed">{decision.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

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
                  href="https://barena-bat.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-white font-medium px-5 py-2.5 rounded text-sm transition-all duration-150 hover:brightness-110 min-h-[44px]"
                >
                  Ver demo en vivo
                  <ExternalLink className="h-4 w-4" />
                </Link>
                <Link
                  href="#contacto"
                  className="inline-flex items-center justify-center gap-2 font-medium px-5 py-2.5 rounded text-sm border border-background/25 transition-all duration-150 hover:bg-background/10 min-h-[44px]"
                >
                  Cuéntame tu reto
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:border-l lg:border-background/15 lg:pl-10">
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-background/60 mb-4">
                Ficha técnica
              </p>
              <dl className="divide-y divide-background/10">
                {facts.map((fact) => (
                  <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                    <dt className="text-[11px] uppercase tracking-[0.08em] text-background/60 mb-1">
                      {fact.label}
                    </dt>
                    <dd className="font-medium text-[15px]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 pt-6 border-t border-background/15">
                <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-background/60 mb-2">
                  Qué haría distinto
                </p>
                <p className="text-background/70 text-sm leading-relaxed">
                  Fixtures en background jobs si un torneo pasa de 200 equipos, tests
                  automatizados de RLS y Sentry desde el día uno, como en TuMismo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
