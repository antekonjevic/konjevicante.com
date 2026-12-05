<script setup lang="ts">
import type { Screenshot } from '../content/types'
import { useLang } from '../composables/useLang'

// Shows the dark variant when the site is dark. Both are in the HTML; CSS hides one,
// and a lazy image that's hidden is never downloaded.
withDefaults(defineProps<{ shot: Screenshot; loading?: 'lazy' | 'eager' }>(), { loading: 'lazy' })
const { lang } = useLang()
</script>

<template>
  <img
    :src="shot.src"
    :width="shot.width"
    :height="shot.height"
    :alt="shot.alt[lang]"
    :loading="loading"
    decoding="async"
    :class="{ 'only-light': shot.srcDark, pixelated: shot.pixelated }"
  />
  <img
    v-if="shot.srcDark"
    :src="shot.srcDark"
    :width="shot.width"
    :height="shot.height"
    :alt="shot.alt[lang]"
    :loading="loading"
    decoding="async"
    class="only-dark"
    :class="{ pixelated: shot.pixelated }"
  />
</template>
