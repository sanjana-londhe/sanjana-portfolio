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
  cover: string
  review: string
  rating?: number
}

export type TimelineEntry = {
  company: string
  role: string
  dateRange: string
  description: string
  highlights?: string[]
}
