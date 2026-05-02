# Design System — Local18

> Basado en el concepto visual aprobado por el cliente.
> Referencia: RenderWonders UI — layout split, minimalismo blanco + acento teal.

---

## 1. Paleta de Colores

### Colores Primarios

| Token | Nombre | HEX | Uso |
|---|---|---|---|
| `--color-primary` | Cyan Teal | `#17C3D4` | Botón CTA, íconos activos, links |
| `--color-primary-dark` | Teal oscuro | `#0FA8B8` | Hover del botón primario |
| `--color-primary-light` | Teal claro | `#E0F7FA` | Fondos de input activos, badges |

### Colores de Panel / Superficie

| Token | Nombre | HEX | Uso |
|---|---|---|---|
| `--color-surface` | Blanco puro | `#FFFFFF` | Panel izquierdo (formulario) |
| `--color-panel` | Steel Blue | `#6FBFCC` | Panel derecho (hero/visual) |
| `--color-panel-dark` | Steel Blue oscuro | `#4FA8B5` | Overlay card inferior derecho |
| `--color-bg` | Off-white | `#F5F7F8` | Fondo general de la app |

### Colores de Texto

| Token | Nombre | HEX | Uso |
|---|---|---|---|
| `--color-text-heading` | Casi negro | `#111827` | Títulos principales |
| `--color-text-body` | Gris medio | `#6B7280` | Cuerpo de texto, subtítulos |
| `--color-text-muted` | Gris claro | `#9CA3AF` | Placeholders, labels secundarios |
| `--color-text-inverse` | Blanco | `#FFFFFF` | Texto sobre fondos teal/oscuros |
| `--color-text-link` | Teal link | `#17C3D4` | "Login", links en formulario |

### Colores de Estado

| Token | Nombre | HEX | Uso |
|---|---|---|---|
| `--color-error` | Rojo suave | `#EF4444` | Validaciones de formulario |
| `--color-success` | Verde | `#10B981` | Confirmaciones |
| `--color-warning` | Ámbar | `#F59E0B` | Alertas |
| `--color-border` | Gris borde | `#E5E7EB` | Bordes de inputs, divisores |
| `--color-border-focus` | Teal foco | `#17C3D4` | Border de input en focus |

---

## 2. Tipografía

### Fuentes — Google Fonts

```html
<!-- Pegar en src/index.html dentro de <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
```

| Token | Familia | Uso |
|---|---|---|
| `--font-primary` | `'Inter', sans-serif` | Todo el proyecto |

> **¿Por qué Inter?** Es la fuente del diseño de referencia — moderna, altamente legible,
> con soporte perfecto para interfaces de formularios y dashboards.

### Escala Tipográfica

| Token | Tamaño | Peso | Uso |
|---|---|---|---|
| `--text-xs` | `11px` | 400 | Labels muy pequeños |
| `--text-sm` | `13px` | 400 | Texto auxiliar, placeholders |
| `--text-base` | `15px` | 400 | Cuerpo principal |
| `--text-md` | `17px` | 500 | Subtítulos, descripciones |
| `--text-lg` | `20px` | 600 | Títulos de sección |
| `--text-xl` | `28px` | 700 | Headings de página |
| `--text-2xl` | `36px` | 800 | Hero headings (panel derecho) |
| `--text-3xl` | `44px` | 800 | Display / Títulos grandes |

### Pesos

| Token | Valor | Uso |
|---|---|---|
| `--font-light` | `300` | Texto muy secundario |
| `--font-regular` | `400` | Cuerpo |
| `--font-medium` | `500` | Labels, subtítulos |
| `--font-semibold` | `600` | Botones, títulos de card |
| `--font-bold` | `700` | Headings |
| `--font-extrabold` | `800` | Hero text |

---

## 3. Espaciado (Spacing Scale)

Sistema de 4px base, consistente con el diseño de referencia.

| Token | Valor | Uso típico |
|---|---|---|
| `--space-1` | `4px` | Micro gaps |
| `--space-2` | `8px` | Gap entre ícono y texto |
| `--space-3` | `12px` | Padding interno de inputs |
| `--space-4` | `16px` | Padding estándar |
| `--space-5` | `20px` | Separación entre campos |
| `--space-6` | `24px` | Padding de cards |
| `--space-8` | `32px` | Separación de secciones |
| `--space-10` | `40px` | Padding de paneles |
| `--space-12` | `48px` | Márgenes grandes |
| `--space-16` | `64px` | Espaciado hero |

---

## 4. Border Radius

| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | `6px` | Badges, chips pequeños |
| `--radius-md` | `10px` | Inputs, cards pequeños |
| `--radius-lg` | `16px` | Cards principales |
| `--radius-xl` | `24px` | Panels, contenedores grandes |
| `--radius-full` | `9999px` | Botones pill, avatares |

> Los **botones** del diseño de referencia usan `--radius-full` (pill shape).
> Los **inputs** usan `--radius-md`.

---

## 5. Sombras

| Token | Valor | Uso |
|---|---|---|
| `--shadow-sm` | `0 1px 3px rgba(0,0,0,0.08)` | Input en reposo |
| `--shadow-md` | `0 4px 16px rgba(0,0,0,0.10)` | Cards, dropdowns |
| `--shadow-lg` | `0 8px 32px rgba(0,0,0,0.14)` | Modales, paneles |
| `--shadow-teal` | `0 4px 20px rgba(23,195,212,0.35)` | Botón primario hover |

