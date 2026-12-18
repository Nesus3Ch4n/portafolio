# Directiva: Rediseño Portafolio - Estilo Tesla

## Objetivo
Migrar el portafolio actual (Next.js 16, React 19, Tailwind 4, shadcn/ui) al sistema de diseño **Tesla** (minimalista, light, radical subtraction) **sin perder ningún contenido ni funcionalidad existente**.

---

## Qué se PRESERVA (intocable)

### Contenido y datos
- `components/about.tsx` — Experiencia completa (7 roles)
- `components/projects.tsx` — 9 proyectos con links, tech stack, badges
- `components/education.tsx` — 4 formaciones + 5 certificaciones
- `components/contact.tsx` — Formulario + info contacto (GitHub, LinkedIn, ubicación)
- `components/footer.tsx` — Quote, social links, copyright
- `components/hero.tsx` — Nombre, rol, keywords, avatar
- `components/skills.tsx` — Stack tecnológico
- `components/blog.tsx` — Placeholder blog

### Funcionalidad
- **MouseGlow effect** (`MouseContext.tsx`, `MouseGlow.tsx`, `MouseGlowHero`) — efecto global de mouse
- **Vercel Analytics** (`@vercel/analytics` en `layout.tsx`)
- **SEO/Metadata** (`app/layout.tsx` — title, description, keywords, icons)
- **Theme provider** (`components/theme-provider.tsx` — next-themes)
- **Responsive behavior** — mobile-first, breakpoints actuales
- **Routing/Anchors** — IDs de secciones (#inicio, #sobre-mi, #habilidades, #proyectos, #educacion, #blog, #contacto)

### Configuración
- `next.config.mjs` — `images.unoptimized: true`
- `package.json` — dependencias, scripts
- `tsconfig.json` — paths `@/*`

---

## Qué CAMBIA (sistema de diseño Tesla)

### 1. Paleta de colores (CSS variables en `app/globals.css`)

```css
/* Tesla Light Theme Tokens */
--color-primary: #3E6AE1;           /* Tesla Blue - CTAs primarios */
--color-pure-white: #FFFFFF;        /* Canvas principal */
--color-light-ash: #F4F4F4;         /* Secciones alternadas */
--color-carbon-dark: #171A20;       /* Texto principal, headers */
--color-frosted-glass: rgba(255,255,255,0.75); /* Nav backdrop, overlays */
--color-graphite: #393C41;          /* Texto secundario */
--color-pewter: #5C5E62;            /* Texto muted */
--color-silver-fog: #8E8E8E;        /* Borders sutiles, placeholders */
--color-cloud-gray: #EEEEEE;        /* Dividers, hairlines */
--color-pale-silver: #D0D1D2;       /* Input borders, hover states */
--color-color-13: rgba(0,0,0,0.05); /* Sombras ultra-sutiles */
```

**Eliminar:** Todos los colores `shadcn/ui` (--background, --foreground, --primary, --secondary, --muted, --accent, --destructive, --border, --ring, --card, --popover y sus -foreground variants)

### 2. Tipografía

```css
--font-primary: 'Inter', system-ui, sans-serif;  /* Todo: 400 weight, line-height 1.5 */
--font-mono: 'JetBrains Mono', monospace;        /* Solo para code/technical labels */
```

**Eliminar:** `Work Sans`, weights 500/600/700, variable font sizes complejas

### 3. Espaciado y Layout

```css
--spacing-4: 4px;   --spacing-8: 8px;   --spacing-12: 12px;
--spacing-16: 16px; --spacing-20: 20px; --spacing-32: 32px;
--spacing-40: 40px; --spacing-48: 48px; --spacing-64: 64px;

--radius-sm: 4px;   --radius-md: 0px;   --radius-lg: 2px;

--section-gap: 64px;
--card-padding: 24px;
--element-gap: 16px;
--max-content-width: 1200px;
```

### 4. Componentes a reimplementar (mínimos, shadcn-free)

| Componente | Archivo nuevo | Basado en |
|------------|---------------|-----------|
| Button (primary, secondary, ghost) | `components/ui/tesla-button.tsx` | `button.tsx` simplificado |
| Card (flat, sin shadow, border 1px cloud-gray) | `components/ui/tesla-card.tsx` | `card.tsx` |
| Input/Textarea (border pale-silver, focus primary) | `components/ui/tesla-input.tsx` | `input.tsx`, `textarea.tsx` |
| Nav/Header (frosted glass backdrop, sticky) | `components/tesla-header.tsx` | `header.tsx` |
| Hero (full viewport, imagen fondo, texto centrado) | `components/tesla-hero.tsx` | `hero.tsx` |
| Section wrapper (max-width, padding, gap) | `components/tesla-section.tsx` | Nuevo |
| Badge/Tag (outline, pale-silver border) | `components/ui/tesla-badge.tsx` | `badge.tsx` |

### 5. Estética clave Tesla

- **Sin sombras** (excepto `color-13` 0.05 en hover muy sutil)
- **Sin gradientes**
- **Borders:** 1px `--color-cloud-gray` o `--color-pale-silver`
- **Radius:** 0px (botones), 2px (cards), 4px (inputs)
- **Nav:** `backdrop-filter: blur(20px)` + `bg-frosted-glass`, sticky top
- **Hero:** `min-h-screen`, background-image cover, centrado vertical/horizontal
- **Secciones:** Alternar `bg-pure-white` / `bg-light-ash` cada 2 secciones
- **Texto:** `--color-carbon-dark` principal, `--color-pewter` secundario, `--color-silver-fog` muted

---

## Pasos de Implementación

### Fase 1: Foundation (tokens + globals)
1. Actualizar `app/globals.css` con tokens Tesla + reset minimalista
2. Actualizar `tailwind.config.ts` (si existe) o crear config mínima
3. Verificar que `next.config.mjs` no rompe nada

### Fase 2: Componentes base Tesla
4. Crear `components/ui/tesla-button.tsx`
5. Crear `components/ui/tesla-card.tsx`
6. Crear `components/ui/tesla-input.tsx` + `tesla-textarea.tsx`
7. Crear `components/ui/tesla-badge.tsx`
8. Crear `components/tesla-section.tsx` (wrapper layout)

### Fase 3: Secciones principales
9. Reescribir `components/tesla-header.tsx` (reemplaza `header.tsx`)
10. Reescribir `components/tesla-hero.tsx` (reemplaza `hero.tsx`)
11. Adaptar `components/about.tsx` → usar `tesla-section`, `tesla-card`, `tesla-badge`
12. Adaptar `components/projects.tsx` → `tesla-card`, `tesla-badge`, `tesla-button` (ghost para links)
13. Adaptar `components/skills.tsx` → `tesla-badge` grid
14. Adaptar `components/education.tsx` → `tesla-card`, `tesla-badge`
15. Adaptar `components/contact.tsx` → `tesla-input`, `tesla-textarea`, `tesla-button`
16. Adaptar `components/footer.tsx` → minimal, `tesla-section`
17. Adaptar `components/blog.tsx` → minimal

### Fase 4: Integración y limpieza
18. Actualizar `app/page.tsx` para usar nuevos componentes Tesla
19. Verificar `app/layout.tsx` (metadata, providers, Analytics intactos)
20. Eliminar componentes `shadcn/ui` no usados (opcional, mantener por compatibilidad)
21. Testing: build, dev, responsive, MouseGlow, anchors, form submit

---

## Criterios de Aceptación

- [ ] `npm run build` pasa sin errores
- [ ] `npm run dev` carga en < 2s
- [ ] Todas las secciones renderizan con contenido original completo
- [ ] Anchors de navegación funcionan (#inicio, #sobre-mi, etc.)
- [ ] MouseGlow effect sigue funcionando globalmente
- [ ] Vercel Analytics se dispara
- [ ] Responsive: mobile (<640), tablet (640-1024), desktop (>1024)
- [ ] Formulario de contacto envía (simulado)
- [ ] Theme toggle (si existe) funciona o se elimina (Tesla es light-only)
- [ ] Zero console errors/warnings

---

## Riesgos y Mitigación

| Riesgo | Mitigación |
|--------|------------|
| Tailwind 4 usa CSS-first, no config JS | Usar `@theme` inline en `globals.css` o CSS variables puras |
| shadcn/ui components tienen dependencias cruzadas | Crear componentes Tesla aislados, no extender shadcn |
| MouseGlow usa classNames de shadcn | MouseGlow es independiente, solo necesita contenedor `relative` |
| Theme provider (next-themes) | Tesla = light only → remover provider o forzar light |

---

## Referencias

- Design spec: `docs/designs/tesla-DESIGN.md`
- Live reference: https://www.tesla.com/
- Current codebase: `components/`, `app/`, `styles/globals.css`