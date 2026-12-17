// Base de conocimiento del asistente virtual.
// REGLA DE PRIVACIDAD: este archivo NUNCA debe contener emails, teléfonos,
// documentos de identidad ni direcciones. El contacto siempre es vía formulario.
// Verificado por `npm run check:kb`.

export interface AssistantLink {
  label: string
  href: string
  external?: boolean
}

export interface AssistantAnswer {
  reply: string
  links?: AssistantLink[]
  source?: string
}

interface Intent {
  keywords: string[]
  source: string
  answer: Omit<AssistantAnswer, "source">
}

export interface Passage {
  id: string
  title: string
  text: string
  tags: string[]
  link?: { label: string; href: string; external?: boolean }
  restricted?: boolean
}

// ---------- Intenciones curadas (respuestas directas) ----------

export const assistantIntents: Intent[] = [
  {
    keywords: ["barena", "servetrack", "voleibol", "voley", "torneo", "fixture", "serve track"],
    source: "Proyecto Barena",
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
    keywords: ["tumismo", "questlife", "habito", "gamific", "racha", "streak", "quest life"],
    source: "Proyecto TuMismo",
    answer: {
      reply:
        "TuMismo (QuestLife) es mi SaaS de autogestión gamificada: objetivos, hábitos y rachas con XP, niveles y tienda. Lo uso a diario desde hace 6+ meses (streak de 180+ días) — es mi propio dogfooding.",
      links: [{ label: "Ver demo en vivo", href: "https://tumismo.vercel.app", external: true }],
    },
  },
  {
    keywords: ["taller", "moto", "motocicleta", "cordiasolve", "win32", "ocr"],
    source: "Proyecto Taller de Motos",
    answer: {
      reply:
        "El sistema de gestión para taller de motos lo hice como freelance bajo mi marca CordiaSolve: órdenes de trabajo, inventario, finanzas y facturación térmica. Entregado y en uso, 0 incidencias, con carga masiva por OCR y .exe standalone.",
    },
  },
  {
    keywords: ["gane", "supergiros", "sorteo", "loteria", "chontico", "pau", "paz y salvo", "valle"],
    source: "Experiencia Gane SuperGiros",
    answer: {
      reply:
        "En Gane SuperGiros desarrollé 3 sistemas en producción para su plataforma Portal PAU: generación de números para sorteos de TV (de 45 a 5 min), paz y salvos y actualización de datos con migración de 15k+ registros sin downtime.",
    },
  },
  {
    keywords: ["freelance", "contratar", "precio", "costo", "cuesta", "cobras", "tarifa", "presupuesto", "cotiz", "servicio", "cliente", "proyecto nuevo", "trabajemos"],
    source: "Servicios",
    answer: {
      reply:
        "Sí, tomo proyectos freelance: SaaS/MVP a medida, automatización de procesos y consultoría técnica. Cuéntame qué quieres lograr en el formulario y te respondo en menos de 48 horas.",
      links: [{ label: "Ir al formulario", href: "#contacto" }],
    },
  },
  {
    keywords: ["experiencia", "trabajo", "empleo", "trayectoria", "donde has trabajado", "carrera", "laboral"],
    source: "Experiencia",
    answer: {
      reply:
        "Soy full stack: SaaS personales en producción (Barena, TuMismo), freelance (taller de motos), aprendiz TI en Gane SuperGiros y auxiliar de investigación en la USC. Backend Python/FastAPI + frontend Next.js/React.",
      links: [{ label: "Ver experiencia completa", href: "#sobre-mi" }],
    },
  },
  {
    keywords: ["proyecto", "portafolio", "trabajo destacado", "que has hecho", "que sabes hacer", "muestras"],
    source: "Proyectos",
    answer: {
      reply:
        "Mi trabajo destacado: Barena (SaaS de torneos en vivo), TuMismo (SaaS gamificado), sistema para taller de motos y 3 sistemas en producción para Gane SuperGiros. Todo desplegado y en uso real.",
      links: [{ label: "Ver proyectos", href: "#proyectos" }],
    },
  },
  {
    keywords: ["stack", "tecnolog", "lenguaje", "framework", "herramienta", "python", "typescript", "react", "next", "fastapi", "supabase", "angular", "docker", "postgres"],
    source: "Stack",
    answer: {
      reply:
        "Mi día a día: Python + FastAPI en backend, Next.js + React + TypeScript en frontend, PostgreSQL/Supabase y Docker. También Angular, Oracle DB y un poco de Rust.",
      links: [{ label: "Ver stack completo", href: "#habilidades" }],
    },
  },
  {
    keywords: ["educacion", "estudio", "universidad", "titulo", "maestria", "sena", "talento", "ingles", "certific", "formacion", "carrera universitaria"],
    source: "Formación",
    answer: {
      reply:
        "Ingeniero en Sistemas (USC), maestría en Gerencia de Proyectos en curso, full stack avanzado (Talento Tech) y técnico SENA. Certificaciones en inglés B2, coaching y ofimática.",
      links: [{ label: "Ver formación", href: "#educacion" }],
    },
  },
  {
    keywords: ["contacto", "email", "correo", "escrib", "whatsapp", "llamar", "telefono", "celular", "linkedin", "github", "redes"],
    source: "Contacto",
    answer: {
      reply:
        "Puedes escribirme por el formulario de aquí abajo o al correo directo que está en el inicio y en contacto — respondo en menos de 48 horas. También estoy en GitHub y LinkedIn.",
      links: [
        { label: "Ir al formulario", href: "#contacto" },
        { label: "GitHub", href: "https://github.com/Nesus3Ch4n", external: true },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/jesus-felipe-cordoba-echandia-a5160723b/", external: true },
      ],
    },
  },
  {
    keywords: ["cv", "curriculum", "hoja de vida", "resume", "descargar"],
    source: "Contacto",
    answer: {
      reply:
        "Aún no tengo el CV descargable aquí. Escríbeme por el formulario indicando que lo necesitas y te lo envío de inmediato.",
      links: [{ label: "Pedir CV", href: "#contacto" }],
    },
  },
  {
    keywords: ["quien eres", "presenta", "tu nombre", "a que te dedicas", "que haces", "dedicas"],
    source: "Presentación",
    answer: {
      reply:
        "Soy Jesus Felipe Cordoba, ingeniero en sistemas de Cali. Tengo experiencia en desarrollo full stack, backend, bases de datos, cloud y automatización de procesos: convierto necesidades del negocio en software que escala.",
    },
  },
  {
    keywords: ["hola", "buenas", "hey", "buenos dias", "buenas tardes", "buenas noches", "que tal"],
    source: "Saludo",
    answer: {
      reply:
        "¡Hola, qué más, manito! Soy Cordy, el clon virtual de Jesus. Sé todo de su experiencia, proyectos y stack. ¿Por dónde empezamos?",
    },
  },
  {
    keywords: ["gracias", "genial", "perfecto", "excelente", "buenisimo", "grax"],
    source: "Despedida",
    answer: {
      reply: "¡Con gusto! Si quieres profundizar en algo, pregúntame o escríbele directo a Jesus.",
      links: [{ label: "Contactar", href: "#contacto" }],
    },
  },
  {
    keywords: ["adios", "chao", "hasta luego", "nos vemos", "bye", "me voy"],
    source: "Despedida",
    answer: {
      reply: "¡Nos vemos! Y si tienes un proyecto en mente, ya sabes dónde encontrarlo.",
      links: [{ label: "Trabajemos juntos", href: "#contacto" }],
    },
  },
]

