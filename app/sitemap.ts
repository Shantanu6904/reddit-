import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://abhivyakti.app'

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'hourly' as const, priority: 1.0 },
    { url: `${baseUrl}/explore`, lastModified: new Date(), changeFrequency: 'hourly' as const, priority: 0.9 },
    { url: `${baseUrl}/search`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.7 },
    { url: `${baseUrl}/notifications`, lastModified: new Date(), changeFrequency: 'daily' as const, priority: 0.3 },
    { url: `${baseUrl}/settings`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.2 },
  ]

  const categories = ['कविता', 'कथा', 'कला'].map(cat => ({
    url: `${baseUrl}/explore?category=${encodeURIComponent(cat)}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...categories]
}
