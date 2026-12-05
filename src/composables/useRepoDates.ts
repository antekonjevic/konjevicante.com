import { onMounted, reactive } from 'vue'
import { site } from '../content/site'

// Latest push date per repository, from the GitHub API. Fetched once per visit
// (and cached for the browser session, since the API allows 60 requests an hour
// without a token). Until it arrives, or if it fails, the date in the content stays.
const pushed = reactive<Record<string, string>>({})
let requested = false
const CACHE_KEY = 'repo-pushed'

function load() {
  if (requested) return
  requested = true

  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (cached) {
      Object.assign(pushed, JSON.parse(cached))
      return
    }
  } catch {
    // Storage blocked: fetch instead.
  }

  fetch(`https://api.github.com/users/${site.githubUser}/repos?per_page=100`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
    .then((res) => (res.ok ? res.json() : []))
    .then((repos: { name: string; pushed_at: string }[]) => {
      for (const r of repos) pushed[r.name] = r.pushed_at.slice(0, 10)
      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify(pushed))
      } catch {
        // Not cached; fine.
      }
    })
    .catch(() => {})
}

/** Returns a lookup for a repository's latest push date, falling back to the given date. */
export function useRepoDates() {
  onMounted(load)
  return (repo: string | null, fallback: string | null): string | null => (repo ? pushed[repo] : undefined) ?? fallback
}