// ---------- Pasajes recuperables (mini-RAG por scoring) ----------
// Fragmentos del contenido real del portafolio. Si ninguna intención
// gana, se devuelve el pasaje con mejor puntaje + su fuente.

export const assistantPassages: Passage[] = [
  {
    id: "barena-decisiones",
    title: "Barena · decisiones",
    restricted: true,
    text: "Backend modular por dominios en un solo servicio (no microservicios para un equipo de una persona). Seguridad a nivel de fila en base de datos en vez de una base por torneo. Rankings en vivo con actualización incremental (p95 <200ms) en vez de sockets, suficiente para ~20 concurrentes.",
    tags: ["arquitectura", "backend", "decision", "monolito", "microservicios", "rls", "seguridad", "tradeoff", "escalabilidad"],
  },
  {
    id: "barena-resultados",
    title: "Barena · resultados",
    text: "2 torneos en producción, más de 20 usuarios concurrentes por torneo, cero caídas, latencia p95 menor a 200ms, 13 migraciones de base de datos sin downtime y responsive validado en móviles.",
    tags: ["resultado", "metrica", "produccion", "uptime", "latencia", "migracion", "torneo", "downtime"],
    link: { label: "Ver demo", href: "https://barena-bar.vercel.app", external: true },
  },
  {
    id: "barena-cambio",
    title: "Barena · qué haría distinto",
    text: "Con torneos de más de 200 equipos usaría trabajos en segundo plano para los fixtures, tests automatizados de seguridad y observabilidad con Sentry desde el día uno.",
    tags: ["mejora", "futuro", "observabilidad", "sentry", "jobs", "aprendizaje"],
  },
  {
    id: "tumismo-detalle",
    title: "TuMismo · detalle",
    text: "Objetivos, hábitos y tareas con XP, niveles, oro, rachas, leaderboard y tienda. Notificaciones idempotentes, webhooks de Discord, CI/CD con pipelines y monitoreo con Sentry. Deploy a producción en menos de 3 minutos y cero regresiones en 6 meses.",
    tags: ["gamificacion", "habitos", "xp", "discord", "cicd", "sentry", "deploy", "producto"],
    link: { label: "Ver demo", href: "https://tumismo.vercel.app", external: true },
  },
  {
    id: "taller-detalle",
    title: "Taller de motos · detalle",
    text: "Órdenes de trabajo, inventario, vehículos, proveedores, finanzas, caja y facturación con impresión térmica directa. Catálogo de más de 2000 items cargado con OCR (85% menos carga manual) y distribución como ejecutable standalone de 45MB sin dependencias.",
    tags: ["freelance", "inventario", "ocr", "facturacion", "sqlite", "desktop", "entregado"],
  },
  {
    id: "gane-numeros",
    title: "Gane · números aleatorios",
    text: "Sistema que automatiza la generación de números para sorteos televisivos (Chontico y Lotería del Valle): el tiempo de preparación pasó de 45 a 5 minutos (90% menos), con trazabilidad completa, panel con roles y bitácora inmutable. En uso en TV en vivo.",
    tags: ["sorteo", "tv", "automatizacion", "trazabilidad", "rbac", "produccion", "ahorro", "tiempo"],
  },
  {
    id: "gane-pau",
    title: "Gane · Portal PAU",
    text: "Validación de paz y salvos con autenticación JWT y notificaciones por email (la gestión de HR pasó de horas a minutos) y módulo de actualización de datos de empleados con auditoría, reportes Excel y migración de más de 15000 registros sin downtime.",
    tags: ["rrhh", "empleados", "auditoria", "excel", "migracion", "jwt", "produccion", "portal"],
  },
  {
    id: "stack-detalle",
    title: "Stack · detalle",
    text: "Lenguajes: JavaScript, TypeScript, Python, PHP y Rust. Frontend: Next.js, React, Vue, Angular y Tailwind. Backend: FastAPI, Node con Express y Spring Boot. Datos: PostgreSQL, Supabase, MongoDB, MySQL y Oracle. DevOps: Docker, Kubernetes, AWS, Terraform y GitHub Actions.",
    tags: ["lenguaje", "framework", "base de datos", "devops", "cloud", "herramienta"],
    link: { label: "Ver stack", href: "#habilidades" },
  },
  {
    id: "bio",
    title: "Presentación",
    text: "Jesus Felipe Cordoba Echandia, ingeniero en sistemas de Cali, Colombia. Experiencia en desarrollo full stack, backend, bases de datos, cloud y automatización de procesos. Actualmente cursa maestría en Gerencia de Proyectos.",
    tags: ["quien", "nombre", "cali", "colombia", "perfil", "biografia"],
  },
  {
    id: "contacto-politica",
    title: "Cómo contactar",
    text: "El correo directo y el formulario están visibles en el inicio y en la sección de contacto de esta página (responde en menos de 48 horas). También tiene GitHub y LinkedIn públicos. No comparte teléfono ni WhatsApp.",
    tags: ["contactar", "formulario", "email", "telefono", "whatsapp", "correo", "llamar"],
    link: { label: "Ir al formulario", href: "#contacto" },
  },
]

