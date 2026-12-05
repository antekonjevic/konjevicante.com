import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { Lang } from '../content/types'
import { ui } from '../content/ui'

/** Turns a language-neutral path ("/", "/projects/x/") into the path for one language. */
export function pathFor(lang: Lang, path: string): string {
  return lang === 'hr' ? `/hr${path}` : path
}

export function useLang() {
  const route = useRoute()

  const lang = computed<Lang>(() => route.meta.lang ?? (/^\/hr(\/|$)/.test(route.path) ? 'hr' : 'en'))
  const t = computed(() => ui[lang.value])
  const otherLang = computed<Lang>(() => (lang.value === 'en' ? 'hr' : 'en'))

  /** The current page without its language prefix, always ending in "/". */
  const neutralPath = computed(() => {
    const p = route.path.replace(/^\/hr(?=\/|$)/, '') || '/'
    return p.endsWith('/') ? p : `${p}/`
  })

  const localePath = (path: string) => pathFor(lang.value, path)

  return { lang, t, otherLang, neutralPath, localePath }
}
