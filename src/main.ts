import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { prerenderPaths, routes } from './routes'
import { installViewTransitions } from './viewTransitions'
import './styles/main.css'

// A little room above an element scrolled into view.
const HEADER_OFFSET = 16

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash, top: HEADER_OFFSET }
      // Switching between Experience and Personal projects: stay put, unless the switch
      // has scrolled out of view.
      if (to.meta.view && from.meta.view) {
        const views = document.getElementById('views')
        return views && views.getBoundingClientRect().top < HEADER_OFFSET ? { el: '#views', top: HEADER_OFFSET } : false
      }
      return { top: 0 }
    },
  },
  ({ router, isClient }) => {
    if (isClient) installViewTransitions(router)
  },
)

// Read by vite-ssg at build time: project pages have a dynamic segment, so list them.
export function includedRoutes(): string[] {
  return prerenderPaths()
}
