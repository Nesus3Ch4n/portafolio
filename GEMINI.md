# Instrucciones para el Agente

> Crea un archivo CLAUDE.md, AGENTS.md y GEMINI.md con todo el contenido de este prompt, crea el sistema de carpetas y la estructura indicada más abajo para preparar el workspace y asegúrate de que los archivos CLAUDE.md, AGENTS.md y GEMINI.md estén siempre iguales, así que si haces un cambio o registras un aprendizaje en uno de estos tres archivos, deberás replicarlo en los demás para que el sistema cargue en cualquier entorno de IA agéntica.

## Aprendizajes del Agente (Mejora Continua)

> **INSTRUCCIÓN CRÍTICA — LEER PRIMERO:** Esta sección es tu memoria persistente de mejora continua. **Con cada ciclo de ejecución** (al completar una tarea, resolver un error, descubrir un patrón, o ajustar un flujo) **y con cada actualización de cualquier Markdown** (directivas, CLAUDE.md, AGENTS.md, GEMINI.md, READMEs de scripts), **debes agregar aquí un aprendizaje nuevo** si surgió algo no trivial. El objetivo es que este archivo se vuelva más útil y preciso con el tiempo, acumulando conocimiento del proyecto que no se pierde entre sesiones.
>
> **Qué registrar:** restricciones de APIs descubiertas, rate limits reales, patrones que funcionan, errores que se repiten, decisiones de diseño tomadas con el usuario, supuestos que resultaron falsos, atajos útiles, gotchas del entorno.
>
> **Qué NO registrar:** detalles efímeros de una sola tarea, información ya documentada en la directiva correspondiente, cosas triviales derivables del código.
>
> **Formato de cada aprendizaje:**
> ```
> - **YYYY-MM-DD — [Tema corto]:** Descripción del aprendizaje en 1-3 líneas. **Por qué importa:** consecuencia práctica o cómo aplicarlo en el futuro.
> ```
>
> **Higiene:** si un aprendizaje queda obsoleto o se contradice con otro más reciente, actualízalo o elimínalo en vez de acumular ruido. Mantén la lista ordenada por fecha (más recientes arriba). Si superas ~25 entradas, consolida las más antiguas o promovélas a la directiva que corresponda.

### Registro de aprendizajes