export const assistantFallback: AssistantAnswer = {
  reply:
    "Mmm, eso sí no me lo sé. Pero de su experiencia, proyectos (Barena, TuMismo, taller, Gane), stack, formación o cómo contratarlo te cuento todo. ¿Por dónde empezamos?",
  source: "Sugerencia",
}

const RESTRICTED_PATTERNS = [
  "rls",
  "row level",
  "nivel de fila",
  "microservicio",
  "monolito",
  "alembic",
  "migracion",
  "arquitectura",
  "infraestructura",
  "websocket",
  "polling",
  "indice compuesto",
  "trigger sql",
  "sharding",
];

const TERMS = ["manito", "bro", "panita"] as const;

function pickTerm(seed: string): string {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  return TERMS[h % TERMS.length];
}

/** Desvío con trato cercano: rota manito/bro/panita según el mensaje. */
export function restrictedDeflectionFor(input: string): AssistantAnswer {
  const term = pickTerm(normalize(input));
  return {
    reply: `Uy, esa ya es información interna, ${term}: ni yo la suelto por aquí. Cuéntame qué quieres lograr en el formulario y Jesus te responde en persona. ¿Qué tienes en mente?`,
    links: [{ label: "Ir al formulario", href: "#contacto" }],
    source: "Contacto",
  };
}

