"use client"

import { HTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

interface TeslaCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined"
  padding?: "none" | "sm" | "default" | "lg"
  hover?: boolean
}

const TeslaCard = forwardRef<HTMLDivElement, TeslaCardProps>(
  ({ className, variant = "default", padding = "default", hover = true, children, ...props }, ref) => {
    const baseStyles = "transition-all duration-200 ease-out"

    const variantStyles = {
      default: "bg-card border border-border rounded-[var(--radius-md)]",
      elevated: "bg-card border-none rounded-[var(--radius-lg)] shadow-tesla",
      outlined: "bg-transparent border-2 border-border rounded-[var(--radius-md)]",
    }

    const paddingStyles = {
      none: "",
      sm: "p-4",
      default: "p-[var(--card-padding)]",
      lg: "p-8",
    }

    const hoverStyles = hover
      ? "hover:border-pale-silver hover:shadow-tesla-hover"
      : ""

    return (
      <div
        ref={ref}
        className={cn(baseStyles, variantStyles[variant], paddingStyles[padding], hoverStyles, className)}
        {...props}
      >
        {children}
      </div>
    )
  }
)

TeslaCard.displayName = "TeslaCard"

interface TeslaCardHeaderProps extends HTMLAttributes<HTMLDivElement> {}

const TeslaCardHeader = forwardRef<HTMLDivElement, TeslaCardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mb-4", className)}
      {...props}
    />
  )
)
TeslaCardHeader.displayName = "TeslaCardHeader"

interface TeslaCardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}

const TeslaCardTitle = forwardRef<HTMLHeadingElement, TeslaCardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("tesla-title-lg", className)}
      {...props}
    />
  )
)
TeslaCardTitle.displayName = "TeslaCardTitle"

interface TeslaCardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

const TeslaCardDescription = forwardRef<HTMLParagraphElement, TeslaCardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn("tesla-body-sm text-muted-foreground mt-1", className)}
      {...props}
    />
  )
)
TeslaCardDescription.displayName = "TeslaCardDescription"

interface TeslaCardContentProps extends HTMLAttributes<HTMLDivElement> {}

const TeslaCardContent = forwardRef<HTMLDivElement, TeslaCardContentProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(className)}
      {...props}
    />
  )
)
TeslaCardContent.displayName = "TeslaCardContent"

interface TeslaCardFooterProps extends HTMLAttributes<HTMLDivElement> {}

const TeslaCardFooter = forwardRef<HTMLDivElement, TeslaCardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mt-4 pt-4 border-t border-border flex items-center gap-3", className)}
      {...props}
    />
  )
)
TeslaCardFooter.displayName = "TeslaCardFooter"

export {
  TeslaCard,
  TeslaCardHeader,
  TeslaCardTitle,
  TeslaCardDescription,
  TeslaCardContent,
  TeslaCardFooter,
}