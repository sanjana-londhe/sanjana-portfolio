# Design System
**Based on:** exploration/1.html  
**Style:** Minimal documentation layout (Langfuse-inspired)  
**Date:** 2026-05-07

---

## Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `--black` | `#111111` | Primary text, logo, active states, buttons |
| `--text-primary` | `#111111` | All main headings and body text |
| `--text-secondary` | `#555555` | Body copy, descriptions, prose paragraphs |
| `--text-muted` | `#888888` | Labels, breadcrumbs, sidebar group headings, meta |
| `--bg` | `#ffffff` | Page background |
| `--bg-secondary` | `#f9f9f7` | Callout boxes, contact block, search bar |
| `--active-bg` | `#f2f2ef` | Sidebar hover + active background |
| `--border` | `#e4e4e0` | All borders — nav, sidebar, dividers, cards |

### Semantic colours (components only)

| Usage | Value |
|---|---|
| Impact chip background | `#eef5ee` |
| Impact chip text | `#2c6a34` |
| Callout left border | `#111111` (3px solid) |
| Contact button hover | `#333333` |
| Breadcrumb separator | `#e4e4e0` |
| Scrollbar thumb | `#e4e4e0` |

---

## Typography

**Font family:** `Inter` (Google Fonts)  
**Weights loaded:** 300, 400, 500, 600  
**Base font size:** 14px on `<body>`  
**Anti-aliasing:** `-webkit-font-smoothing: antialiased`

### Type scale

| Role | Size | Weight | Tracking | Line height |
|---|---|---|---|---|
| Nav logo | 15px | 600 | -0.02em | — |
| Nav link | 13px | 400 | 0.01em | — |
| Nav section title | 13px | 400 | — | — |
| Sidebar group label | 11px | 600 | 0.08em | — |
| Sidebar item | 13px | 400 (500 active) | — | — |
| Breadcrumb | 12px | 400 | — | — |
| Page title (h1) | 30px | 600 | -0.025em | 1.15 |
| Page description | 15px | 400 | — | 1.7 |
| Section heading (h2) | 18px | 600 | -0.015em | — |
| Sub-heading (h3) | 15px | 600 | -0.01em | — |
| Prose body (p) | 14.5px | 400 | — | 1.8 |
| List item | 14.5px | 400 | — | 1.8 |
| Callout text | 14px | 400 | — | 1.7 |
| Principle number | 11px | 500 | — | — |
| Principle heading | 14px | 600 | -0.01em | — |
| Principle body | 13.5px | 400 | — | 1.75 |
| Project title | 14px | 500 | — | — |
| Project subtext | 13px | 400 | — | — |
| Impact chip | 11px | 400 | — | — |
| Testimonial quote | 14px | 400 italic | — | 1.75 |
| Testimonial attribution | 12px | 400 | — | — |
| Contact heading | 16px | 600 | — | — |
| Contact body | 14px | 400 | — | 1.7 |
| Contact button | 13px | 500 | — | — |
| Page nav label | 11px | 400 | — | — |
| Page nav title | 13px | 500 | — | — |
| Company tag | 12px | 400 | — | — |
| Search bar text | 12px | 400 | — | — |

---

## Layout

### Grid

- **Max content width (nav):** 1400px
- **Max prose width:** 680px
- **Main content padding:** 0 32px 80px
- **Prose padding top:** 40px
- **Body layout:** `display: flex` — sidebar + main

### Dimensions

| Variable | Value |
|---|---|
| `--nav-h` | 56px |
| `--sidebar-w` | 256px |

---

## Navigation

**Position:** `sticky`, `top: 0`, `z-index: 50`  
**Height:** 56px  
**Background:** `rgba(255,255,255,0.88)` with `backdrop-filter: blur(14px)`  
**Border:** `1px solid #e4e4e0` on bottom

### Nav structure (left to right)
1. **Logo** — `font-size: 15px`, `font-weight: 600`, `letter-spacing: -0.02em`
2. **Vertical divider** — `1px × 18px`, color `#e4e4e0`
3. **Section title** — `13px`, `color: #888`
4. **Spacer (flex: 1)**
5. **Nav links** — `13px`, `color: #555`, `padding: 5px 10px`, `border-radius: 6px`
6. **Search bar** — `border: 1px solid #e4e4e0`, `border-radius: 7px`, `padding: 5px 10px`, `background: #f9f9f7`, `min-width: 160px`

**Link hover:** `background: #f2f2ef`, `color: #111`  
**Transition:** `background 0.15s, color 0.15s`