function isRestricted(cleanText: string): boolean {
  return RESTRICTED_PATTERNS.some((p) => cleanText.includes(p));
}

export const assistantChips = [
  "¿En qué trabajas?",
  "Háblame de Barena",
  "¿Haces freelance?",
  "¿Cómo te contacto?",
]

export const greeting: { text: string } = (() => {
  const hola = assistantIntents.find((i) =>
    i.keywords.some((k) => normalize(k) === "hola")
  );
  return { text: hola ? hola.answer.reply : "¡Hola! ¿En qué te ayudo?" };
})();

// ---------- Motor de retrieval ----------

const STOPWORDS = new Set(
  "de la el en y a los del se las por un para con no una su al lo como mas pero sus le ya o este esta son porque esta entre cuando muy sin sobre tambien me hasta hay donde quien desde todo nos durante todos uno les ni contra otros ese eso ante ellos esto mi antes e sido puede hace hizo cada cual cuales tanto tan tras cual cualidad que qué cuál cuáles quién quiénes cómo cuándo dónde por qué cual es son fue eran han hay estoy estás está estamos están tengo tiene tienen puedo puede puedes pueden quiero quiere quieres hago hace hacen dime cuentame cuenta habla hablame explica".split(" ")
)

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[^a-z0-9ñ]+/i)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
}

function commonPrefix(a: string, b: string): number {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  return i;
}

/** Coincidencia exacta, o por raíz (≥4 letras) para conjugaciones: estudio/estudiaste, trabajo/trabajas. */
function fuzzyMatch(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length < 4 || b.length < 4) return false;
  return commonPrefix(a, b) >= 4;
}

function overlapScore(inputTokens: string[], phraseTokens: string[]): number {
  let hits = 0;
  for (const pt of phraseTokens) {
    if (inputTokens.some((it) => fuzzyMatch(it, pt))) hits++;
  }
  return hits;
}

interface ScoredAnswer extends AssistantAnswer {
  score: number;
}

function scoreIntent(input: string, inputTokens: string[], intent: Intent): number {
  let best = 0;
  for (const kw of intent.keywords) {
    const normKw = normalize(kw);
    const kwTokens = tokenize(kw);
    if (kwTokens.length === 0) continue;
    let score = overlapScore(inputTokens, kwTokens);
    if (score > 0) {
      score += 1; // bonus por haber tocado la intención
      if (input.includes(normKw)) score += 2; // bonus por frase exacta
    }
    if (score > best) best = score;
  }
  return best;
}

