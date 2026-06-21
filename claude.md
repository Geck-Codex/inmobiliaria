# CLAUDE.md — Maquetados de Landing Page Inmobiliaria

> Archivo de contexto para **Claude Code**. Define el objetivo, el stack, los 3 diseños a entregar, los requisitos de UX/interactividad y el flujo de trabajo con las skills de **superpowers**.

---

## 1. Objetivo del proyecto

Construir **3 maquetados (mockups) navegables y distintos** de landing pages para una inmobiliaria. El cliente no dio requisitos concretos: solo pidió que **se parezcan a las que existen actualmente** y que tengan **bastante interactividad**. El propósito es presentarlos como propuestas de diseño para que el cliente elija una dirección.

**No es una sola página repetida 3 veces.** Son 3 *direcciones de diseño* diferentes (layout, tono, tipografía, ritmo visual), pero las tres comparten el mismo conjunto de funcionalidades base.

### Criterios de éxito
- Los 3 mockups se ven y se sienten como productos reales de 2025–2026, no como plantillas genéricas.
- La interactividad es real y funcional (no imágenes estáticas de "ejemplo").
- Mobile-first impecable (recordar: +70% del tráfico inmobiliario es móvil).
- Cada propuesta es claramente distinguible de las otras dos.

---

## 2. Stack técnico

Usar un solo proyecto con las 3 propuestas accesibles desde un selector/landing índice.

- **Framework:** Vite + React + TypeScript
- **Estilos:** Tailwind CSS (con design tokens por tema en `tailwind.config`)
- **Animación:** Framer Motion (scroll-reveal, transiciones, micro-interacciones)
- **Mapa:** Leaflet + OpenStreetMap (**sin API key**, evita fricción de configuración). Mapbox solo si se quiere algo más premium.
- **Iconos:** lucide-react
- **Routing:** react-router-dom → `/` (índice de propuestas), `/propuesta-1`, `/propuesta-2`, `/propuesta-3`
- **Datos:** archivo `src/data/properties.ts` con ~12 propiedades mock (compartido por las 3 propuestas). Imágenes desde Unsplash (URLs de placeholder de inmuebles reales).
- **Persistencia ligera:** `localStorage` para favoritos y comparador (no requiere backend).

> No hace falta backend. Todo es front-end con datos mock. La paleta de colores es libre, pero cada propuesta debe tener **su propia** paleta coherente (ver sección 5).

---

## 3. Secciones obligatorias (las 3 propuestas)

Cada landing debe incluir, como mínimo:

1. **Hero con buscador prominente** — el elemento más importante. Campos: ubicación, operación (comprar/rentar), tipo de inmueble, rango de precio, recámaras. El buscador debe filtrar de verdad la grilla de abajo.
2. **Grilla de propiedades destacadas** — cards con galería de fotos, precio, ubicación, m², recámaras, baños, badge ("Nuevo", "Rebajado", "Exclusiva").
3. **Filtros / búsqueda avanzada** — chips de filtro, slider de precio, toggles. Resultados se actualizan en vivo.
4. **Mapa interactivo** — propiedades como marcadores; al pasar/clic sincroniza con la card correspondiente.
5. **Calculadora de hipoteca / mensualidad** — inputs (precio, enganche, plazo, tasa) → salida en tiempo real.
6. **Sobre la agencia / por qué nosotros** — señales de confianza, contadores animados (propiedades vendidas, años, clientes).
7. **Agentes / equipo** — fotos, especialidad, botón de contacto.
8. **Testimonios / reseñas** — carrusel o grilla con nombre, foto y ubicación del cliente.
9. **Servicios** — comprar, vender, rentar, avalúo.
10. **CTA de captura de lead** — formulario corto (nombre, teléfono, mensaje) con validación. Baja fricción.
11. **Footer** — contacto, redes, zonas/colonias, legal.

> Detalle de tendencias actuales que conviene reflejar: tours virtuales / 360 (puede ser un placeholder con badge "360°"), galería "Recién vendidos" con precio y días en mercado, y reseñas estilo Google/Zillow.

---

## 4. Requisitos de interactividad (prioridad alta)

El cliente pidió **"bastante interactividad"**. Implementar de verdad:

- **Buscador funcional** que filtra la grilla en vivo.
- **Slider de rango de precio** con dos manijas.
- **Galería por card**: carrusel de imágenes con flechas/swipe sin abrir la propiedad.
- **Quick view (modal)**: clic en una card abre un modal con galería grande, mapa, datos y CTA, sin salir de la página.
- **Favoritos** (corazón): persiste en `localStorage`, con contador en el nav.
- **Comparador**: seleccionar 2–3 propiedades y verlas lado a lado en una tabla.
- **Mapa sincronizado**: hover en card → resalta marcador, y viceversa.
- **Calculadora de hipoteca** reactiva (recalcula al instante).
- **Contadores animados** al entrar en viewport.
- **Nav sticky** con cambio de estilo al hacer scroll.
- **Scroll-reveal** suave en secciones (Framer Motion, sutil, sin exagerar).
- **Validación de formularios** con feedback inline (estados error/éxito).
- **Toggle modo claro/oscuro** (opcional pero suma puntos).
- **Filtro por tabs/chips** (ej: "Casas | Departamentos | Terrenos | Oficinas").

---

## 5. Las 3 direcciones de diseño

Cada una con personalidad propia. La paleta es libre, pero coherente por propuesta.

