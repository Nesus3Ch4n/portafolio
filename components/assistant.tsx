"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUp, Bot, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  assistantChips,
  findAnswer,
  type AssistantAnswer,
} from "@/lib/assistant-kb"

interface Message {
  id: number
  from: "bot" | "user"
  text: string
  links?: AssistantAnswer["links"]
  via?: "ia" | "local"
  source?: string
}

let messageId = 0
const nextId = () => ++messageId

const GREETING: Message = {
  id: 0,
  from: "bot",
  text: "¡Hola! Soy el asistente virtual de Jesus. Pregúntame por su experiencia, proyectos, stack o cómo contratarlo.",
};

export function AssistantWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([GREETING])
  const [input, setInput] = useState("")
  const [typing, setTyping] = useState(false)
  const [chipsVisible, setChipsVisible] = useState(true)
  const listRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, typing, open])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return
    setChipsVisible(false)
    setMessages((prev) => [...prev, { id: nextId(), from: "user", text }])
    setInput("")
    setTyping(true)
    void respond(text)
  }

  const respond = async (text: string) => {
    // 1) Intentar IA del servidor (solo funciona si hay API key configurada)
    const ctrl = new AbortController()
    const timeout = setTimeout(() => ctrl.abort(), 9000)
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text.slice(0, 500) }),
        signal: ctrl.signal,
      })
      clearTimeout(timeout)
      if (res.ok) {
        const data = await res.json()
        if (data && typeof data.reply === "string" && data.reply.trim()) {
          setMessages((prev) => [
            ...prev,
            { id: nextId(), from: "bot", text: data.reply.trim().slice(0, 900), via: "ia" as const },
          ])
          setTyping(false)
          return
        }
      }
      throw new Error("fallback-local")
    } catch {
      clearTimeout(timeout)
    }

    // 2) Fallback local (siempre disponible, sin costo)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const found = findAnswer(text)
      setMessages((prev) => [
        ...prev,
        { id: nextId(), from: "bot", text: found.answer.reply, links: found.answer.links, via: found.via, source: found.answer.source },
      ])
      setTyping(false)
    }, 550)
  }

  const sendChip = (chip: string) => send(chip)

  return (
    <>
      {/* Botón flotante */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir asistente virtual"
          className="fixed z-[60] right-4 bottom-28 lg:right-6 lg:bottom-8 flex items-center gap-2 bg-primary text-white font-medium text-sm pl-4 pr-5 py-3 rounded-full shadow-[0_8px_30px_rgba(62,106,225,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95"
        >
          <Bot className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">Pregúntale a mi clon</span>
          <span className="sm:hidden">Asistente</span>
        </button>
      )}

      {/* Panel del chat */}
      {open && (
        <div
          role="dialog"
          aria-label="Asistente virtual"
          className="fixed z-[60] right-4 left-4 bottom-28 sm:left-auto sm:w-[380px] sm:right-6 lg:bottom-8 flex flex-col overflow-hidden bg-card border border-border rounded-none shadow-[0_20px_60px_rgba(0,0,0,0.25)] h-[520px] max-h-[70dvh]"
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
            <div className="h-9 w-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <Bot className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-sm text-foreground leading-tight">Asistente de Jesus</p>
              <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                En línea · responde al instante
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="p-1.5 rounded-none text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mensajes */}
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-live="polite">
            {messages.map((m) =>
              m.from === "bot" ? (
                <div key={m.id} className="flex justify-start">
                  <div className="max-w-[85%] bg-muted text-foreground text-sm leading-relaxed px-3 py-2.5 rounded-none">
                    <p>{m.text}</p>
                    {m.via === "ia" ? (
                      <p className="text-[10px] text-muted-foreground mt-1.5">Generada con IA · verifica datos clave</p>
                    ) : m.source ? (
                      <p className="text-[10px] text-muted-foreground mt-1.5">Fuente: {m.source}</p>
                    ) : null}
                    {m.links && m.links.length > 0 && (
                      <span className="flex flex-wrap gap-1.5 mt-2">
                        {m.links.map((l) =>
                          l.external ? (
                            <a
                              key={l.label}
                              href={l.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[11px] font-medium text-primary border border-primary/30 rounded-full px-2.5 py-1 hover:bg-primary/10 transition-colors"
                            >
                              {l.label}
                            </a>
                          ) : (
                            <Link
                              key={l.label}
                              href={l.href}
                              onClick={() => setOpen(false)}
                              className="text-[11px] font-medium text-primary border border-primary/30 rounded-full px-2.5 py-1 hover:bg-primary/10 transition-colors"
                            >
                              {l.label}
                            </Link>
                          )
                        )}
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div key={m.id} className="flex justify-end">
                  <div className="max-w-[85%] bg-primary text-white text-sm leading-relaxed px-3 py-2.5 rounded-none">
                    {m.text}
                  </div>
                </div>
              )
            )}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-muted px-3 py-2.5 rounded-none" aria-label="Escribiendo">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 rounded-full bg-muted-foreground animate-bounce"
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Chips de sugerencia */}
          {chipsVisible && messages.length <= 1 && (
            <div className="flex gap-1.5 px-4 pb-2 overflow-x-auto scrollbar-hide">
              {assistantChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendChip(chip)}
                  className="flex-shrink-0 text-xs text-primary border border-primary/30 rounded-full px-3 py-1.5 hover:bg-primary/10 transition-colors whitespace-nowrap"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            className="flex items-center gap-2 p-3 border-t border-border bg-card"
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta algo..."
              aria-label="Escribe tu pregunta"
              className="flex-1 min-w-0 bg-background border border-input rounded-none px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Enviar mensaje"
              className="p-2.5 bg-primary text-white rounded-none transition-all hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
