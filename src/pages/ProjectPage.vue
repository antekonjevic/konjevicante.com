<script setup lang="ts">
import { computed } from 'vue'
import { site } from '../content/site'
import { findProject, projects } from '../content/projects'
import { useLang } from '../composables/useLang'
import { usePageHead } from '../composables/usePageHead'
import NotFoundContent from '../components/NotFoundContent.vue'
import ProjectParts from '../components/ProjectParts.vue'
import RepoMeta from '../components/RepoMeta.vue'
import ScreenshotGallery from '../components/ScreenshotGallery.vue'
import StackList from '../components/StackList.vue'
import StatusBadge from '../components/StatusBadge.vue'

const props = defineProps<{ slug: string }>()
const { lang, t, localePath } = useLang()

const project = computed(() => findProject(props.slug))

const neighbours = computed(() => {
  const i = projects.findIndex((p) => p.slug === props.slug)
  const n = projects.length
  if (i < 0) return null
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] }
})

usePageHead({
  title: () => (project.value ? `${project.value.name} — ${site.name}` : t.value.notFoundTitle),
  description: () => project.value?.summary[lang.value] ?? t.value.notFoundText,
  path: () => (project.value ? `/projects/${project.value.slug}/` : undefined),
})
</script>

<template>
  <main v-if="project" class="project-page">
    <RouterLink class="back-link" :to="localePath('/projects/')">
      <span class="arrow" aria-hidden="true">←</span> {{ t.personalProjects }}
    </RouterLink>

    <header class="project-header">
      <h1>
        <span class="vt-title" :style="{ viewTransitionName: `title-${project.slug}` }">{{ project.name }}</span>
      </h1>
      <StatusBadge :project="project" />
      <p class="lead">{{ project.summary[lang] }}</p>
      <div class="project-links">
        <RepoMeta :project="project" />
      </div>
    </header>

    <section v-if="project.screenshots?.length" class="project-section" aria-labelledby="screenshots">
      <h2 id="screenshots" class="section-heading">{{ t.screenshots }}</h2>
      <ScreenshotGallery :shots="project.screenshots" />
    </section>

    <section class="project-section" aria-labelledby="about">
      <h2 id="about" class="section-heading">{{ t.about }}</h2>
      <div class="prose">
        <p v-for="(para, i) in project.description[lang]" :key="i">{{ para }}</p>
      </div>
    </section>

    <section class="project-section" aria-labelledby="highlights">
      <h2 id="highlights" class="section-heading">{{ t.highlights }}</h2>
      <ul class="points">
        <li v-for="point in project.points[lang]" :key="point">{{ point }}</li>
      </ul>
    </section>

    <section v-if="project.parts?.length" id="parts" class="project-section" aria-labelledby="parts-heading">
      <h2 id="parts-heading" class="section-heading">{{ t.parts }}</h2>
      <ProjectParts :parts="project.parts" />
    </section>

    <section v-else class="project-section" aria-labelledby="stack">
      <h2 id="stack" class="section-heading">{{ t.stack }}</h2>
      <StackList :items="project.stack" />
    </section>

    <nav v-if="neighbours?.prev && neighbours.next" class="pager">
      <RouterLink class="card pager-link" :to="localePath(`/projects/${neighbours.prev.slug}/`)">
        <span class="muted-small"><span class="arrow" aria-hidden="true">←</span> {{ t.previous }}</span>
        <strong>{{ neighbours.prev.name }}</strong>
      </RouterLink>
      <RouterLink class="card pager-link pager-next" :to="localePath(`/projects/${neighbours.next.slug}/`)">
        <span class="muted-small">{{ t.next }} <span class="arrow" aria-hidden="true">→</span></span>
        <strong>{{ neighbours.next.name }}</strong>
      </RouterLink>
    </nav>
  </main>

  <NotFoundContent v-else />
</template>
