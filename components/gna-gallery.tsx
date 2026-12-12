"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { TeslaSection } from "@/components/ui/tesla-section"
import { cn } from "@/lib/utils"
import { useHorizontalWheel } from "@/hooks/useHorizontalWheel"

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

interface GalleryCardProps {
  src: string
  alt: string
  index: number
}

function GalleryCard({ src, alt, index }: GalleryCardProps) {
  return (
    <div className="relative flex-shrink-0 w-[420px] sm:w-[480px] md:w-[540px] snap-center">
      <div className="group relative aspect-[16/10] overflow-hidden rounded-[4px] bg-muted border border-border transition-all duration-300 hover:border-pale-silver hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 540px"
          quality={85}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <p className="text-white text-sm font-medium bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-[4px] inline-block">
            {alt}
          </p>
        </div>
      </div>
    </div>
  )
}

export function GnaGallery() {
  const scrollRef = useRef<HTMLDivElement>(null)
  useHorizontalWheel(scrollRef)
  const [scrollState, setScrollState] = useState({ left: 0, max: 0, canLeft: false, canRight: true })

  const updateScrollState = useCallback(() => {
    if (scrollRef.current) {
      const left = scrollRef.current.scrollLeft
      const max = scrollRef.current.scrollWidth - scrollRef.current.clientWidth
      setScrollState({ left, max, canLeft: left > 10, canRight: left < max - 10 })
    }
  }, [])

  // Init + resize: calcula overflow real al montar
  useEffect(() => {
    updateScrollState()
    window.addEventListener("resize", updateScrollState)
    return () => window.removeEventListener("resize", updateScrollState)
  }, [updateScrollState])

  const scrollLeft = () => {
    if (scrollRef.current) {
      const cardWidth = 500 + 16 // card + gap
      scrollRef.current.scrollBy({ left: -cardWidth, behavior: "smooth" })
      setTimeout(updateScrollState, 350)
    }
  }

  const scrollRight = () => {
    if (scrollRef.current) {
      const cardWidth = 500 + 16
      scrollRef.current.scrollBy({ left: cardWidth, behavior: "smooth" })
      setTimeout(updateScrollState, 350)
    }
  }

  const { left: scrollPos, max: maxScroll, canLeft: canScrollLeft, canRight: canScrollRight } = scrollState

  return (
    <TeslaSection
      id="gna"
      variant="alt"
      label="Galería"
      title="Galería Proyectos"
      description="Vistas claves de los últimos proyectos realizados. Desliza para ver más."
    >
      <div className="space-y-6">
        {/* Sistema GNA */}
        <div>
          <h3 className="text-base font-medium text-foreground mb-4">Sistema GNA - Gane SuperGiros</h3>
          <div className="relative">
            <div
              ref={scrollRef}
              className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
              onScroll={updateScrollState}
            >
              {gnaImages.map((img, index) => (
                <GalleryCard key={index} src={img} alt={`Sistema GNA - ${img.split("/").pop()?.replace(".png", "")}`} index={index} />
              ))}
            </div>

            {/* Gradient fade left */}
            <div
              className={cn(
                "absolute left-0 top-0 bottom-0 w-24 pointer-events-none z-10",
                canScrollLeft ? "opacity-100" : "opacity-0"
              )}
              style={{ background: "linear-gradient(90deg, var(--color-background), transparent)" }}
            />

            {/* Gradient fade right */}
            <div
              className={cn(
                "absolute right-0 top-0 bottom-0 w-24 pointer-events-none z-10",
                canScrollRight ? "opacity-100" : "opacity-0"
              )}
              style={{ background: "linear-gradient(270deg, var(--color-background), transparent)" }}
            />

            {/* Nav button left */}
            <button
              type="button"
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 sm:-translate-x-4 z-20",
                "p-2 bg-card/95 backdrop-blur-sm border border-border rounded-full shadow-md",
                "text-muted-foreground hover:text-foreground transition-all duration-200",
                canScrollLeft ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
                "hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-card hover:scale-105"
              )}
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Nav button right */}
            <button
              type="button"
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 sm:translate-x-4 z-20",
                "p-2 bg-card/95 backdrop-blur-sm border border-border rounded-full shadow-md",
                "text-muted-foreground hover:text-foreground transition-all duration-200",
                canScrollRight ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
                "hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)] hover:bg-card hover:scale-105"
              )}
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Scroll indicator dots */}
            <div className="flex justify-center gap-1.5 mt-4">
              {gnaImages.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => scrollRef.current?.children[i]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" })}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-200",
                    Math.abs(scrollPos - (i * 516)) < 260 ? "bg-primary w-6" : "bg-border hover:bg-pale-silver"
                  )}
                  aria-label={`Ver imagen ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Taller de Motos - si hay imágenes */}
        {tallerImages.length > 0 && (
          <div className="pt-4 border-t border-border">
            <h3 className="text-base font-medium text-foreground mb-4">Taller de Motos - CordiaSolve</h3>
            <div className="relative">
              <div
                className="flex gap-4 pb-4 overflow-x-auto scrollbar-hide snap-x snap-mandatory"
                onWheel={(e) => {
                  if (e.deltaY !== 0) {
                    e.currentTarget.scrollLeft += e.deltaY
                    e.preventDefault()
                  }
                }}
              >
                {tallerImages.map((img, index) => (
                  <GalleryCard key={index} src={img} alt={`Taller Motos - ${index + 1}`} index={index} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </TeslaSection>
  )
}