<script setup lang="ts">
import { useRoute } from 'vue-router'
import { site } from '../content/site'
import { projects } from '../content/projects'
import { useLang } from '../composables/useLang'
import ContactIcon from '../components/ContactIcon.vue'

const route = useRoute()
const { t, localePath } = useLang()

const label = (url: string) => url.replace(/^https:\/\/(www\.)?/, '')
</script>

<template>
  <header class="hero">
    <h1>{{ site.name }}</h1>
    <p class="title">{{ t.title }}</p>
    <ul class="contact">
      <li><span class="chip"><ContactIcon name="location" />{{ t.location }}</span></li>
      <li>
        <a class="chip" :href="site.linkedin" target="_blank" rel="noopener me"><ContactIcon name="linkedin" />{{ label(site.linkedin) }}</a>
      </li>
      <li>
        <a class="chip" :href="site.github" target="_blank" rel="noopener me"><ContactIcon name="github" />{{ label(site.github) }}</a>
      </li>
    </ul>
  </header>

  <nav id="views" class="views" :aria-label="t.sections">
    <RouterLink
      :to="localePath('/')"
      class="view-link"
      :class="{ 'is-current': route.meta.view === 'experience' }"
      :aria-current="route.meta.view === 'experience' ? 'page' : undefined"
    >
      {{ t.experience }}
      <span v-if="route.meta.view === 'experience'" class="tab-indicator" aria-hidden="true"></span>
    </RouterLink>
    <RouterLink
      :to="localePath('/projects/')"
      class="view-link"
      :class="{ 'is-current': route.meta.view === 'projects' }"
      :aria-current="route.meta.view === 'projects' ? 'page' : undefined"
    >
      {{ t.personalProjects }} <span class="count">{{ projects.length }}</span>
      <span v-if="route.meta.view === 'projects'" class="tab-indicator" aria-hidden="true"></span>
    </RouterLink>
  </nav>

  <main>
    <RouterView />
  </main>
</template>
