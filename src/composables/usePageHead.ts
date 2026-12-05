import { computed, type MaybeRefOrGetter, toValue } from 'vue'
import { useHead } from '@unhead/vue'
import { site } from '../content/site'
import { LANGS } from '../content/types'
import { pathFor, useLang } from './useLang'

interface PageHead {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  /** Language-neutral path of the page, e.g. "/" or "/projects/dosecue/". Omit for pages that shouldn't be indexed. */
  path?: MaybeRefOrGetter<string | undefined>
}

export function usePageHead(head: PageHead) {
  const { lang } = useLang()

  useHead(
    computed(() => {
      const path = toValue(head.path)
      const title = toValue(head.title)
      const description = toValue(head.description)
      const url = path ? site.domain + pathFor(lang.value, path) : undefined

      return {
        title,
        htmlAttrs: { lang: lang.value },
        meta: [
          { name: 'description', content: description },
          { property: 'og:title', content: title },
          { property: 'og:description', content: description },
          ...(url ? [{ property: 'og:url', content: url }] : [{ name: 'robots', content: 'noindex' }]),
        ],
        link:
          path && url
            ? [
                { rel: 'canonical' as const, href: url },
                ...[...LANGS, 'x-default' as const].map((l) => ({
                  rel: 'alternate' as const,
                  hreflang: l,
                  href: site.domain + (l === 'x-default' ? path : pathFor(l, path)),
                })),
              ]
            : [],
      }
    }),
  )
}
