"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, Mail, ShieldCheck } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { SERVICE_OPTIONS } from "@/lib/contact"
import { PROFILE } from "@/lib/profile"

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
    website: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [feedback, setFeedback] = useState("")
  const [agreed, setAgreed] = useState(false)
  const [notConfigured, setNotConfigured] = useState(false)

  const set = (key: keyof typeof formState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setFormState((s) => ({ ...s, [key]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setFeedback("")
    setNotConfigured(false)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formState, consent: agreed }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) {
        if (res.status === 429) {
          throw new Error("rate");
        }
        if (res.status === 501 || data?.error === "not_configured") {
          setNotConfigured(true);
          throw new Error("noconfig");
        }
        if (data?.message) throw new Error("validation:" + data.message);
        throw new Error("send");
      }
      setStatus("success")
      setAgreed(false)
      setFormState({ name: "", email: "", company: "", phone: "", service: "", message: "", website: "" })
    } catch (err) {
      setStatus("error")
      if (err instanceof Error && err.message === "rate") {
        setFeedback("Demasiados intentos. Espera unos minutos e inténtalo de nuevo.")
      } else if (err instanceof Error && err.message === "noconfig") {
        setFeedback("El formulario aún no está conectado. Mientras tanto, escríbeme por LinkedIn:")
      } else if (err instanceof Error && err.message.startsWith("validation:")) {
        setFeedback(err.message.replace("validation:", ""))
      } else {
        setFeedback("No se pudo enviar el mensaje. Inténtalo de nuevo.")
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const resetForm = () => {
    setStatus("idle")
    setFeedback("")
    setAgreed(false)
    setNotConfigured(false)
  }

  return (
    <TeslaSection
      id="contacto"
      variant="alt"
      centered
      label="Contacto"
      title="Trabajemos Juntos"
      description="Disponible para nuevas oportunidades laborales, proyectos freelance o colaboraciones. Cuéntame qué tienes en mente."
    >
      <p className="text-center text-sm text-muted-foreground mb-8">
        ¿Prefieres escribirme directo?{" "}
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 text-primary font-medium hover:underline underline-offset-2 break-all"
        >
          <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
          {PROFILE.email}
        </a>
      </p>
      <div className="max-w-2xl mx-auto w-full text-left">
        {status === "success" ? (
          <div className="cs-form-success" role="status">
            <Check size={20} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h3>¡Mensaje recibido!</h3>
              <p>
                Gracias por escribir. Te responderé lo antes posible, normalmente en menos de 48 horas.
              </p>
              <button type="button" onClick={resetForm} className="tesla-btn-ghost !px-0 mt-3 !min-h-0 !text-primary">
                Enviar otro mensaje
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <form className="cs-form" onSubmit={handleSubmit} noValidate={false}>
            <div className="cs-form-heading">
              <div>
                <span className="cs-form-kicker">Cuéntame un poco</span>
                <h3>¿En qué te puedo ayudar?</h3>
              </div>
              <span className="cs-form-required-note">* Campos obligatorios</span>
            </div>

            <div className="cs-form-grid">
              <div className="cs-form-field">
                <label htmlFor="contact-name">
                  Nombre completo <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  minLength={2}
                  maxLength={120}
                  placeholder="Tu nombre"
                  required
                  disabled={isSubmitting}
                  value={formState.name}
                  onChange={set("name")}
                />
              </div>

              <div className="cs-form-field">
                <label htmlFor="contact-email">
                  Correo electrónico <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  placeholder="nombre@empresa.com"
                  required
                  disabled={isSubmitting}
                  value={formState.email}
                  onChange={set("email")}
                />
              </div>

              <div className="cs-form-field">
                <label htmlFor="contact-company">Empresa</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={160}
                  placeholder="Empresa u organización"
                  disabled={isSubmitting}
                  value={formState.company}
                  onChange={set("company")}
                />
              </div>

              <div className="cs-form-field">
                <label htmlFor="contact-phone">
                  Teléfono <span className="cs-optional">Opcional</span>
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  placeholder="+57 300 000 0000"
                  disabled={isSubmitting}
                  value={formState.phone}
                  onChange={set("phone")}
                />
              </div>

              <div className="cs-form-field cs-form-field-wide">
                <label htmlFor="contact-service">
                  ¿En qué te puedo ayudar? <span aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  disabled={isSubmitting}
                  value={formState.service}
                  onChange={set("service")}
                >
                  <option value="" disabled>
                    Selecciona una opción
                  </option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="cs-form-field cs-form-field-wide">
                <label htmlFor="contact-message">
                  Cuéntanos sobre tu proyecto <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  minLength={10}
                  maxLength={3000}
                  rows={4}
                  placeholder="¿Qué proceso, producto o sistema te gustaría mejorar o construir?"
                  required
                  disabled={isSubmitting}
                  value={formState.message}
                  onChange={set("message")}
                />
              </div>
            </div>

            <div className="cs-form-bottom">
              <div className="cs-form-consent">
                <input
                  id="contact-privacy-consent"
                  name="privacyConsent"
                  type="checkbox"
                  required
                  disabled={isSubmitting}
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <label htmlFor="contact-privacy-consent">
                  Autorizo el tratamiento de mis datos para recibir respuesta a esta solicitud. <span aria-hidden="true">*</span>
                </label>
              </div>
              <div className="cs-form-submit-wrap">
                <button className="cs-form-submit" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Enviando..." : "Enviar solicitud"}
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="cs-form-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">No llenar este campo</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={formState.website}
                onChange={set("website")}
              />
            </div>
            <p className="cs-form-feedback" role="alert" aria-live="polite">
              {status === "error" ? feedback : ""}
              {status === "error" && notConfigured && (
                <>
                  {" "}
                  <a
                    href="https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-2"
                  >
                    Abrir LinkedIn
                  </a>
                </>
              )}
            </p>
          </form>
        )}

        <div className="cs-form-footnote">
          <span>
            <ShieldCheck size={14} aria-hidden="true" /> Sin compromiso.
          </span>
          <span>Te responderé lo antes posible</span>
        </div>
      </div>
    </TeslaSection>
  )
}
