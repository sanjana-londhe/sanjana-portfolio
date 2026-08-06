import { MetadataRoute } from 'next'
import { projects } from '@/content/projects'

const base = 'https://sanjanalondhe.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base,              lastModified: new Date(), priority: 1.0 },
    { url: `${base}/about`,   lastModified: new Date(), priority: 0.8 },
    { url: `${base}/interests`, lastModified: new Date(), priority: 0.6 },
    { url: `${base}/landedalotofinterviews/sanjana`,   lastModified: new Date(), priority: 0.3 },
  ]

  const projectRoutes: MetadataRoute.Sitemap = projects.map(p => ({
    url:          `${base}/landedalotofinterviews/sanjana/work/${p.slug}`,
    lastModified: new Date(),
    priority:     0.3,
  }))

  return [...staticRoutes, ...projectRoutes]
}
