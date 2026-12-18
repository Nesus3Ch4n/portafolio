"use client"

import { HTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

/* CordiaSolve card system — sharp edges, hairline border, flat surface,
   icon-first, kicker, title, muted description, bottom-pinned footer
   with top border. Semantic colors for light/dark mode. */

interface CordiaCardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean
}

const CordiaCard = forwardRef<HTMLDivElement, CordiaCardProps>(
  ({ className, hover = true, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "bg-card border border-border rounded-none p-6 flex flex-col h-full transition-colors duration-200",
          hover && "hover:border-pale-silver",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
CordiaCard.displayName = "CordiaCard"

interface CordiaCardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

const CordiaCardHeader = forwardRef<HTMLDivElement, CordiaCardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-start justify-between gap-2 mb-5", className)}
      {...props}
    />
  )
)
CordiaCardHeader.displayName = "CordiaCardHeader"

interface CordiaCardKickerProps extends HTMLAttributes<HTMLParagraphElement> {}

const CordiaCardKicker = forwardRef<HTMLParagraphElement, CordiaCardKickerProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn(
        "text-[11px] font-medium uppercase tracking-[0.08em] text-muted-foreground",
        className
      )}
      {...props}
    />
  )
)
CordiaCardKicker.displayName = "CordiaCardKicker"

interface CordiaCardIconProps extends HTMLAttributes<HTMLDivElement> {}

const CordiaCardIcon = forwardRef<HTMLDivElement, CordiaCardIconProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("text-primary shrink-0 [&_svg]:h-[22px] [&_svg]:w-[22px]", className)}
      {...props}
    >
      {children}
    </div>
  )
)
CordiaCardIcon.displayName = "CordiaCardIcon"

interface CordiaCardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

const CordiaCardTitle = forwardRef<HTMLHeadingElement, CordiaCardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "text-lg font-medium tracking-tight text-foreground leading-snug",
        className
      )}
      {...props}
    />
  )
)
CordiaCardTitle.displayName = "CordiaCardTitle"

interface CordiaCardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

const CordiaCardDescription = forwardRef<HTMLParagraphElement, CordiaCardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("text-sm leading-relaxed text-muted-foreground", className)}
      {...props}
    />
  )
)
CordiaCardDescription.displayName = "CordiaCardDescription"

interface CordiaCardFooterProps extends HTMLAttributes<HTMLDivElement> {}

const CordiaCardFooter = forwardRef<HTMLDivElement, CordiaCardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mt-auto pt-4 border-t border-border", className)}
      {...props}
    />
  )
)
CordiaCardFooter.displayName = "CordiaCardFooter"

export {
  CordiaCard,
  CordiaCardHeader,
  CordiaCardKicker,
  CordiaCardIcon,
  CordiaCardTitle,
  CordiaCardDescription,
  CordiaCardFooter,
}