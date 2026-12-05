import { ref } from 'vue'
import type { ProjectStatus } from '../content/types'

// Module state, so the filters are still set after opening a project and coming back.
// The server never changes it, so every prerendered page starts unfiltered.
const status = ref<ProjectStatus | null>(null)
const tech = ref<string | null>(null)

/** The project overview's filters: status and main technology, null meaning all. */
export function useProjectFilter() {
  return { status, tech }
}
