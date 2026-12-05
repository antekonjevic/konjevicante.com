<script setup lang="ts">
import { computed } from 'vue'
import { monthYear } from './content/ui'
import { useLang } from './composables/useLang'
import SiteHeader from './components/SiteHeader.vue'

const { lang, t } = useLang()
const built = computed(() => monthYear(__BUILD_DATE__.slice(0, 7), lang.value))
</script>

<template>
  <SiteHeader />
  <div class="container">
    <RouterView />
    <footer>{{ t.lastUpdated }}: {{ built }}</footer>
  </div>
</template>
