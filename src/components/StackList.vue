<script setup lang="ts">
import { useLang } from '../composables/useLang'

defineProps<{ items: string[] }>()
const { t } = useLang()
</script>

<template>
  <ul class="stack" :aria-label="t.stack">
    <li v-for="item in items" :key="item">{{ item }}</li>
  </ul>
</template>
