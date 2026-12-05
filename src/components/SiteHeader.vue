<script setup lang="ts">
import { useRoute } from 'vue-router'
import { site } from '../content/site'
import { useLang } from '../composables/useLang'
import LangSwitch from './LangSwitch.vue'
import ThemeToggle from './ThemeToggle.vue'

const route = useRoute()
const { t, localePath } = useLang()
</script>

<template>
  <header class="topbar">
    <div class="topbar-inner">
      <RouterLink class="brand" :to="localePath('/')" :aria-label="`${site.name} — ${t.home}`">
        <span class="monogram" aria-hidden="true">AK</span>
        <!-- The home views show the name large right below, so only other pages repeat it here. -->
        <span v-if="!route.meta.view" class="brand-name">{{ site.name }}</span>
      </RouterLink>
      <div class="topbar-controls">
        <LangSwitch />
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
