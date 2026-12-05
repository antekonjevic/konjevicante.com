<script setup lang="ts">
import { computed } from 'vue'
import type { Project } from '../content/types'
import { stages } from '../content/ui'
import { useLang } from '../composables/useLang'

const props = defineProps<{ project: Project }>()
const { lang, t } = useLang()

const statusLabel = computed(() =>
  props.project.status === 'development' ? t.value.statusDevelopment : t.value.statusCompleted,
)
</script>

<template>
  <span class="status" :class="`status-${project.status}`" :title="statusLabel">
    <span class="dot" aria-hidden="true"></span>
    <span class="visually-hidden">{{ statusLabel }}: </span>
    {{ stages[project.stage][lang] }}
    <span v-if="project.version" class="version">v{{ project.version }}</span>
  </span>
</template>
