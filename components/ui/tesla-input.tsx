"use client"

import { InputHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react"
import { cn } from "@/lib/utils"

interface TeslaInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

const TeslaInput = forwardRef<HTMLInputElement, TeslaInputProps>(
  ({ className, label, error, helperText, leftIcon, rightIcon, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-")

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="tesla-label block mb-2">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              "tesla-input",
              leftIcon && "pl-12",
              rightIcon && "pr-12",
              error && "border-destructive focus:ring-destructive focus:border-destructive",
              className
            )}
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none">
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <p id={`${inputId}-error`} className="tesla-caption text-destructive mt-1.5" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="tesla-caption text-muted-foreground mt-1.5">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

TeslaInput.displayName = "TeslaInput"

interface TeslaTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  helperText?: string
}

const TeslaTextarea = forwardRef<HTMLTextAreaElement, TeslaTextareaProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-")

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={textareaId} className="tesla-label block mb-2">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          className={cn(
            "tesla-textarea",
            error && "border-destructive focus:ring-destructive focus:border-destructive",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${textareaId}-error`} className="tesla-caption text-destructive mt-1.5" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className="tesla-caption text-muted-foreground mt-1.5">
            {helperText}
          </p>
        )}
      </div>
    )
  }
)

TeslaTextarea.displayName = "TeslaTextarea"

export { TeslaInput, TeslaTextarea }