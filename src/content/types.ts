export const LANGS = ['en', 'hr'] as const
export type Lang = (typeof LANGS)[number]

/** A value in every language the site is published in. */
export type Localized<T = string> = Record<Lang, T>

export type ProjectStatus = 'development' | 'completed'

export type StageKey =
  | 'on_github'
  | 'github_only'
  | 'not_on_github'
  | 'early'
  | 'active'
  | 'private'
  | 'live'
  | 'app_store'
  | 'app_coming_soon'

export interface Screenshot {
  /** Path under public/, e.g. /projects/dosecue/dashboard-light.jpg */
  src: string
  /** Optional dark-mode variant, shown instead of src when the site is dark. */
  srcDark?: string
  width: number
  height: number
  alt: Localized
  /** Pixel art is scaled without smoothing. */
  pixelated?: boolean
}

/** One piece of a project that is split over several repositories, some of them private. */
export interface ProjectPart {
  name: Localized
  /** One or two sentences on what this part does. */
  summary: Localized
  /** Repository name under github.com/<github_user>, or null if the code isn't public. */
  repo: string | null
  /** The license of a public part, e.g. "AGPL-3.0". */
  license?: string
  stack: string[]
}

export interface Project {
  /** URL segment: /projects/<slug> */
  slug: string
  name: string
  status: ProjectStatus
  stage: StageKey
  version?: string
  /** Repository name under github.com/<github_user>, or null while it isn't public. */
  repo: string | null
  /** Where the project runs, if it's online, with the link's text (defaults to "Open"). */
  live?: { url: string; label?: Localized }
  /** Fallback "Updated" date (YYYY-MM-DD); replaced in the browser by the latest push date. */
  updated: string | null
  /** When the project was first released, or started if it isn't out yet (YYYY-MM-DD). Orders the overview. */
  released: string
  /** The main language or technology, used by the overview's filter. */
  tech: string
  stack: string[]
  /** One short sentence for the project overview. */
  tagline: Localized
  /** One or two sentences, shown at the top of the project page. */
  summary: Localized
  /** Paragraphs for the project page. */
  description: Localized<string[]>
  /** Short highlights, shown as a list on the project page. */
  points: Localized<string[]>
  /**
   * For a project split over several repositories: each part with its own repository or none.
   * Replaces `repo` in the page header and the Stack section with a Parts section.
   */
  parts?: ProjectPart[]
  screenshots?: Screenshot[]
  /** Image for the overview; defaults to the first screenshot. Without either, a placeholder shows. */
  cover?: Screenshot
}

export interface Role {
  title: string
  company: string
  /** YYYY-MM */
  from: string
  /** YYYY-MM, or null for a current role */
  to: string | null
}
