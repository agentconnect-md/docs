import type { MetadataRoute } from 'next'
import { channel } from '@/lib/channel'
import { i18n } from '@/lib/i18n'
import { pageAlternates } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (channel.id !== 'prod') return []
  // Imported on demand so all routes share one copy of the content; see lib/source.ts.
  const { changelog, reference, source } = await import('@/lib/source')
  return [source, reference, changelog].flatMap((loader) =>
    loader.getPages(i18n.defaultLanguage).flatMap((page) => {
      const { languages } = pageAlternates(loader, page.slugs, i18n.defaultLanguage)
      return Object.entries(languages).filter(([lang]) => lang !== 'x-default').map(([, url]) => ({ url, alternates: { languages } }))
    })
  )
}