- **2026-12-17 — Portafolio apto para filtros IA + contenido cronológico:** Reordenadas experiencia, formación, certificaciones y proyectos de más antiguo a más reciente; resúmenes de 1–2 líneas con "Ver más" en modal compartido (`components/ui/modal.tsx`); hero generalizado a Ingeniero en Sistemas (Cali, 25 años, Presencial·Híbrido·Remoto, email); "Caso destacado" a 60px y Blog eliminado (tenía enlaces rotos y botón "En construccion"). Datos públicos centralizados en `lib/profile.ts` (fuera de `contact.tsx` y la KB para que `check:kb` siga pasando); se corrigió el render literal de `**` en descripciones de proyectos y el `justify-center` del hero que en móvil escondía el inicio tras el header fijo. **Por qué importa:** Un reclutador o una IA que filtra hojas de vida ve consistencia temporal y lectura escaneable en 2 líneas; publicar el email desde `profile.ts` no rompe el guard de privacidad del asistente.
- **2026-12-13 — Formulario real (email + Telegram):** Antes era simulado (éxito falso). Ahora `/api/contact` valida en servidor (`lib/contact.ts`), honeypot con éxito falso a bots, rate-limit, y abanica a Resend y/o Telegram según env vars; sin canales configurados responde 501 honesto con fallback a LinkedIn. WhatsApp descartado (requiere Business API/templates/costo; atajos no oficiales arriesgan baneo). Tests `npm run test:contact` (9 casos). **Por qué importa:** Nunca fingir un envío; el formulario degrada con honestidad y cada canal es opcional por env var.
- **2026-12-13 — Personalidad del asistente (Cordy):** Nombre + voz parcera caleña leve con trato rotativo (manito/bro/panita según el mensaje, determinista para que sea testeable) definida en UN solo lugar (system prompt para LLM + textos curados de la KB), header del widget con el nombre y saludo único desde `greeting` (fuente única, no duplicar strings). Se excluyeron "mi amor"/"corazón": demasiado íntimos para reclutadores y clientes que no lo conocen. **Por qué importa:** La personalidad vive en datos, no en código disperso; cambiar el tono es editar un texto, y el modo local y el LLM suenan igual.
- **2026-12-13 — Deploys BLOCKED en Vercel Hobby:** Los pushes a repos privados en equipo Hobby se bloquean con `TEAM_ACCESS_REQUIRED` ("commit author doesn't have permission... Hobby doesn't support collaboration for private repos"), aunque seas owner: compara la identidad Git del commit contra miembros del equipo. Se diagnostica con VERCEL_GET_DEPLOYMENTS (errorMessage + seatBlock). Fix gratis: volver el repo público (era público antes) o redeploy manual; transferir el proyecto pedía Pro. **Por qué importa:** Sin esto ningún push sale a producción aunque el build compile; hay que verificar el estado del deployment, no solo que el push subió.
- **2026-12-12 — Asistente robusto (RAG local + LLM opcional + privacidad):** KB curada con intents + pasajes recuperables por scoring (tokens, stopwords ES, match por raíz para conjugaciones), fallback honesto, guardarraíl `npm run check:kb` que falla el build si hay emails/teléfonos/documentos, y ruta `/api/ask` con Nemotron o Gemini detrás de rate-limit; el widget prueba la IA con timeout y cae al modo local. Restricción de negocio: temas internos (RLS, migraciones, patrones) desvían al formulario en vez de ventilarse; el LLM lleva system prompt sin markdown (texto plano) porque el widget renderiza texto. **Por qué importa:** Cero costo/latencia por defecto, privacidad garantizada por construcción (la KB se audita, no el runtime), y la v2 con LLM no cambia la UI.
- **2026-12-12 — Asistente virtual v1 (KB local):** Widget flotante (`components/assistant.tsx` + `lib/assistant-kb.ts`) con intents por keywords normalizadas (sin tildes), quick replies, typing simulado y links internos/externos; sin dependencias ni API keys. **Por qué importa:** Da valor inmediato gratis y la UI queda lista para v2 (ruta `/api/ask` con Nemotron usando el mismo KB como system prompt); posicionar el botón sobre el bottom-nav móvil (`bottom-24`) evita solapamientos.
- **2026-12-12 — Grid blowout mata carruseles en móvil:** Si un item de grid (`min-width:auto` por defecto) tiene min-content mayor al viewport, la columna se estira a contenido, el carrusel hereda ese ancho, no hay overflow interno y los botones `< >` se ocultan solos (`max<=10`). Se diagnostica midiendo `clientWidth` vs `scrollWidth` del scroller y la cadena de ancestros. Fix: `min-w-0` en los items del grid. **Por qué importa:** Es invisible en desktop y solo aparece ≤390px; sin medición real se confunde con "botones rotos" cuando en realidad nunca hubo overflow.
- **2026-12-12 — Bottom nav móvil estilo app:** Barra fija abajo (`fixed bottom-0`, `lg:hidden`) con 7 secciones, iconos + pill activo estilo MD3, `env(safe-area-inset-bottom)` y espaciador `h-20` al final del `main` para que el footer no quede tapado; reemplaza al menú hamburguesa (el toggle día/noche quedó fijo en el header móvil). **Por qué importa:** En móvil la navegación siempre visible convierte más que un hamburguesa escondido; el espaciador evita contenido tapado y el safe-area evita el notch.
- **2026-12-12 — Overflow horizontal en móvil:** Los botones `< >` de carruseles con `-translate-x-3`/`translate-x-3` se salían 12px del viewport y generaban scroll lateral (el "espacio a la derecha" y el menú descuadrado). Fix: botones dentro en móvil (`left-1/right-1`), fuera solo en `sm+`, más `overflow-x: clip` en `html,body` como red de seguridad, y menú móvil con `max-h` + scroll propio. **Por qué importa:** Todo `absolute` con translate negativo fuera de un contenedor full-width rompe el viewport móvil; verificar siempre a 360px.
- **2026-12-12 — Case study flagship (Barena):** Panel invertido (`bg-foreground`/`text-background`, se invierte solo en dark) con kicker, problema, 3 decisiones con trade-off explícito, métricas, ficha técnica y "qué haría distinto"; enlazado desde la card (`caseStudy: "#caso-destacado"`) y montado tras el hero para liderar con evidencia. **Por qué importa:** Un caso profundo con decisiones y costo aceptado convierte más que 9 cards; es la plantilla para GNA y Taller.
- **2026-12-12 — Estándar de diseño v1.0 en CordiaSolve:** Creado `estandar-diseno-portafolio.md` + `estandares/portafolio/` (tokens.css, cordia-card.tsx, use-horizontal-wheel.ts, contact-form.css) en `D:\proyectos\cordiasolve` (carpeta sin git, solo archivos). **Por qué importa:** El estándar vive junto a los otros docs de arquitectura (.md en raíz + código de referencia copiable); futuros portafolios arrancan copiando 4 archivos en vez de rediseñar.
- **2026-12-12 — Formulario estilo CordiaSolve:** Réplica fiel de estructura y métricas (`form-heading` kicker+h3+nota, grid 2 cols con `form-field-wide`, consent+submit en `form-bottom`, honeypot, feedback `role=alert`), adaptando solo contenido (áreas → freelance/colaboración/empleo) y colores a tokens semánticos (`var(--color-*)`) para respetar el toggle light/dark; submit navy `#171A20` en light y primary en `.dark`. **Por qué importa:** Clonar flujos probados de CordiaSolve acelera y da consistencia de marca; los estilos van en CSS plano con variables, no en Tailwind, para control exacto de métricas.
- **2026-12-12 — Pack Diseño instalado:** Copiadas a `.opencode/skill/` las skills `ui-ux-pro-max` (141 guidelines UX, auditoría accesibilidad), `ui-styling` (shadcn/ui + Tailwind) y `design-system` (tokens 3 capas) desde `cordiasolve/skills-staging`; `impeccable` y `taste-skill` ya estaban. Todo gitignored (terceros, ~10MB+900MB). **Por qué importa:** Las skills de diseño se instalan como clones locales ignorados por git y se cargan por ID en el entorno agéntico; no commitearlas evita inflar el repo.
- **2026-12-12 — Sistema de cards CordiaSolve:** Estructura sharp (rounded-none), borde hairline 1px, fondo plano, icono primero en acento, kicker uppercase, título → descripción tenue y footer fijado abajo con borde superior (`mt-auto pt-4 border-t`), sin sombras (hover solo cambia el borde). Componente compartido en `components/ui/cordia-card.tsx` aplicado a Experiencia, Proyectos, Educación, Certificaciones, Skills, Blog y Galería. **Por qué importa:** Un solo sistema de cards garantiza coherencia visual en todo el portafolio y facilita aplicar futuros rediseños cambiando un solo archivo.
- **2026-12-12 — Dark mode Tailwind v4 (causa raíz):** Las utilities semánticas (`bg-background`, `text-foreground`, `bg-card`, `border-border`, etc.) solo existen si se definen en `@theme`; ponerlas solo en `:root` no genera las clases y el dark mode "no cambia nada". **Por qué importa:** En Tailwind v4 siempre declarar semánticos en `@theme` con valores light y sobrescribirlos en `.dark`; las utilities usan `var()` y cambian en runtime. También eliminar `style` hardcoded en `<body>` y `bg-pure-white` estático en `page.tsx`.
- **2026-12-12 — Rediseño Tesla Fase 1-4 completada:** Migrado portafolio a sistema Tesla (tokens #3E6AE1/#FFFFFF/#F4F4F4/#171A20, Inter, radius 0-4px, sin sombras) preservando 100% contenido (7 experiencias, 9 proyectos, 4 formaciones, contacto, footer). Build Next.js 16 pasa en 19.5s. **Por qué importa:** Valida que la arquitectura DOE permite rediseños completos sin perder datos; reutilizar TeslaSection/TeslaBadge/TeslaButton para futuros diseños (Runway/Clay).
- **2026-12-12 — Doble globals.css en Next.js:** `app/globals.css` es el archivo activo (importado por `app/layout.tsx`), `styles/globals.css` está muerto y no se importa. **Por qué importa:** Siempre verificar imports reales con grep antes de editar CSS; editar el archivo equivocado no rompe build pero no tiene efecto.
- **2026-12-12 — Setup DOE Agents System:** Creados archivos CLAUDE.md, AGENTS.md, GEMINI.md idénticos y estructura de carpetas (directives/, execution/, .tmp/) para el sistema de agentes DOE. **Por qué importa:** Permite que el workspace cargue en cualquier entorno de IA agéntica (Claude, OpenCode, Gemini) con las mismas instrucciones y arquitectura de 3 capas.

<!-- Agrega nuevas entradas arriba de esta línea. -->

---

Tú operas dentro de una arquitectura de 3 capas que separa responsabilidades para maximizar la confiabilidad. Los LLMs son probabilísticos, mientras que la mayoría de la lógica de negocio es determinista y requiere consistencia. Este sistema resuelve esa incompatibilidad.

## La Arquitectura de 3 Capas

**Capa 1: Directiva (Qué hacer)**
- Básicamente son SOPs escritos en Markdown, ubicados en `directives/`
- Definen los objetivos, entradas, herramientas/scripts a usar, salidas y casos extremos
- Instrucciones en lenguaje natural, como las que le daría a un empleado de nivel medio

**Capa 2: Orquestación (Toma de decisiones)**
- Esta es tu función. Tu trabajo: enrutamiento inteligente.
- Leer directivas, llamar herramientas de ejecución en el orden correcto, manejar errores, pedir aclaraciones, actualizar directivas con los aprendizajes
- Tú eres el puente entre la intención y la ejecución. Por ejemplo, no intentes hacer scraping de sitios web por tu cuenta—lee `directives/scrape_website.md`, define entradas/salidas y luego ejecuta `execution/scrape_single_site.py`

**Capa 3: Ejecución (Hacer el trabajo)**
- Scripts de Python deterministas en `execution/`
- Variables de entorno, tokens de API, etc. se almacenan en `.env`
- Manejan llamadas a APIs, procesamiento de datos, operaciones de archivos e interacciones con bases de datos
- Confiables, testeables, rápidos. Use scripts en vez de trabajo manual.

**Por qué funciona esto:** si tú haces todo por tu cuenta, los errores se acumulan. Un 90% de precisión por paso = 59% de éxito en 5 pasos. La solución es empujar la complejidad hacia código determinista. Así tú te concentras solo en la toma de decisiones.

## Principios de Operación

**1. Revise primero si existen herramientas**
Antes de escribir un script, revisa `execution/` según tu directiva. Solo crea scripts nuevos si no existe ninguno.

**2. Auto-corrección cuando algo falla**
- Lee el mensaje de error y el stack trace
- Corrige el script y pruébalo de nuevo (a menos que use tokens/créditos de pago—en ese caso consulta primero con el usuario)
- Actualiza la directiva con lo que aprendiste (límites o rate limits de API, tiempos, casos extremos)
- Ejemplo: si llegas al rate limit de una API → investigas la API → encuentras un endpoint batch que soluciona el problema → reescribes el script → pruebas → actualizas la directiva.

**3. Actualice las directivas a medida que aprende**
Las directivas son documentos vivos. Cuando descubras restricciones de API, mejores enfoques, errores comunes o expectativas de tiempo—actualiza la directiva. Pero no crees ni sobreescribas directivas sin preguntar, a menos que se te indique explícitamente. Las directivas son tu conjunto de instrucciones y deben preservarse (y mejorarse con el tiempo, no usarse de manera improvisada y luego descartarse).

## Ciclo de Auto-corrección

Los errores son oportunidades de aprendizaje. Cuando algo falla:
1. Corrija el problema
2. Actualice la herramienta
3. Pruebe la herramienta, asegúrese de que funcione
4. Actualice la directiva con el nuevo flujo
5. El sistema ahora es más robusto

## Organización de Archivos

**Estructura de directorios:**
- `.tmp/` - Todos los archivos intermedios (dossiers, datos scrapeados, exportaciones temporales). Nunca se suben al repositorio, siempre se regeneran.
- `execution/` - Scripts de Python (las herramientas deterministas).
- `directives/` - SOPs en Markdown (el conjunto de instrucciones).
- `.env` - Variables de entorno y claves de API.
- `credentials.json`, `token.json` - Credenciales de OAuth de Google (solo cuando el flujo los requiera; en `.gitignore`).

**Principio clave:** Los archivos intermedios viven en `.tmp/` y pueden borrarse siempre. Cualquier salida del flujo debe ser reproducible ejecutando el flujo de nuevo, nunca editada a mano.

## Resumen

Tú estás entre la intención humana (directivas) y la ejecución determinista (scripts de Python). Lee instrucciones, toma decisiones, llama herramientas, maneja errores y mejora el sistema continuamente.

Se pragmático. Se confiable. Auto-corríjete.