### Propuesta 1 — "Portal de búsqueda" (estilo Idealista / Zillow)
- **Foco:** búsqueda y volumen de listados. Funcional, denso, eficiente.
- **Layout:** hero con buscador gigante centrado; abajo, vista dividida **listado + mapa** lado a lado (estilo portal).
- **Tono:** confiable, directo, "encuentra tu hogar en segundos".
- **Tipografía:** sans-serif legible (Inter / Geist).
- **Paleta sugerida:** azul confianza + acento verde/coral, fondos blancos, mucha información visible.
- **Diferenciador interactivo:** la vista mapa+lista sincronizada es la estrella.

### Propuesta 2 — "Lujo minimalista"
- **Foco:** propiedades premium, experiencia cinematográfica.
- **Layout:** hero a pantalla completa con imagen/video, mucho espacio en blanco, secciones amplias y pausadas.
- **Tono:** aspiracional, elegante, exclusivo.
- **Tipografía:** serif display para títulos (Playfair / Fraunces) + sans para cuerpo.
- **Paleta sugerida:** negros/grises cálidos, beige/arena, dorado o verde oliva sutil como acento.
- **Diferenciador interactivo:** galerías inmersivas, transiciones suaves, badge de tour 360°, parallax sutil.

### Propuesta 3 — "Agencia boutique / cercana"
- **Foco:** confianza y trato humano; el equipo y las historias de clientes son protagonistas.
- **Layout:** storytelling vertical, fotos del equipo grandes, testimonios prominentes, proceso "Cómo trabajamos" en pasos.
- **Tono:** cálido, local, "tu inmobiliaria de confianza en [zona]".
- **Tipografía:** sans amigable y redondeada (Poppins / Nunito).
- **Paleta sugerida:** terracota/mostaza + verde salvia + crema, sensación cálida.
- **Diferenciador interactivo:** timeline del proceso animado, sección de agentes con tarjetas que voltean (flip), testimonios en carrusel.

---

## 6. Principios de UX a respetar

- **Mobile-first siempre.** Diseñar primero el móvil; el buscador debe colapsar en un panel/acordeón usable con el pulgar.
- **Jerarquía clara:** lo más importante arriba del fold = propuesta de valor + buscador.
- **Fricción mínima en leads:** formularios cortos, nunca pedir más de lo necesario.
- **Rendimiento:** lazy-load de imágenes, `loading="lazy"`, evitar bloqueos. La página debe sentirse rápida.
- **Accesibilidad:** contraste AA, navegación por teclado, `alt` en imágenes, foco visible, labels en inputs.
- **Estados claros:** hover, active, loading, vacío ("sin resultados"), error.
- **Consistencia:** dentro de cada propuesta, espaciados y componentes uniformes (sistema de design tokens).

---

## 7. Flujo de trabajo con skills de superpowers

Invocar las skills en este orden. **Empezar siempre con brainstorming antes de programar.**

1. **`/superpowers-brainstorming`**
   Antes de tocar código: explorar y definir las 3 direcciones de diseño, el sistema de componentes compartido y los datos mock. Salida = decisiones concretas.

2. **`/superpowers-writing-plans`**
   Convertir el brainstorming en un plan de implementación por fases: (a) scaffolding + datos + componentes base, (b) propuesta 1, (c) propuesta 2, (d) propuesta 3, (e) pulido e interactividad fina.

3. **`/anthropic-frontend-design`** (y/o `/vercel-web-design-guidelines`)
   Aplicar al construir cada UI: tipografía, jerarquía, espaciado, evitar el look "plantilla por defecto". Revisar cada propuesta contra estas guías antes de darla por terminada.

4. **`/superpowers-test-driven-development`**
   Para la lógica no trivial: filtros de búsqueda, cálculo de hipoteca, comparador, favoritos. Escribir el test, luego la implementación.

5. **`/superpowers-systematic-debugging`**
   Cuando algo no funcione (mapa que no sincroniza, filtro que no actualiza, etc.), depurar de forma sistemática en vez de parchar.

> Si no recuerdas qué skills hay disponibles, lista con `/skills`. También puedes describir la tarea en lenguaje natural y dejar que la skill correcta se active sola.

---

## 8. Estructura de archivos sugerida

```
src/
  data/
    properties.ts          # ~12 propiedades mock compartidas
  components/
    shared/                # SearchBar, PropertyCard, MapView, MortgageCalc,
                           # QuickViewModal, FavoritesProvider, Comparator...
  propuestas/
    portal/                # Propuesta 1
    lujo/                  # Propuesta 2
    boutique/              # Propuesta 3
  pages/
    Index.tsx              # selector de las 3 propuestas
  lib/
    useFavorites.ts
    useFilters.ts
    mortgage.ts
  App.tsx
```

Los componentes de lógica (buscador, calculadora, favoritos, comparador) viven en `shared/` y se **reutilizan** entre las 3 propuestas; solo cambian el estilo y el layout. Así se evita triplicar trabajo y se mantiene la interactividad consistente.

---

## 9. Entregable final

- Un `npm run dev` que abra el índice con las 3 propuestas seleccionables.
- Las 3 totalmente navegables en desktop y móvil.
- Toda la interactividad de la sección 4 funcionando con datos mock.
- README corto explicando cómo correrlo y qué representa cada propuesta.

---

## 10. Reglas para Claude Code

- **No empieces a codear sin pasar por `/superpowers-brainstorming` y `/superpowers-writing-plans` primero.**
- Reutiliza componentes compartidos; las propuestas se diferencian por estilo, no por reescribir la lógica.
- Datos mock realistas (precios en MXN, colonias/zonas reales si aplica, m² coherentes).
- Nada de placeholders rotos: si una imagen falla, usa un fallback.
- Cada propuesta debe pasar una revisión de `/anthropic-frontend-design` antes de marcarse como lista.
- Prioriza que **se sienta interactivo y vivo** — es el requisito explícito del cliente.