import { nextTick } from 'vue'
import type { Router } from 'vue-router'

// Page changes run inside the View Transitions API where the browser has it: the old
// page is captured, the route changes, and the browser animates between the two.
// Elements with the same view-transition-name on both pages (a project's title, the
// tab underline, the language highlight) move from one place to the other.
// Browsers without it, and visitors who prefer reduced motion, get a plain swap.

export function canAnimate(): boolean {
  return (
    typeof document !== 'undefined' &&
    'startViewTransition' in document &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function installViewTransitions(router: Router) {
  let finish: (() => void) | undefined

  router.beforeResolve((to, from) => {
    // Not on the first load, and not when only the hash changes.
    if (!from.matched.length || to.path === from.path || !canAnimate()) return
    const root = document.documentElement
    const bar = document.querySelector('.topbar')
    root.classList.toggle('vt-bar-hidden', !!bar && bar.getBoundingClientRect().bottom <= 0)
    return new Promise<void>((resolve) => {
      const transition = document.startViewTransition(() => {
        resolve()
        return new Promise<void>((done) => (finish = done))
      })
      transition.finished.finally(() => root.classList.remove('vt-bar-hidden'))
    })
  })

  // Runs after every navigation, including failed ones, so a transition never hangs.
  router.afterEach(() => {
    const done = finish
    finish = undefined
    if (done) nextTick(done)
  })
}

/** Switches the theme with a circle that grows from the given element. */
export function animateThemeChange(from: HTMLElement, apply: () => void) {
  if (!canAnimate()) return apply()

  const rect = from.getBoundingClientRect()
  const x = rect.left + rect.width / 2
  const y = rect.top + rect.height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
  const root = document.documentElement

  root.classList.add('theme-transition')
  const transition = document.startViewTransition(apply)
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 550, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
    )
  })
  transition.finished.finally(() => root.classList.remove('theme-transition'))
}
