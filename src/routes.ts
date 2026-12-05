import type { RouteRecordRaw } from 'vue-router'
import type { Lang } from './content/types'
import ProfileLayout from './pages/ProfileLayout.vue'
import ExperienceView from './pages/ExperienceView.vue'
import ProjectsView from './pages/ProjectsView.vue'
import ProjectPage from './pages/ProjectPage.vue'
import NotFoundPage from './pages/NotFoundPage.vue'
import { projects } from './content/projects'

export type ProfileView = 'experience' | 'projects'

declare module 'vue-router' {
  interface RouteMeta {
    lang?: Lang
    /** Which of the two home views this is; absent on other pages. */
    view?: ProfileView
  }
}

// English lives at the root, Croatian under /hr. Links use trailing slashes
// (/hr/, /projects/, /projects/<slug>/) because each page is built as <path>/index.html.
function pagesFor(lang: Lang, prefix: string): RouteRecordRaw[] {
  return [
    {
      path: prefix || '/',
      component: ProfileLayout,
      meta: { lang },
      children: [
        { path: '', name: `experience-${lang}`, component: ExperienceView, meta: { lang, view: 'experience' } },
        { path: 'projects', name: `projects-${lang}`, component: ProjectsView, meta: { lang, view: 'projects' } },
      ],
    },
    { path: `${prefix}/projects/:slug`, name: `project-${lang}`, component: ProjectPage, props: true, meta: { lang } },
  ]
}

export const routes: RouteRecordRaw[] = [
  ...pagesFor('en', ''),
  ...pagesFor('hr', '/hr'),
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
]

/** Every path vite-ssg renders to HTML at build time. */
export function prerenderPaths(): string[] {
  const slugs = projects.map((p) => p.slug)
  return [
    '/',
    '/projects',
    '/hr',
    '/hr/projects',
    '/404', // matched by the catch-all route; becomes 404.html
    ...slugs.map((s) => `/projects/${s}`),
    ...slugs.map((s) => `/hr/projects/${s}`),
  ]
}
