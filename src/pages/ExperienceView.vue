<script setup lang="ts">
import { roles } from '../content/roles'
import { duration, monthYear } from '../content/ui'
import { useLang } from '../composables/useLang'
import { usePageHead } from '../composables/usePageHead'

const { lang, t } = useLang()

usePageHead({
  title: () => t.value.pageTitle,
  description: () => t.value.description,
  path: '/',
})

// A role without an end date runs to the month the site was built.
const until = (to: string | null) => to ?? __BUILD_DATE__.slice(0, 7)
</script>

<template>
  <section class="view" aria-labelledby="experience-heading">
    <h2 id="experience-heading" class="visually-hidden">{{ t.experience }}</h2>
    <ol class="timeline">
      <li v-for="(r, i) in roles" :key="`${r.company}-${r.from}`" class="role" :style="{ '--i': i }">
        <span class="role-dot" aria-hidden="true"></span>
        <div class="role-body">
          <div class="role-main">
            <strong class="role-title">{{ r.title }}</strong>
            <span class="role-company">{{ r.company }}</span>
          </div>
          <div class="role-when">
            <span class="date">{{ monthYear(r.from, lang) }} — {{ r.to ? monthYear(r.to, lang) : t.present }}</span>
            <span class="role-duration">{{ duration(r.from, until(r.to), lang) }}</span>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>
