"use client"

import { useState } from "react"
import { MapPin, Linkedin, Github, Send } from "lucide-react"
import { TeslaSection } from "@/components/ui/tesla-section"
import { TeslaInput, TeslaTextarea } from "@/components/ui/tesla-input"
import { TeslaButton } from "@/components/ui/tesla-button"

const contactInfo = [
  {
    icon: MapPin,
    label: "Ubicacion",
    value: "Colombia, Cali",
    href: null,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Jesus Felipe Cordoba Echandia",
    href: "https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Nesus3Ch4n",
    href: "https://github.com/Nesus3Ch4n",
  },
]

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setFormState({ name: "", email: "", subject: "", message: "" })
    alert("Mensaje enviado correctamente. Te contactare pronto.")
  }

  return (
    <TeslaSection
      id="contacto"
      variant="ash"
      centered
      label="Contacto"
      title="Trabajemos Juntos"
      description="Estoy disponible para proyectos freelance, colaboraciones o simplemente para conversar sobre tecnologia. No dudes en contactarme."
    >
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto text-left">
        <div>
          <h3 className="text-lg font-medium text-carbon-dark mb-6">
            Informacion de Contacto
          </h3>
          <div className="space-y-4">
            {contactInfo.map((item) => (
              <div
                key={item.label}
                className="bg-pure-white border border-border rounded-[4px] p-4 transition-all duration-200 hover:border-pale-silver"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-light-ash rounded-[4px] flex-shrink-0">
                    <item.icon className="h-5 w-5 text-carbon-dark" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-pewter uppercase tracking-wider">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-carbon-dark hover:text-primary transition-colors font-medium text-sm break-words"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-carbon-dark font-medium text-sm break-words">{item.value}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-lg font-medium text-carbon-dark mb-6">
            Envíame un mensaje
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4 bg-pure-white border border-border rounded-[4px] p-6">
            <TeslaInput
              label="Nombre"
              placeholder="Tu nombre"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              required
            />
            <TeslaInput
              label="Email"
              type="email"
              placeholder="tu@email.com"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              required
            />
            <TeslaInput
              label="Asunto"
              placeholder="Asunto del mensaje"
              value={formState.subject}
              onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
              required
            />
            <TeslaTextarea
              label="Mensaje"
              placeholder="Cuéntame sobre tu proyecto..."
              rows={5}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              required
            />
            <TeslaButton
              type="submit"
              variant="primary"
              fullWidth
              loading={isSubmitting}
              rightIcon={!isSubmitting ? <Send className="h-4 w-4" /> : undefined}
            >
              {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
            </TeslaButton>
          </form>
        </div>
      </div>
    </TeslaSection>
  )
}
