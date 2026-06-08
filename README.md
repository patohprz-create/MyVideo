# FreskaVida Commercial — Remotion Project

Comercial cinematográfico 60-75 segundos, formato vertical 9:16, para FreskaVida.

## Estructura de archivos

```
MyVideo/
├── package.json
├── tsconfig.json
├── remotion.config.ts
├── public/
│   └── logo.png          ← COLOCA AQUÍ EL LOGO DE FRESKAVIDA
├── src/
│   ├── index.ts           ← Entry point de Remotion
│   ├── Root.tsx           ← Registro de composiciones
│   ├── FreskaVidaCommercial.tsx  ← Video principal (todas las escenas)
│   ├── utils/
│   │   └── colors.ts      ← Colores, constantes de tiempo
│   ├── components/
│   │   ├── CanvasBackground.tsx  ← Fondos animados con Canvas
│   │   ├── Logo.tsx              ← Logo SVG animado
│   │   ├── TextOverlay.tsx       ← Textos, diálogos, checklist, precios
│   │   └── ProductCard.tsx       ← Tarjetas productos (Canvas)
│   └── scenes/
│       ├── Scene1Aerial.tsx      ← 0-8s
│       ├── Scene2Presentation.tsx ← 8-18s
│       ├── Scene3Products.tsx    ← 18-35s
│       ├── Scene4ProductClose.tsx ← 35-45s
│       ├── Scene5Testimonials.tsx ← 45-55s
│       ├── Scene6Mission.tsx     ← 55-65s
│       └── SceneFinal.tsx        ← 65-75s
```

## Instalación

```bash
npm install
```

## Comandos

```bash
# Preview interactivo en Remotion Studio
npm start

# Render HD 1080x1920
npm run build

# Render 4K (2160x3840)
npm run render:4k
```

## Logo PNG

Coloca tu archivo en `public/logo.png`. Para usarlo en lugar del SVG animado,
en `Logo.tsx` reemplaza el `<svg>` por:

```tsx
import { Img, staticFile } from "remotion";
<Img src={staticFile("logo.png")} style={{ width: 340, height: 340 }} />
```

## Música

Agrega tu pista en `public/music.mp3` y en `FreskaVidaCommercial.tsx` agrega:

```tsx
import { Audio, staticFile } from "remotion";
<Audio src={staticFile("music.mp3")} volume={0.7} />
```
