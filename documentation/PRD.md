# PRD — Designer Portfolio Website

---

## Overview

A personal portfolio website for a product/UX designer. The site serves as a professional identity hub — showcasing selected work, communicating design philosophy, and giving visitors a glimpse into the person behind the work. The tone is intentional, warm, and craft-focused.

**Primary audiences:**
- Hiring managers and recruiters evaluating candidates
- Design leaders and potential collaborators
- Peers exploring work for inspiration

**Primary goal:** Convert a portfolio visit into a conversation — contact, interview, or collaboration.

---

## Navigation

**Layout:** Fixed top bar, full width. Transparent at scroll-top, frosted/solid on scroll.

| Element | Detail |
|---|---|
| Logo | Left-aligned. Wordmark or monogram. Links to /. |
| Work | Scrolls to Work section on Home. Highlights active state on case study pages. |
| About Me | Links to /about. |
| Interests | Links to /interests. |
| Contact Me | CTA-styled link. Scrolls to Contact section or opens mailto / contact form. |

**Responsive:** Collapses to hamburger menu on mobile. Menu slides in from right.

---

## Home Page

### Hero Section

**Purpose:** Immediate impression — who this person is and what they do.

- Large headline (name + role, e.g. *"Product Designer crafting experiences that make sense."*)
- 2–3 sentence bio — personality, focus areas, what drives the work
- Supporting visual (portrait photo, abstract illustration, or motion graphic)
- Optional: subtle scroll indicator or animated entry

> **Behavior:** Full viewport height (100vh). Content fades or slides in on load.

---

### Companies Strip

**Purpose:** Establish credibility quickly without a wall of text.

- Section label: *"Companies I've worked with"*
- Horizontally scrolling marquee (pauses on hover) or static row of company logos
- Logos in monochrome to keep visual unity
- 6–10 logos max

---

### Work Section

**Purpose:** Showcase selected projects with enough context to earn a click.

**Layout:** Vertical stack of 3 project cards, full-width or constrained.

| Element | Detail |
|---|---|
| Thumbnail | High-quality image or short looping video (16:9 or 3:2 ratio). Full card width. |
| Title | Project name. Bold, clear hierarchy. |
| Subtext | One-line descriptor of the brief or context. |
| Impact | Quantified or qualitative outcome shown as a stat chip (e.g. "↑ 34% task completion"). |

**Hover state:**
- Cursor changes to custom cursor reading **"View Study"** (follows the mouse)
- Thumbnail dims slightly or shows a soft overlay
- Card lifts with a subtle box-shadow transition

**Click behavior:** Navigates to `/work/:project-slug` in the same tab.

---

### Work Philosophy

**Purpose:** Differentiate the designer — convey how they think, not just what they ship.

- Section heading: *"How I work"* or *"My design philosophy"*
- 2–4 short principles or beliefs (e.g. *"Design is a conversation, not a deliverable."*)
- Presented as a quote block, numbered list, or statement cards
- Optional supporting illustration

---

### Testimonials

**Purpose:** Social proof from people who've worked closely with the designer.

- 2–3 testimonial cards in a row (carousel on mobile)
- Each card: quote (2–4 sentences), name, title, company, optional headshot

---

### Contact Section

**Purpose:** Low-friction path to starting a conversation.

- Heading: *"Let's work together"* or *"Say hello"*
- Short warm copy (1–2 sentences)
- Primary CTA: Email button (`mailto:`) or minimal inline form
- Secondary links: LinkedIn, Dribbble, Read.cv, etc.

---

### Footer

- Logo or name
- Navigation links (repeat of top nav)
- Social icons
- Copyright: *"© 2026 [Name]. Designed & built with care."*

---

## Case Study Page (`/work/:project-slug`)

Triggered by clicking any project card on the Home page.

| Section | Content |
|---|---|
| Hero | Project title, one-line summary, key stats (timeline, role, platform) |
| Context | Problem statement, background, constraints |
| Process | Research, ideation, iteration — images, sketches, wireframes |
| Solution | Final designs with annotations |
| Impact | Outcomes, metrics, learnings |
| Next | Link to next project or back to home |

- Breadcrumb or back arrow returns to `/`
- Images: full-bleed or contained depending on content
- Lazy-load all heavy images

---

## About Me Page (`/about`)

**Purpose:** Let the visitor connect with the person, not just the portfolio.

### Photo + Personal Intro
- Full or half-page image (candid or professional)
- Short personal narrative — background, how they got into design, what excites them

### Skillset
- Visual representation: tag cloud, icon grid, or categorized list
- Categories: Tools (Figma, Framer), Methods (user research, systems design), Domain knowledge

### Career Path (Resume-style Timeline)
- Reverse-chronological list of roles
- Each entry: Company name, title, date range, 1–2 line description
- Downloadable PDF resume button

### Interests Teaser
- Short callout with visual preview linking to `/interests`

---

## Interests Page (`/interests`)

**Purpose:** Show the human behind the designer.

### Travel
- Photo grid or masonry layout of travel images
- Optional: caption or location label on hover

### Book Reviews
- Card layout: cover image, title, author, short personal take (2–4 sentences), optional rating
- Curated, not exhaustive

### Cat Section
- Grid or carousel of cat photos
- Light-hearted section heading

### Fun Stuff
- Side projects, playlists, experiments, things the designer finds interesting
- Flexible layout depending on content

---

## Interactions & Motion

| Interaction | Behavior |
|---|---|
| Page load | Subtle fade-in or stagger animation for hero content |
| Scroll | Elements animate in as they enter viewport (fade up) |
| Project card hover | Custom cursor ("View Study"), thumbnail overlay, card lift |
| Nav scroll | Background transitions from transparent to solid |
| Mobile nav | Slide-in drawer from right |
| Image lazy load | Blur-to-sharp fade as images load |

> **Principle:** Motion should feel considered, not decorative. Durations between 150–400ms.