function scorePassage(inputTokens: string[], p: Passage): number {
  const tagTokens = p.tags.flatMap((t) => tokenize(t));
  const titleTokens = tokenize(p.title);
  const textTokens = tokenize(p.text);
  let score = 0;
  for (const it of inputTokens) {
    if (tagTokens.some((t) => fuzzyMatch(it, t))) score += 3;
    else if (titleTokens.some((t) => fuzzyMatch(it, t))) score += 2;
    else if (textTokens.some((t) => fuzzyMatch(it, t))) score += 1;
  }
  return score;
}

export interface FoundAnswer {
  answer: AssistantAnswer;
  via: "local";
}

export function findAnswer(input: string): FoundAnswer {
  const clean = normalize(input);
  const tokens = tokenize(input);
  if (tokens.length === 0) {
    return { answer: assistantFallback, via: "local" };
  }

  // 0) Temas restringidos (detalles internos): derivar al formulario, sin ventilar nada.
  if (isRestricted(clean)) {
    return { answer: restrictedDeflectionFor(clean), via: "local" };
  }

  let bestIntent: Intent | null = null;
  let bestIntentScore = 0;
  for (const intent of assistantIntents) {
    const s = scoreIntent(clean, tokens, intent);
    if (s > bestIntentScore) {
      bestIntentScore = s;
      bestIntent = intent;
    }
  }
  if (bestIntent && bestIntentScore >= 2) {
    return {
      answer: { reply: bestIntent.answer.reply, links: bestIntent.answer.links, source: bestIntent.source },
      via: "local",
    };
  }

  let bestPassage: Passage | null = null;
  let bestPassageScore = 0;
  for (const p of assistantPassages) {
    const s = scorePassage(tokens, p);
    if (s > bestPassageScore) {
      bestPassageScore = s;
      bestPassage = p;
    }
  }
  if (bestPassage && bestPassageScore >= 3) {
    // Pasaje restringido: no entregar su contenido, derivar al formulario.
    if (bestPassage.restricted) {
      return { answer: restrictedDeflectionFor(clean), via: "local" };
    }
    return {
      answer: {
        reply: bestPassage.text,
        links: bestPassage.link ? [bestPassage.link] : undefined,
        source: bestPassage.title,
      },
      via: "local",
    };
  }

  return { answer: assistantFallback, via: "local" };
}

/** Prompt de sistema para el modo LLM (v2): misma fuente de verdad. */
export function buildSystemPrompt(): string {
  const lines = assistantIntents.map(
    (i) => `- [${i.source}] ${i.answer.reply}`
  );
  const passages = assistantPassages
    .filter((p) => !p.restricted)
    .map((p) => `- [${p.title}] ${p.text}`);
  return [
    "Te llamas Cordy, el clon virtual de Jesus Felipe Cordoba.",
    "Personalidad: parcero caleño leve y profesional. Cálido, directo, con un toque de chispa: un manito/bro/panita ocasional (rotando, máximo uno por respuesta), un '¡Hola, qué más!' al saludar o un '¡De una!' esporádico. Sin exagerar, cero emojis.",
    "Hablas en primera persona al presentarte; de Jesus hablas en tercera persona.",
    "Responde SIEMPRE en español, en máximo 80 palabras, con una idea completa y cerrada: mejor una respuesta corta y terminada que una larga cortada.",
    "PROHIBIDO usar formato Markdown: texto plano, sin **negritas**, sin # títulos, sin listas con guiones y sin enlaces markdown.",
    "Si preguntan por decisiones internas de arquitectura (RLS, migraciones, patrones internos, infraestructura, websockets, observabilidad, escalado): NUNCA expliques detalles. Dilo con buena onda, estilo parcero (puedes decirle manito, bro o panita), que esa info interna la conversa Jesus directamente, y dirige amablemente al formulario de contacto.",
    "Si preguntan cómo contactarlo, dirige SIEMPRE al formulario de contacto (#contacto).",
    "NUNCA inventes correos, teléfonos, documentos ni direcciones: no existen en tu contexto.",
    "Si la pregunta sale del contexto, dilo con naturalidad y sugiere experiencia, proyectos, stack, formación o contacto.",
    "",
    "CONTEXTO VERIFICADO:",
    ...lines,
    ...passages,
  ].join("\n");
}
