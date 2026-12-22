import { createI18nSearchAPI } from 'fumadocs-core/search/server'
import { i18n } from '@/lib/i18n'

// All sections share one search index per language.
export const { GET } = createI18nSearchAPI('advanced', {
  i18n,
  indexes: async () => {
    // Imported on demand so all routes share one copy of the content; see lib/source.ts.
    const { changelog, reference, source } = await import('@/lib/source')
    return i18n.languages.flatMap((locale) => [
      ...[...source.getPages(locale), ...changelog.getPages(locale)].map((page) => ({
        id: page.url,
        url: page.url,
        title: page.data.title ?? page.url,
        description: page.data.description,
        structuredData: page.data.structuredData,
        tag: 'docs',
        locale
      })),
      ...reference.getPages(locale).map((page) => ({
        id: page.url,
        url: page.url,
        title: page.data.title ?? page.url,
        description: page.data.description,
        structuredData: page.data.structuredData,
        tag: 'reference',
        locale
      }))
    ])
  }
})
