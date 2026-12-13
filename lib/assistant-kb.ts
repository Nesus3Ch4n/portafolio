export interface AssistantLink {
  label: string
  href: string
  external?: boolean
}

export interface AssistantAnswer {
  reply: string
  links?: AssistantLink[]
}

interface Intent {
  keywords: string[]
  answer: AssistantAnswer
}

export const assistantIntents: Intent[] = [
  {
    keywords: ["barena", "servetrack", "voleibol", "voley", "torneo", "fixture"],
    answer: {
      reply:
        "Barena (ServeTrack) es mi SaaS de torneos de voleibol playa: fixtures automáticos, resultados en tiempo real y rankings en vivo. Ya corrió 2 torneos en producción con 20+ usuarios concurrentes, 0 caídas y p95 <200ms.",
      links: [
        { label: "Ver demo en vivo", href: "https://barena-bar.vercel.app", external: true },
        { label: "Leer el caso de estudio", href: "#caso-destacado" },
      ],
    },
  },
  {
    keywords: ["tumismo", "questlife", "habito", "gamific", "racha", "streak"],
    answer: {
      reply:
        "TuMismo (QuestLife) es mi SaaS de autogestión gamificada: objetivos, hábitos y rachas con XP, niveles y tienda. Lo uso a diario desde hace 6+ meses (streak de 180+ días) — es mi propio dogfooding.",
      links: [{ label: "Ver demo en vivo", href: "https://tumismo.vercel.app", external: true }],
    },
  },
  {
    keywords: ["taller", "moto", "cordiasolve", "win32", "ocr"],
    answer: {
      reply:
        "El sistema de gestión para taller de motos lo hice como freelance bajo mi marca CordiaSolve: órdenes de trabajo, inventario, finanzas y facturación térmica. Entregado y en uso, 0 incidencias, con carga masiva por OCR y .exe standalone.",
    },
  },
  {
    keywords: ["gane", "supergiros", "sorteo", "loteria", "chontico", "pau", "paz y salvo", "paz_y_salvo"],
    answer: {
      reply:
        "En Gane SuperGiros desarrollé 3 sistemas en producción para su plataforma Portal PAU: generación de números para sorteos de TV (de 45 a 5 min), paz y salvos y actualización de datos con migración de 15k+ registros sin downtime.",
    },
  },
  {
    keywords: ["freelance", "contratar", "precio", "costo", "cotiz", "servicio", "proyecto nuevo", "trabajemos", "cliente"],
    answer: {
      reply:
        "Sí, tomo proyectos freelance: SaaS/MVP a medida, automatización de procesos y consultoría técnica. Cuéntame qué quieres lograr en el formulario y te respondo en menos de 48 horas.",
      links: [{ label: "Ir al formulario", href: "#contacto" }],
    },
  },
  {
    keywords: ["experiencia", "trabajo", "empleo", "trayectoria", "donde has trabajado", "carrera"],
    answer: {
      reply:
        "Soy full stack: SaaS personales en producción (Barena, TuMismo), freelance (taller de motos), aprendiz TI en Gane SuperGiros y auxiliar de investigación en la USC. Backend Python/FastAPI + frontend Next.js/React.",
      links: [{ label: "Ver experiencia completa", href: "#sobre-mi" }],
    },
  },
  {
    keywords: ["proyecto", "portafolio", "trabajo destacado", "que has hecho", "que sabes hacer"],
    answer: {
      reply:
        "Mi trabajo destacado: Barena (SaaS de torneos en vivo), TuMismo (SaaS gamificado), sistema para taller de motos y 3 sistemas en producción para Gane SuperGiros. Todo desplegado y en uso real.",
      links: [{ label: "Ver proyectos", href: "#proyectos" }],
    },
  },
  {
    keywords: ["stack", "tecnolog", "lenguaje", "framework", "herramienta", "python", "typescript", "react", "next", "fastapi", "supabase", "angular"],
    answer: {
      reply:
        "Mi día a día: Python + FastAPI en backend, Next.js + React + TypeScript en frontend, PostgreSQL/Supabase y Docker. También Angular, Oracle DB y un poco de Rust.",
      links: [{ label: "Ver stack completo", href: "#habilidades" }],
    },
  },
  {
    keywords: ["educacion", "estudio", "universidad", "titulo", "maestria", "sena", "talento", "ingles", "certific"],
    answer: {
      reply:
        "Ingeniero en Sistemas (USC), maestría en Gerencia de Proyectos en curso, full stack avanzado (Talento Tech) y técnico SENA. Certificaciones en inglés B2, coaching y ofimática.",
      links: [{ label: "Ver formación", href: "#educacion" }],
    },
  },
  {
    keywords: ["contacto", "email", "correo", "escrib", "whatsapp", "llamar", "telefono", "linkedin", "github", "redes"],
    answer: {
      reply:
        "La forma más rápida es el formulario de aquí abajo — respondo en menos de 48 horas. También estoy en GitHub y LinkedIn.",
      links: [
        { label: "Ir al formulario", href: "#contacto" },
        { label: "GitHub", href: "https://github.com/Nesus3Ch4n", external: true },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/", external: true },
      ],
    },
  },
  {
    keywords: [" cv", "curriculum", "hoja de vida", "resume", "descargar"],
    answer: {
      reply:
        "Aún no tengo el CV descargable aquí. Escríbeme por el formulario indicando que lo necesitas y te lo envío de inmediato.",
      links: [{ label: "Pedir CV", href: "#contacto" }],
    },
  },
  {
    keywords: ["quien eres", "quién eres", "presentate", "preséntate", "tu nombre", "a que te dedicas", "que haces"],
    answer: {
      reply:
        "Soy Jesus Felipe Cordoba, ingeniero en sistemas de Cali. Convierto procesos manuales en software que escala: SaaS en producción, automatizaciones que ahorran horas y sistemas que aguantan eventos en vivo.",
    },
  },
  {
    keywords: ["hola", "buenas", "hey", "alo", "buenos dias", "buenas tardes", "buenas noches", "que tal", "qué tal"],
    answer: {
      reply:
        "¡Hola! Soy el asistente de Jesus. Puedo contarte de su experiencia, proyectos, stack o cómo contratarlo. ¿Por dónde empezamos?",
    },
  },
  {
    keywords: ["gracias", "genial", "perfecto", "excelente", "buenisimo"],
    answer: {
      reply: "¡Con gusto! Si quieres profundizar en algo, pregúntame o escríbele directo a Jesus.",
      links: [{ label: "Contactar", href: "#contacto" }],
    },
  },
  {
    keywords: ["adios", "chao", "hasta luego", "nos vemos", "bye"],
    answer: {
      reply: "¡Nos vemos! Y si tienes un proyecto en mente, ya sabes dónde encontrarlo.",
      links: [{ label: "Trabajemos juntos", href: "#contacto" }],
    },
  },
]

export const assistantFallback: AssistantAnswer = {
  reply:
    "Mmm, de eso no tengo el dato exacto. Puedo contarte de su experiencia, proyectos (Barena, TuMismo, taller, Gane), stack, formación o cómo contratarlo. ¿Te sirve alguno?",
}

export const assistantChips = [
  "¿En qué trabajas?",
  "Háblame de Barena",
  "¿Haces freelance?",
  "¿Cómo te contacto?",
]

export function normalizeInput(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function findAnswer(input: string): AssistantAnswer {
  const text = ` ${normalizeInput(input)} `;
  for (const intent of assistantIntents) {
    if (intent.keywords.some((k) => text.includes(normalizeInput(k)))) {
      return intent.answer;
    }
  }
  return assistantFallback;
}
