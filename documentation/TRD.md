# TRD — Designer Portfolio Website
**Based on:** PRD — Designer Portfolio Website  
**Date:** 2026-05-07  
**Status:** Draft

---

## 1. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router) | Static generation, file-based routing, image optimisation, Vercel-native |
| Language | TypeScript | Type safety across data models and components |
| Styling | Tailwind CSS v4 | Utility-first, consistent spacing/colour tokens, no runtime cost |
| Animations | Framer Motion | Declarative scroll-triggered animations, custom cursor, page transitions |
| Fonts | `next/font` | Zero layout shift, self-hosted, subset automatically |
| Images | `next/image` | Automatic WebP conversion, lazy loading, blur placeholder |
| Hosting | Vercel | Zero-config Next.js, preview deployments, analytics built-in |
| Analytics | Vercel Analytics | Privacy-friendly, no extra setup |
| Content | TypeScript data files | No CMS needed for v1; easy to migrate later |

---

## 2. Project Structure

```
/
├── app/
│   ├── layout.tsx              # Root layout — nav, footer, custom cursor
│   ├── page.tsx                # Home page
│   ├── about/
│   │   └── page.tsx
│   ├── interests/
│   │   └── page.tsx
│   └── work/
│       └── [slug]/
│           └── page.tsx        # Dynamic case study route
├── components/
│   ├── layout/
│   │   ├── Nav.tsx
│   │   └── Footer.tsx
│   ├── cursor/
│   │   └── CustomCursor.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── CompaniesStrip.tsx
│   │   ├── WorkSection.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Philosophy.tsx
│   │   ├── Testimonials.tsx
│   │   └── Contact.tsx
│   ├── work/
│   │   └── CaseStudyLayout.tsx
│   ├── about/
│   │   ├── Timeline.tsx
│   │   └── SkillGrid.tsx
│   ├── interests/
│   │   ├── PhotoGrid.tsx
│   │   ├── BookCard.tsx
│   │   └── FunStuff.tsx
│   └── ui/
│       ├── AnimateIn.tsx       # Reusable scroll-triggered fade-up wrapper
│       └── StatChip.tsx        # Impact stat tag
├── content/
│   ├── projects.ts
│   ├── testimonials.ts
│   ├── companies.ts
│   ├── books.ts
│   └── timeline.ts
├── lib/
│   └── utils.ts
├── public/
│   ├── images/
│   └── resume.pdf
└── styles/
    └── globals.css
```

---

## 3. Routing

| Route | Page | Generation |
|---|---|---|
| `/` | Home | Static (SSG) |
| `/work/[slug]` | Case Study | Static (SSG) — `generateStaticParams` from `content/projects.ts` |
| `/about` | About Me | Static (SSG) |
| `/interests` | Interests | Static (SSG) |

All pages are statically generated at build time. No server-side data fetching required for v1.

---

## 4. Data Models

### Project
```ts
type Project = {
  slug: string
  title: string
  subtext: string
  impact: string
  thumbnail: string          // path under /public/images/
  thumbnailAlt: string
  tags: string[]
  caseStudy: CaseStudy
}

type CaseStudy = {
  hero: { summary: string; role: string; timeline: string; platform: string }
  context: string
  process: Section[]
  solution: Section[]
  impact: string
  next?: string              // slug of next project
}

type Section = {
  heading?: string
  body: string
  image?: string
  imageAlt?: string
}
```

### Testimonial
```ts
type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
  avatar?: string
}
```

### Company
```ts
type Company = {
  name: string
  logo: string               // SVG path — monochrome
}
```

### Book
```ts
type Book = {
  title: string
  author: string
  cover: string
  review: string
  rating?: number            // 1–5
}
```

### TimelineEntry
```ts
type TimelineEntry = {
  company: string
  role: string
  dateRange: string
  description: string
}
```

---

## 5. Component Specifications

### CustomCursor
- Mounts once in `app/layout.tsx`
- Sets `cursor: none` on `<body>` via global CSS
- Tracks `mousemove` with `requestAnimationFrame` for smooth movement
- Renders a small dot (default state) + a pill label reading **"View Study"**
- Label fades in/scales up when `data-cursor="view-study"` is present on the hovered element
- ProjectCard sets this attribute on its wrapper div

```ts
// Usage on ProjectCard
<div data-cursor="view-study" ...>
```

### AnimateIn
- Wraps any child and fades it up when it enters the viewport
- Uses Framer Motion `useInView` with `{ once: true, margin: "-80px" }`
- Props: `delay?: number`, `duration?: number`, `className?: string`

```tsx
<AnimateIn delay={0.1}>
  <ProjectCard ... />
</AnimateIn>
```

### CompaniesStrip
- If ≤ 8 logos: static centered flex row
- If > 8 logos: CSS marquee using `animation: marquee linear infinite`
- Pauses animation on `hover` via `animation-play-state: paused`
- Logos rendered as `<img>` (SVG inline or `next/image`) with `alt={company.name}`

### ProjectCard
- Full-width card with 16:9 thumbnail
- On hover:
  - Thumbnail: `brightness(0.85)` transition (200ms ease)
  - Card: `translateY(-4px)` + `box-shadow` deepens (250ms ease)
  - Cursor switches to "View Study" state
- Wraps in `<Link href={/work/${project.slug}}>` — no JS navigation handler needed

### Nav
- `position: fixed`, `top: 0`, `z-index: 50`, full width
- Transparent (`bg-transparent`) when `scrollY === 0`
- Switches to `backdrop-blur-md bg-white/80` when `scrollY > 10` (tracked via `useScrollPosition`)
- Active link detection via `usePathname()`
- Mobile: hidden links, hamburger icon → slide-in drawer (Framer Motion `AnimatePresence`)

