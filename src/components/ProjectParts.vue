<script setup lang="ts">
import type { ProjectPart } from '../content/types'
import { site } from '../content/site'
import { fullDate } from '../content/ui'
import { useLang } from '../composables/useLang'
import { useRepoDates } from '../composables/useRepoDates'
import IconExternal from './IconExternal.vue'
import StackList from './StackList.vue'

defineProps<{ parts: ProjectPart[] }>()
const { lang, t } = useLang()
const pushedDate = useRepoDates()
</script>

<template>
  <ul class="parts">
    <li v-for="part in parts" :key="part.name.en" class="card part">
      <div class="part-head">
        <h3>{{ part.name[lang] }}</h3>
        <span class="part-access" :class="part.repo ? 'is-open' : 'is-closed'">
          {{ part.repo ? t.openSource : t.closedSource }}
        </span>
      </div>
      <p class="part-summary">{{ part.summary[lang] }}</p>
      <StackList :items="part.stack" />
      <p v-if="part.repo" class="part-links">
        <a class="repo-link" :href="`${site.github}/${part.repo}`" target="_blank" rel="noopener">
          {{ part.repo }} <IconExternal />
        </a>
        <span v-if="part.license" class="muted-small">{{ part.license }}</span>
        <span v-if="pushedDate(part.repo, null)" class="muted-small">
          {{ t.updated }} <time :datetime="pushedDate(part.repo, null)!">{{ fullDate(pushedDate(part.repo, null)!, lang) }}</time>
        </span>
      </p>
    </li>
  </ul>
</template>
