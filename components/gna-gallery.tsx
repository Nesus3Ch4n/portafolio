"use client"

import { OptimizedCarousel } from "@/components/ui/OptimizedCarousel"
import { TeslaSection } from "@/components/ui/tesla-section"

export const gnaImages = [
  "assets/images/gna/gna-login.png",
  "assets/images/gna/gna-register.png",
  "assets/images/gna/gna-home.png",
  "assets/images/gna/gna-numbers.png",
  "assets/images/gna/gna.png",
  "assets/images/gna/gna-audit.png",
  "assets/images/gna/gna-roles.png",
  "assets/images/tallermotos/taller-1.png",
  "assets/images/tallermotos/taller-2.png",
]

export const tallerImages = []

export function GnaGallery() {
  return (
    <TeslaSection
      id="gna"
      variant="ash"
      narrow
      label="Galería"
      title="Galería Proyectos"
      description="Vistas claves de los ultimos proyectos realizados."
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-base font-medium text-carbon-dark">
          Sistema GNA - Gane SuperGiros
        </h3>
        <OptimizedCarousel images={gnaImages} alt="Pantalla del sistema GNA" />
      </div>
    </TeslaSection>
  )
}
