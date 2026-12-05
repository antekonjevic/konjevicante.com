<script setup lang="ts">
import { LANGS } from '../content/types'
import { langNames } from '../content/ui'
import { pathFor, useLang } from '../composables/useLang'

const { lang, t, neutralPath } = useLang()
</script>

<template>
  <nav class="segmented" :aria-label="t.language">
    <RouterLink
      v-for="l in LANGS"
      :key="l"
      :to="pathFor(l, neutralPath)"
      :hreflang="l"
      :lang="l"
      :title="langNames[l]"
      :aria-label="langNames[l]"
      :class="{ 'is-current': l === lang }"
      :aria-current="l === lang ? 'true' : undefined"
    >
      <span v-if="l === lang" class="seg-pill" aria-hidden="true"></span>
      <!-- Named too, so during a page change the label is drawn above the sliding highlight. -->
      <span class="seg-label" :style="{ viewTransitionName: `lang-label-${l}` }">{{ l.toUpperCase() }}</span>
    </RouterLink>
  </nav>
</template>
