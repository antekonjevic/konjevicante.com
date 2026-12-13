<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../content/types'
import { site } from '../content/site'
import { fullDate } from '../content/ui'
import { useLang } from '../composables/useLang'
import { useRepoDates } from '../composables/useRepoDates'
import IconExternal from './IconExternal.vue'

const props = defineProps<{ project: Project }>()
const { lang, t } = useLang()
const pushedDate = useRepoDates()

const partRepos = computed(() => (props.project.parts ?? []).flatMap((p) => (p.repo ? [p.repo] : [])))

// A project in parts shows the latest push to any of its public repositories.
const updated = computed(() => {
  if (props.project.parts?.length) {
    const dates = partRepos.value.map((r) => pushedDate(r, null)).filter((d): d is string => !!d)
    return dates.sort().at(-1) ?? props.project.updated
  }
  return pushedDate(props.project.repo, props.project.updated)
})
</script>

<template>
  <a v-if="project.live" class="live-link" :href="project.live.url" target="_blank" rel="noopener">
    {{ project.live.label?.[lang] ?? t.open }} <IconExternal />
  </a>
  <template v-if="project.parts?.length">
    <a class="repo-link" href="#parts">{{ t.partsLink }} <span class="arrow" aria-hidden="true">↓</span></a>
    <span v-if="updated" class="muted-small">
      {{ t.updated }} <time :datetime="updated">{{ fullDate(updated, lang) }}</time>
    </span>
  </template>
  <template v-else-if="project.repo">
    <a class="repo-link" :href="`${site.github}/${project.repo}`" target="_blank" rel="noopener">
      {{ t.repository }} <IconExternal />
    </a>
    <span v-if="updated" class="muted-small">
      {{ t.updated }} <time :datetime="updated">{{ fullDate(updated, lang) }}</time>
    </span>
  </template>
  <span v-else class="muted-small">{{ t.repoPrivate }}</span>
</template>