---

## 6. Animation Specifications

| Animation | Implementation | Duration | Easing |
|---|---|---|---|
| Page load hero fade-in | Framer Motion `initial/animate` | 600ms | `easeOut` |
| Scroll reveal (fade up) | `AnimateIn` component, Framer Motion | 500ms | `easeOut` |
| Project card hover lift | CSS `transition` on `transform` + `box-shadow` | 250ms | `ease` |
| Thumbnail hover dim | CSS `filter: brightness()` transition | 200ms | `ease` |
| Custom cursor movement | `requestAnimationFrame` lerp | — | Smooth follow |
| Cursor label fade-in | Framer Motion `AnimatePresence` | 150ms | `easeOut` |
| Nav background transition | CSS `transition` on `background`, `backdrop-filter` | 300ms | `ease` |
| Mobile menu slide-in | Framer Motion `x: "100%" → 0` | 300ms | `easeInOut` |
| Companies marquee | CSS `@keyframes marquee` | `var(--duration)` | `linear` |
| Image lazy load | `next/image` blur placeholder → sharp | ~200ms | Auto |

---

## 7. SEO & Metadata

Each page exports a `generateMetadata` function (or static `metadata` object):

```ts
// app/page.tsx
export const metadata: Metadata = {
  title: 'Sanjana Londhe — Product Designer',
  description: '...',
  openGraph: {
    title: '...',
    description: '...',
    images: [{ url: '/og-home.png', width: 1200, height: 630 }],
  },
}
```

- Each case study generates its own OG image (static PNG per project)
- `app/sitemap.ts` exports all routes + project slugs
- `app/robots.ts` allows all, points to sitemap

---

## 8. Performance Requirements

| Metric | Target |
|---|---|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 90 |
| Lighthouse SEO | ≥ 95 |
| Largest Contentful Paint | < 2.5s |
| Cumulative Layout Shift | < 0.1 |
| First Input Delay | < 100ms |
| Total bundle (first load JS) | < 150kB gzipped |

**Strategies:**
- All pages statically generated — no server round-trip
- `next/image` handles responsive sizing, WebP, and lazy loading
- `next/font` eliminates FOUT and external font requests
- Framer Motion tree-shaken; only import used hooks
- No third-party scripts in the critical path (analytics deferred)
- `<CompaniesStrip>` SVG logos inlined or served from same origin

---

## 9. Accessibility (WCAG 2.1 AA)

| Requirement | Implementation |
|---|---|
| Keyboard navigation | All interactive elements reachable via Tab; custom cursor does not block focus |
| Focus styles | Visible `outline` on all focusable elements (not removed, only restyled) |
| Skip link | `<a href="#main-content">` as first DOM element in layout |
| Colour contrast | All text ≥ 4.5:1 against background; verified with Figma / browser DevTools |
| Alt text | Required on all `<Image>` and `<img>` elements; decorative images use `alt=""` |
| Semantic HTML | `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` used correctly |
| ARIA | `aria-label` on icon-only buttons; `aria-current="page"` on active nav link |
| Reduced motion | All Framer Motion animations respect `prefers-reduced-motion` via `useReducedMotion` |
| Custom cursor | Hidden from assistive technology; native cursor logic unaffected |

---

## 10. Responsive Breakpoints

Using Tailwind's default scale:

| Breakpoint | Width | Layout notes |
|---|---|---|
| Default (mobile) | < 640px | Single column, hamburger nav, stacked cards |
| `sm` | ≥ 640px | Minor spacing adjustments |
| `md` | ≥ 768px | Two-column layouts where applicable |
| `lg` | ≥ 1024px | Full nav visible, 3-card row for testimonials |
| `xl` | ≥ 1280px | Max content width 1200px centred |

---

## 11. Image Handling

- All project thumbnails: minimum 1600×900px source, WebP preferred
- All photos (travel, cats, profile): minimum 1200px wide source
- Book covers: minimum 300×450px
- Company logos: SVG only (vector, monochrome)
- OG images: 1200×630px PNG, one per page
- Resume: PDF served from `/public/resume.pdf` with `Content-Disposition: inline`

All images go through `next/image`:
```tsx
<Image
  src="/images/project-1.webp"
  alt="..."
  width={1600}
  height={900}
  className="..."
  placeholder="blur"
  blurDataURL="..."   // generated at build time or provided as small base64
/>
```

---

## 12. Environment & Deployment

| Item | Detail |
|---|---|
| Node version | 24 LTS |
| Package manager | pnpm |
| Build command | `pnpm build` |
| Output | Static export via Next.js (`output: 'export'` optional) or Vercel serverless |
| Hosting | Vercel — auto-deploys on push to `main` |
| Preview deployments | Auto-generated per PR / branch |
| Domain | Custom domain configured in Vercel dashboard |
| Environment variables | None required for v1 (no external APIs) |

---

## 13. Out of Scope (v1)

- CMS integration (Sanity, Contentful, etc.)
- Contact form backend / email service
- Password-protected case studies
- Dark mode
- Blog / writing section
- Multi-language support
- Search

---

## 14. Build & Dev Commands

```bash
pnpm install          # install dependencies
pnpm dev              # local dev server at localhost:3000
pnpm build            # production build
pnpm lint             # ESLint
pnpm typecheck        # tsc --noEmit
```

---

## 15. Dependency List

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "framer-motion": "^11.0.0",
    "@vercel/analytics": "^1.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^19.0.0",
    "@types/node": "^22.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/typography": "^0.5.0",
    "eslint": "^9.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```
