export type Section = {
  heading?: string
  body: string
  image?: string
  imageAlt?: string
}

export type CaseStudy = {
  hero: {
    summary: string
    role: string
    timeline: string
    platform: string
    previewImage?: string
    previewImageAlt?: string
  }
  context: string
  process: Section[]
  solution: Section[]
  impact: string
  next?: string
}

export type Project = {
  slug: string
  wip?: boolean
  externalLink?: string
  prodExternalLink?: string
  title: string
  subtext: string
  businessImpact?: string[]
  impact: string
  thumbnail: string
  thumbnailAlt: string
  thumbnailVideo?: string
  thumbnailVideoOverlay?: string
  thumbnailVideoContain?: boolean
  tags: string[]
  caseStudy?: CaseStudy
}

export type Testimonial = {
  quote: string
  name: string
  title: string
  company: string
  avatar?: string
}

export type Company = {
  name: string
  logo: string
  role: string
}

export type Book = {
  title: string
  author: string
  /** Omitted for older reads with no cover image on file. */
  cover?: string
  /** Omitted for older reads logged by title only. */
  review?: string
  rating?: number
  /** Year read. When present on any book, the reviews rail groups by year. */
  year?: number
  /** Set for books not yet finished, so they render without a review. */
  status?: 'reading' | 'shelf'
}

export type TimelineEntry = {
  company: string
  role: string
  dateRange: string
  description: string
  highlights?: string[]
}