---

## 6. Tokens de Componentes

### Button — Primary
```
background:    var(--color-primary)
color:         var(--color-text-inverse)
border-radius: var(--radius-full)
font-weight:   var(--font-semibold)
font-size:     var(--text-base)
padding:       12px 28px
hover-bg:      var(--color-primary-dark)
hover-shadow:  var(--shadow-teal)
transition:    all 0.2s ease
```

### Button — Outline (Google / Secondary)
```
background:    transparent
border:        1.5px solid var(--color-border)
color:         var(--color-text-heading)
border-radius: var(--radius-full)
padding:       12px 28px
hover-border:  var(--color-primary)
transition:    all 0.2s ease
```

### Input Field
```
background:    var(--color-surface)
border:        1.5px solid var(--color-border)
border-radius: var(--radius-md)
padding:       14px 16px
font-size:     var(--text-base)
color:         var(--color-text-heading)
placeholder:   var(--color-text-muted)

focus-border:  var(--color-border-focus)
focus-shadow:  0 0 0 3px rgba(23, 195, 212, 0.15)

icon-color (activo):  var(--color-primary)
icon-color (reposo):  var(--color-text-muted)
```

### Auth Card (panel izquierdo)
```
background:    var(--color-surface)
border-radius: var(--radius-xl)
padding:       var(--space-10)
shadow:        var(--shadow-lg)
max-width:     480px
```

### Hero Panel (panel derecho)
```
background:    var(--color-panel)
border-radius: var(--radius-xl)
color:         var(--color-text-inverse)
```

---

## 7. Variables CSS Globales

Pegar en `src/styles.scss`:

```scss
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

:root {
  // =====================
  // COLORES
  // =====================
  --color-primary:        #17C3D4;
  --color-primary-dark:   #0FA8B8;
  --color-primary-light:  #E0F7FA;

  --color-surface:        #FFFFFF;
  --color-panel:          #6FBFCC;
  --color-panel-dark:     #4FA8B5;
  --color-bg:             #F5F7F8;

  --color-text-heading:   #111827;
  --color-text-body:      #6B7280;
  --color-text-muted:     #9CA3AF;
  --color-text-inverse:   #FFFFFF;
  --color-text-link:      #17C3D4;

  --color-error:          #EF4444;
  --color-success:        #10B981;
  --color-warning:        #F59E0B;
  --color-border:         #E5E7EB;
  --color-border-focus:   #17C3D4;

  // =====================
  // TIPOGRAFÍA
  // =====================
  --font-primary:         'Inter', sans-serif;

  --font-light:           300;
  --font-regular:         400;
  --font-medium:          500;
  --font-semibold:        600;
  --font-bold:            700;
  --font-extrabold:       800;

  --text-xs:              11px;
  --text-sm:              13px;
  --text-base:            15px;
  --text-md:              17px;
  --text-lg:              20px;
  --text-xl:              28px;
  --text-2xl:             36px;
  --text-3xl:             44px;

  // =====================
  // ESPACIADO
  // =====================
  --space-1:    4px;
  --space-2:    8px;
  --space-3:    12px;
  --space-4:    16px;
  --space-5:    20px;
  --space-6:    24px;
  --space-8:    32px;
  --space-10:   40px;
  --space-12:   48px;
  --space-16:   64px;

  // =====================
  // BORDER RADIUS
  // =====================
  --radius-sm:   6px;
  --radius-md:   10px;
  --radius-lg:   16px;
  --radius-xl:   24px;
  --radius-full: 9999px;

  // =====================
  // SOMBRAS
  // =====================
  --shadow-sm:   0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md:   0 4px 16px rgba(0, 0, 0, 0.10);
  --shadow-lg:   0 8px 32px rgba(0, 0, 0, 0.14);
  --shadow-teal: 0 4px 20px rgba(23, 195, 212, 0.35);
}

// =====================
// RESET & BASE
// =====================
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  height: 100%;
  font-family: var(--font-primary);
  font-size: var(--text-base);
  color: var(--color-text-body);
  background-color: var(--color-bg);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

---

## 8. Layout del Auth Page (Referencia)

```
┌──────────────────────────────────────────────────────────┐
│                     Auth Page                            │
│  ┌───────────────────────┐  ┌────────────────────────┐  │
│  │  bg: --color-surface  │  │  bg: --color-panel     │  │
│  │                       │  │                        │  │
│  │  Logo                 │  │  Hero Heading           │  │
│  │  H1 Heading           │  │  3D Visual / Imagen    │  │
│  │  Subtitle             │  │                        │  │
│  │                       │  │  ┌──────────────────┐  │  │
│  │  [ Input Email    ]   │  │  │  Overlay Card    │  │  │
│  │  [ Input Password ]   │  │  │  bg: panel-dark  │  │  │
│  │  [ CTA Button     ]   │  │  └──────────────────┘  │  │
│  │       ── or ──        │  │                        │  │
│  │  [ Google Button  ]   │  └────────────────────────┘  │
│  │                       │                              │
│  │  Social Proof         │                              │
│  └───────────────────────┘                              │
│          50%                         50%                 │
└──────────────────────────────────────────────────────────┘
```

---

*Documento generado: Mayo 2026 — v1.0*
