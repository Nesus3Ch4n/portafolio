"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon } from "lucide-react"
import { cn } from "@/lib/utils"

export function DarkModeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <button className="tesla-btn-ghost !p-2" aria-label="Toggle theme">
        <Sun className="h-5 w-5" />
      </button>
    )
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className={cn(
        "tesla-btn-ghost !p-2 relative overflow-hidden",
        "hover:scale-105 transition-transform duration-200"
      )}
      aria-label={theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
    >
      <span className={cn(
        "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
        theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
      )}>
        <Sun className="h-5 w-5" />
      </span>
      <span className={cn(
        "absolute inset-0 flex items-center justify-center transition-all duration-300 ease-in-out",
        theme === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"
      )}>
        <Moon className="h-5 w-5" />
      </span>
    </button>
  )
}