---

## Sidebar

**Width:** 256px  
**Position:** `sticky`, `top: 56px`  
**Height:** `calc(100vh - 56px)`  
**Border:** `1px solid #e4e4e0` on right  
**Padding:** `20px 0`  
**Overflow:** `auto` (custom scrollbar — 4px wide, thumb `#e4e4e0`)

### Sidebar anatomy

| Element | Spec |
|---|---|
| Group label | `11px`, `font-weight: 600`, `letter-spacing: 0.08em`, uppercase, `color: #888`, `padding: 8px 20px 4px` |
| Item | `13px`, `color: #555`, `padding: 6px 20px`, full width |
| Item hover | `background: #f2f2ef`, `color: #111` |
| Item active | `background: #f2f2ef`, `color: #111`, `font-weight: 500` |
| Indent level 1 | `padding-left: 36px` |
| Indent level 2 | `padding-left: 52px` |
| Chevron | `12×12px`, `color: #888`, rotates `90deg` when open, `transition: transform 0.2s` |
| Divider | `border-top: 1px solid #e4e4e0`, `margin: 12px 0` |

**Transition:** `background 0.12s, color 0.12s`

---

## Breadcrumb

```
Portfolio  ›  Home Page  ›  Current section
```

- `font-size: 12px`
- `color: #888`
- `margin-bottom: 32px`
- Separator `›` — `color: #e4e4e0`
- Links: `color: #888`, hover → `color: #111`

---

## Prose Content

### Page title (h1)
- `font-size: 30px`, `font-weight: 600`, `letter-spacing: -0.025em`, `line-height: 1.15`
- `margin-bottom: 12px`

### Page description
- `font-size: 15px`, `color: #555`, `line-height: 1.7`
- `margin-bottom: 36px`, `padding-bottom: 36px`
- `border-bottom: 1px solid #e4e4e0`

### Section heading (h2)
- `font-size: 18px`, `font-weight: 600`, `letter-spacing: -0.015em`
- `margin-top: 40px`, `margin-bottom: 14px`
- `scroll-margin-top: 80px`
- Anchor `#` link fades in on hover (`opacity: 0 → 1`, `transition: 0.15s`)

### Sub-heading (h3)
- `font-size: 15px`, `font-weight: 600`, `letter-spacing: -0.01em`
- `margin-top: 28px`, `margin-bottom: 10px`

### Body paragraph
- `font-size: 14.5px`, `line-height: 1.8`, `color: #555`
- `margin-bottom: 14px`

### Lists
- `padding-left: 20px`, `margin-bottom: 16px`
- List item: same as body paragraph + `margin-bottom: 4px`

---

## Components

### Callout box
```
background:   #f9f9f7
border:       1px solid #e4e4e0
border-left:  3px solid #111
border-radius: 8px
padding:      16px 20px
margin:       20px 0
font-size:    14px
line-height:  1.7
color:        #555
```
`<strong>` inside callout → `color: #111`

---

### Principle row
```
display: grid
grid-template-columns: 28px 1fr
gap: 0 16px
padding: 20px 0
border-bottom: 1px solid #e4e4e0
```
First row: `border-top: 1px solid #e4e4e0`

| Sub-element | Spec |
|---|---|
| Number | `11px`, `font-weight: 500`, `color: #888`, `padding-top: 3px` |
| Heading | `14px`, `font-weight: 600`, `letter-spacing: -0.01em`, `margin-bottom: 6px` |
| Body | `13.5px`, `line-height: 1.75`, `color: #555` |

---

### Project row
```
display: flex
justify-content: space-between
align-items: center
padding: 16px 0
border-bottom: 1px solid #e4e4e0
gap: 16px
```
First row: `border-top: 1px solid #e4e4e0`

| Sub-element | Spec |
|---|---|
| Title | `14px`, `font-weight: 500`, `margin-bottom: 3px` |
| Subtext | `13px`, `color: #888` |
| Impact chip | `11px`, `background: #eef5ee`, `color: #2c6a34`, `border-radius: 99px`, `padding: 4px 12px`, `flex-shrink: 0` |

---

### Testimonial row
```
padding: 20px 0
border-bottom: 1px solid #e4e4e0
```
First row: `border-top: 1px solid #e4e4e0`

| Sub-element | Spec |
|---|---|
| Quote | `14px`, italic, `color: #555`, `line-height: 1.75`, `margin-bottom: 10px` |
| Attribution | `12px`, `color: #888` — name in `font-weight: 500`, `color: #111` |

---

