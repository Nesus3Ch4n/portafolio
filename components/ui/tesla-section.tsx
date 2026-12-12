"use client"

import React, { HTMLAttributes, forwardRef, useEffect, useRef, useState, isValidElement } from "react"
import { cn } from "@/lib/utils"

interface TeslaSectionProps extends HTMLAttributes<HTMLElement> {
  id?: string
  variant?: "white" | "ash"
  narrow?: boolean
  label?: string
  title?: string
  description?: string
  centered?: boolean
  reveal?: boolean
  staggerChildren?: boolean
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
      reveal = true,
      staggerChildren = true,
      children,
      ...props
    },
    ref
  ) => {
    const sectionRef = useRef<HTMLElement>(null)
    const [isVisible, setIsVisible] = useState(!reveal)

    useEffect(() => {
      if (!reveal) return
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        },
        { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
      )
      if (sectionRef.current) observer.observe(sectionRef.current)
      return () => observer.disconnect()
    }, [reveal])

    // Add stagger classes to direct children if enabled
    const childrenWithStagger = staggerChildren && isVisible
      ? React.Children.map(children, (child, index) => {
          if (!isValidElement(child)) return child
          // Only add className if the child accepts it (has props.className or is a DOM element)
          const childProps = child.props as Record<string, unknown>
          const hasClassName = 'className' in childProps || 'class' in childProps
          if (!hasClassName) return child
          
          return React.cloneElement(child, {
            className: cn(childProps.className, `tesla-stagger-${Math.min(index + 1, 6)}`),
          })
        })
      : children

    // Handle both ref object and callback ref from forwardRef
    const setRef = (el: HTMLElement | null) => {
      sectionRef.current = el
      if (typeof ref === "function") {
        ref(el)
      } else if (ref && typeof ref === "object") {
        ref.current = el
      }
    }

    return (
      <section
        ref={setRef}
        id={id}
        className={cn(
          "w-full py-16 lg:py-24 px-6 lg:px-8",
          variant === "white" ? "bg-pure-white" : "bg-light-ash",
          reveal && !isVisible && "tesla-reveal",
          className
        )}
        {...props}
      >
        <div className={cn("mx-auto", narrow ? "max-w-3xl" : "max-w-7xl")}>
          {(label || title || description) && (
            <div className={cn("mb-12 lg:mb-16", centered && "text-center", reveal && "tesla-reveal tesla-stagger-1")}>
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
          {childrenWithStagger}
        </div>
      </section>
    )
  }
)
TeslaSection.displayName = "TeslaSection"

export { TeslaSection }