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
  }
  context: string
  process: Section[]
  solution: Section[]
  impact: string
  next?: string
}

export type Project = {
  slug: string
  title: string
  subtext: string
  impact: string
  thumbnail: string
  thumbnailAlt: string
  tags: string[]
  caseStudy: CaseStudy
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
}