### Contact block
```
background:    #f9f9f7
border:        1px solid #e4e4e0
border-radius: 10px
padding:       28px 24px
margin-top:    16px
```

| Sub-element | Spec |
|---|---|
| Heading | `16px`, `font-weight: 600`, `margin-bottom: 8px` |
| Body | `14px`, `color: #555`, `line-height: 1.7`, `margin-bottom: 20px` |
| Button | `background: #111`, `color: #fff`, `13px`, `font-weight: 500`, `padding: 9px 20px`, `border-radius: 7px` |
| Button hover | `background: #333` |
| Social links | `13px`, `color: #888`, hover → `color: #111`, `gap: 16px` |

---

### Company tag
```
font-size:    12px
color:        #888
border:       1px solid #e4e4e0
border-radius: 6px
padding:      4px 12px
```
Tags row: `display: flex`, `flex-wrap: wrap`, `gap: 8px`, `margin: 12px 0`

---

### Page nav (prev / next)
```
display: flex
justify-content: space-between
margin-top: 48px
padding-top: 24px
border-top: 1px solid #e4e4e0
```

| Sub-element | Spec |
|---|---|
| Direction label | `11px`, `color: #888` |
| Page title | `13px`, `font-weight: 500`, `color: #111` |

---

## Spacing Scale

| Step | Value | Used for |
|---|---|---|
| 4px | 4px | Gap between sidebar items |
| 6px | 6px | Sidebar item gap, chip padding (vertical) |
| 8px | 8px | Callout border-left width, anchor gap, sidebar section margin |
| 12px | 12px | Chip padding (horizontal), nav left gap, company tag padding |
| 14px | 14px | Principle body margin, prose paragraph margin |
| 16px | 16px | Principle grid gap, project row gap, social link gap |
| 20px | 20px | Sidebar padding (horizontal), callout padding, principle row padding |
| 24px | 24px | Nav padding, contact block padding, page nav padding-top |
| 28px | 28px | Principle number column, h3 margin-top |
| 32px | 32px | Main padding (horizontal), breadcrumb margin-bottom |
| 36px | 36px | Page desc margin + padding bottom |
| 40px | 40px | Prose padding-top, h2 margin-top |
| 48px | 48px | Page nav margin-top |
| 56px | 56px | Nav height |
| 80px | 80px | Main padding-bottom |

---

## Borders & Radius

| Element | Radius |
|---|---|
| Nav link hover | 6px |
| Nav search bar | 7px |
| Contact button | 7px |
| Contact block | 10px |
| Callout box | 8px |
| Impact chip | 99px (pill) |
| Company tag | 6px |
| Sidebar scrollbar thumb | 99px |

**Border weight:** `1px solid #e4e4e0` everywhere  
**Exception:** Callout left border — `3px solid #111`

---

## Transitions

| Interaction | Property | Duration |
|---|---|---|
| Nav link hover | `background`, `color` | 150ms |
| Sidebar item hover | `background`, `color` | 120ms |
| Sidebar chevron rotate | `transform` | 200ms |
| Anchor `#` fade in | `opacity` | 150ms |
| Contact button hover | `background` | 150ms |
| Social link hover | `color` | 150ms |
| Active sidebar scroll | JS `classList` swap | Instant |

---

## Scroll behaviour

- `html { scroll-behavior: smooth }`
- Section headings use `scroll-margin-top: 80px` to offset sticky nav
- Sidebar active state updates on `window.scroll` — tracks current section and swaps `.active` class

---

## Rules to follow

1. **No decorative elements.** No gradients, textures, illustrations, or colour fills on backgrounds. White + `#f9f9f7` only.
2. **All separation via borders.** Sections are divided by `1px solid #e4e4e0`, never by background colour changes.
3. **Colour is functional.** The only non-neutral colour is the green impact chip (`#eef5ee / #2c6a34`). Introduce no other accent colours.
4. **Typography does the work.** Hierarchy comes from size, weight, and tracking — not colour.
5. **Spacing is consistent.** Use the spacing scale above. Do not introduce arbitrary values.
6. **Border radius stays small.** Max 10px on blocks, 99px only for pills. No large rounded cards.
7. **Transitions are subtle.** 120–200ms only. No bounce, spring, or slide animations.
8. **Prose width is capped at 680px.** Never let reading lines go wider.
9. **Sidebar is sticky.** Always visible on desktop. On mobile, collapse to a top nav drawer.
10. **Active state = background `#f2f2ef` + `font-weight: 500`.** Never use an underline or colour change as the sole active indicator.
