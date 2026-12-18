"use client"

import { HTMLAttributes, forwardRef } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-normal transition-all duration-150 border",
  {
    variants: {
      variant: {
        default: "bg-transparent border-border text-graphite hover:bg-muted hover:border-pale-silver",
        primary: "bg-primary/10 text-primary border-primary/20 hover:bg-primary/20",
        secondary: "bg-muted text-graphite border-transparent hover:border-pale-silver",
        outline: "bg-transparent border-pale-silver text-graphite hover:bg-muted",
      },
      size: {
        sm: "px-2 py-0.5 text-[11px]",
        default: "px-3 py-1 text-xs",
        lg: "px-4 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface TeslaBadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const TeslaBadge = forwardRef<HTMLDivElement, TeslaBadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div ref={ref} className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
)
TeslaBadge.displayName = "TeslaBadge"

export { TeslaBadge, badgeVariants }
