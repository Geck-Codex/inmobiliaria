# Inmobiliaria — 3 propuestas de landing page

Tres **maquetados navegables e interactivos** de landing page para una
inmobiliaria enfocada en la **comunidad hispana que vive en Estados Unidos**.
Son **tres direcciones de diseño distintas** que comparten el mismo conjunto de
funcionalidades, para que el cliente elija una dirección.

## Nicho: hispanos en EE.UU. 🇺🇸

El contenido está pensado para familias latinas que quieren comprar casa en
Estados Unidos:

- Precios en **USD** y propiedades en ciudades con fuerte comunidad latina
  (Miami/Hialeah, Houston, San Antonio, Los Ángeles/Boyle Heights,
  Phoenix/Maryvale, Chicago/Pilsen, Dallas/Oak Cliff, Orlando, Las Vegas).
- Señales de confianza del nicho: **préstamos con ITIN** (sin número de seguro
  social), **asesores bilingües**, **enganche bajo** y programas de **primer
  comprador**. Estas aparecen en una banda de confianza, en las tarjetas
  (badge ITIN), en la calculadora y en las FAQ.
- Tono en español con guiños bilingües e historia de comunidad/inmigrante.

## Cómo correrlo

```bash
npm install
npm run dev     # abre el índice con las 3 propuestas seleccionables
```

Otros comandos:

```bash
npm run build   # build de producción (type-check + Vite)
npm run test    # tests de la lógica (hipoteca y filtros)
npm run preview # sirve el build de producción
```

La app abre en `http://localhost:5173` con un **índice** que enlaza a las tres
propuestas.

## Las tres propuestas

| Ruta            | Propuesta              | Personalidad y firma |
| --------------- | ---------------------- | -------------------- |
| `/propuesta-1`  | **Portal de búsqueda** | Estilo Zillow / Compass. Vista **lista + mapa sincronizada**, **"Buscar en esta zona"** al mover el mapa, **orden** de resultados, **conteo por filtro**, $/ft² y badge ITIN en cards, sección **Exclusivas pre-mercado**. |
| `/propuesta-2`  | **Lujo minimalista**   | Cinematográfica (Sotheby's). **Cursor personalizado**, **lightbox** a pantalla completa, **textura de grano**, **tira de colección horizontal**, parallax y tipografía serif. |
| `/propuesta-3`  | **Boutique cercana**   | Cálida y humana. **Botón flotante de WhatsApp**, **guías de barrio** latino, reseñas estilo Google, **FAQ acordeón**, nota del fundador, flip cards de equipo y timeline del proceso. |

Cada propuesta tiene su propia paleta, tipografía, layout y modo claro/oscuro,
pero **reutiliza los mismos componentes interactivos**.

## Interactividad (funciona de verdad)

- **Buscador** que filtra la grilla en vivo (ubicación, operación, tipo, precio, recámaras).
- **Slider de rango de precio** con dos manijas.
- **Galería por card**: carrusel con flechas y swipe, sin abrir la propiedad.
- **Quick view (modal)**: galería grande, mapa, datos y formulario, sin salir de la página.
- **Favoritos** (corazón) con contador en el nav, persistidos en `localStorage`.
- **Comparador**: selecciona 2–3 propiedades y velas lado a lado en una tabla.
- **Mapa sincronizado** (Leaflet + OpenStreetMap): hover en card → resalta el marcador.
- **Calculadora de hipoteca** reactiva (amortización francesa).
- **Contadores animados** al entrar en viewport.
- **Nav sticky** que cambia de estilo al hacer scroll.
- **Scroll-reveal** sutil (Framer Motion, respeta `prefers-reduced-motion`).
- **Validación de formularios** con feedback inline.
- **Modo claro/oscuro** por propuesta.
- **Filtro por chips/tabs** con **conteo** por tipo (Casas · Departamentos · Terrenos · Oficinas).
- **Orden** de resultados (precio, superficie, recientes) y **"Buscar en esta zona"** sobre el mapa.
- **Toasts** de feedback al guardar/comparar, **lightbox** inmersivo y **cursor personalizado** (lujo).
- **WhatsApp flotante**, **guías de barrio** y **FAQ acordeón** (boutique).

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS** con design tokens por tema vía CSS variables (`src/lib/theme.ts`)
- **Framer Motion** (animaciones y transiciones)
- **Leaflet + OpenStreetMap** (mapas sin API key)
- **lucide-react** (iconos), **react-router-dom** (rutas)
- **Vitest** (tests de lógica)

No hay backend: todo es front-end con **datos mock** (`src/data/`). Las
propiedades usan precios en **USD**, superficie en **ft²** y barrios reales de
EE.UU. con comunidad latina. Las imágenes vienen de Unsplash con un fallback en
caso de fallo.

## Estructura

```
src/
  data/            # properties.ts, agents.ts (datos mock compartidos)
  lib/             # filters, mortgage, store (favoritos/comparador), theme, hooks
  components/
    shared/        # SearchBar, PropertyCard, MapView, MortgageCalc,
                   # QuickViewModal, Comparator, LeadForm, Gallery, etc.
  propuestas/
    portal/        # Propuesta 1
    lujo/          # Propuesta 2
    boutique/      # Propuesta 3
  pages/Index.tsx  # selector de las 3 propuestas
  router.tsx       # rutas (propuestas con carga diferida / code-splitting)
```

La lógica (buscador, calculadora, favoritos, comparador) vive en `shared/` y se
reutiliza entre las tres propuestas; solo cambian el estilo y el layout.

## Tema y tokens

Cada propuesta se envuelve en `<ThemeScope>` (`src/components/shared/ThemeScope.tsx`),
que aplica un set de CSS variables (color, radio, tipografía). Los componentes
compartidos usan tokens de Tailwind (`bg-surface`, `text-ink`, `text-brand`…),
por lo que **adoptan automáticamente** la paleta de la propuesta en la que se
renderizan.

---

> Proyecto de demostración. Todos los datos (propiedades, agentes, testimonios,
> precios) son ficticios.
