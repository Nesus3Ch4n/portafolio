"use client"

import { ButtonHTMLAttributes, forwardRef } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 ease-out " +
  "focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "disabled:opacity-50 disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary: "bg-primary text-white text-button px-5 py-2.5 rounded-[var(--radius-md)] " +
                 "hover:bg-primary-hover hover:shadow-tesla-hover min-h-[44px]",
        secondary: "bg-transparent text-foreground text-button px-5 py-2.5 rounded-[var(--radius-md)] " +
                   "border border-border hover:bg-muted hover:border-pale-silver min-h-[44px]",
        ghost: "bg-transparent text-foreground text-button px-4 py-2 rounded-[var(--radius-md)] " +
               "hover:bg-muted min-h-[40px]",
        destructive: "bg-destructive text-destructive-foreground text-button px-5 py-2.5 rounded-[var(--radius-md)] " +
                     "hover:opacity-90 hover:shadow-tesla-hover min-h-[44px]",
      },
      size: {
        sm: "text-caption px-3 py-1.5 min-h-[36px]",
        default: "text-button px-5 py-2.5 min-h-[44px]",
        lg: "text-body px-6 py-3 min-h-[48px]",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
      fullWidth: false,
    },
  }
)

export interface TeslaButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const TeslaButton = forwardRef<HTMLButtonElement, TeslaButtonProps>(
  ({ className, variant, size, fullWidth, loading, leftIcon, rightIcon, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, fullWidth }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Cargando...</span>
          </>
        ) : (
          <>
            {leftIcon && <span className="flex-shrink-0" aria-hidden="true">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="flex-shrink-0" aria-hidden="true">{rightIcon}</span>}
          </>
        )}
      </button>
    )
  }
)

TeslaButton.displayName = "TeslaButton"

export { TeslaButton, buttonVariants }