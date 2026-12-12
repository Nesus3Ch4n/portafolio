"use client"

import { HTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

interface TeslaSectionProps extends HTMLAttributes<HTMLElement> {
  id?: string
  variant?: "white" | "ash"
  narrow?: boolean
  label?: string
  title?: string
  description?: string
  centered?: boolean
}

const TeslaSection = forwardRef<HTMLElement, TeslaSectionProps>(
  (
    {
      className,
      id,
      variant = "white",
      narrow = false,
      label,
      title,
      description,
      centered = false,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn(
          "w-full py-16 lg:py-24 px-6 lg:px-8",
          variant === "white" ? "bg-pure-white" : "bg-light-ash",
          className
        )}
        {...props}
      >
        <div className={cn("mx-auto", narrow ? "max-w-3xl" : "max-w-7xl")}>
          {(label || title || description) && (
            <div className={cn("mb-12 lg:mb-16", centered && "text-center")}>
              {label && <p className="tesla-caption mb-3">{label}</p>}
              {title && (
                <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-carbon-dark mb-4 leading-[1.15]">
                  {title}
                </h2>
              )}
              {description && (
                <p
                  className={cn(
                    "text-lg leading-relaxed text-pewter max-w-3xl",
                    centered && "mx-auto"
                  )}
                >
                  {description}
                </p>
              )}
            </div>
          )}
          {children}
        </div>
      </section>
    )
  }
)
TeslaSection.displayName = "TeslaSection"

export { TeslaSection }
