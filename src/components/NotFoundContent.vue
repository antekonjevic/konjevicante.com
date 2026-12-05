<script setup lang="ts">
import { useLang } from '../composables/useLang'

const { t, localePath } = useLang()
</script>

<template>
  <main class="not-found">
    <h1>{{ t.notFoundTitle }}</h1>
    <p>{{ t.notFoundText }}</p>
    <p><RouterLink :to="localePath('/')">{{ t.backHome }}</RouterLink></p>
  </main>
</template>
