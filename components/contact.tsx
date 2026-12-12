"use client"

import { useState } from "react"
import { Send } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaInput, TeslaTextarea } from "@/components/ui/tesla-input"
import { TeslaButton } from "@/components/ui/tesla-button"

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitStatus("success")
      setFormState({ name: "", email: "", subject: "", message: "" })
    } catch {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus("idle"), 5000)
    }
  }

  return (
    <TeslaSection
      id="contacto"
      variant="ash"
      centered
      label="Contacto"
      title="Trabajemos Juntos"
      description="Estoy disponible para proyectos freelance, colaboraciones o simplemente para conversar sobre tecnologia. Completa el formulario y te responderé lo antes posible."
    >
      <div className="max-w-xl mx-auto w-full">
        <form onSubmit={handleSubmit} className="space-y-5 bg-pure-white border border-border rounded-[4px] p-6 sm:p-8">
          {submitStatus === "success" && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-[4px] text-green-800 text-sm flex items-center gap-2">
              <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
              ¡Mensaje enviado correctamente! Te contactaré pronto.
            </div>
          )}
          {submitStatus === "error" && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-[4px] text-red-800 text-sm flex items-center gap-2">
              <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm8.707-7.293a1 1 0 00-1.414-1.414L10 10.586 8.707 9.293a1 1 0 00-1.414 1.414L8.586 10 7.293 8.707a1 1 0 000 1.414L9.586 10 8.293 11.293a1 1 0 001.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414 0l2-2z" clipRule="evenodd"/></svg>
              Error al enviar. Inténtalo de nuevo o escríbeme directamente.
            </div>
          )}

          <TeslaInput
            label="Nombre"
            placeholder="Tu nombre"
            value={formState.name}
            onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            required
            disabled={isSubmitting}
          />
          <TeslaInput
            label="Email"
            type="email"
            placeholder="tu@email.com"
            value={formState.email}
            onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            required
            disabled={isSubmitting}
          />
          <TeslaInput
            label="Asunto"
            placeholder="Asunto del mensaje"
            value={formState.subject}
            onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
            required
            disabled={isSubmitting}
          />
          <TeslaTextarea
            label="Mensaje"
            placeholder="Cuéntame sobre tu proyecto..."
            rows={6}
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
            required
            disabled={isSubmitting}
          />
          <TeslaButton
            type="submit"
            variant="primary"
            fullWidth
            loading={isSubmitting}
            rightIcon={!isSubmitting ? <Send className="h-4 w-4" /> : undefined}
            className="pt-2"
          >
            {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
          </TeslaButton>

          <p className="text-center text-xs text-pewter">
            También puedes escribirme directamente a{' '}
            <a href="mailto:jesus.cordoba@email.com" className="text-primary hover:underline font-medium">
              jesus.cordoba@email.com
            </a>
          </p>
        </form>
      </div>
    </TeslaSection>
  )
}