<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import { useLang } from '../composables/useLang'
import { animateThemeChange } from '../viewTransitions'

// The theme lives on <html data-theme>, set before the first paint by the script in
// index.html. Icon and label are picked in CSS, so the prerendered HTML suits both.
const { t } = useLang()
const STORAGE_KEY = 'theme'

function stored(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function toggle(e: MouseEvent) {
  const root = document.documentElement
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Not remembered; fine.
  }
  animateThemeChange(e.currentTarget as HTMLElement, () => {
    root.dataset.theme = next
  })
}

let media: MediaQueryList | undefined
function followSystem(e: MediaQueryListEvent) {
  const s = stored()
  if (s !== 'light' && s !== 'dark') document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'
}

onMounted(() => {
  media = window.matchMedia('(prefers-color-scheme: dark)')
  media.addEventListener('change', followSystem)
})
onBeforeUnmount(() => media?.removeEventListener('change', followSystem))
</script>

<template>
  <button type="button" class="icon-button theme-toggle" @click="toggle">
    <!-- Light theme: a moon, to go dark. -->
    <span class="only-light" :title="t.toDark">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <span class="visually-hidden">{{ t.toDark }}</span>
    </span>
    <!-- Dark theme: a sun, to go light. -->
    <span class="only-dark" :title="t.toLight">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <span class="visually-hidden">{{ t.toLight }}</span>
    </span>
  </button>
</template>
