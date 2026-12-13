<script setup lang="ts">
import { computed, ref } from 'vue'
import { site } from '../content/site'
import { projects, techs } from '../content/projects'
import type { Project, ProjectStatus } from '../content/types'
import { monthYear, projectCount } from '../content/ui'
import { useLang } from '../composables/useLang'
import { usePageHead } from '../composables/usePageHead'
import { useProjectFilter } from '../composables/useProjectFilter'
import IconExternal from '../components/IconExternal.vue'
import ThemedImage from '../components/ThemedImage.vue'

const { lang, t, localePath } = useLang()

usePageHead({
  title: () => t.value.projectsPageTitle,
  description: () => t.value.projectsDescription,
  path: '/projects/',
})

const { status, tech } = useProjectFilter()

// The list fades in on arrival; once a filter is used, only the filter's own transitions run.
const touched = ref(false)

const STATUSES: ProjectStatus[] = ['development', 'completed']
const statusLabel = (s: ProjectStatus) => (s === 'development' ? t.value.statusDevelopment : t.value.statusCompleted)

const matches = (p: Project, s: ProjectStatus | null, tc: string | null) =>
  (!s || p.status === s) && (!tc || p.tech === tc)

const visible = computed(() => projects.filter((p) => matches(p, status.value, tech.value)))

// Each option's count assumes the other filter stays as it is; options that would show nothing are disabled.
const statusCount = (s: ProjectStatus | null) => projects.filter((p) => matches(p, s, tech.value)).length
const techCount = (tc: string | null) => projects.filter((p) => matches(p, status.value, tc)).length

function setStatus(s: ProjectStatus | null) {
  touched.value = true
  status.value = s
}

function setTech(tc: string | null) {
  touched.value = true
  tech.value = tc
}

const cover = (p: Project) => p.cover ?? p.screenshots?.[0]
</script>

<template>
  <section class="view" aria-labelledby="projects-heading">
    <h2 id="projects-heading" class="visually-hidden">{{ t.personalProjects }}</h2>
    <p class="section-intro">{{ t.projectsIntro }}</p>

    <div class="filters">
      <div class="filter-row" role="group" aria-labelledby="filter-status">
        <span id="filter-status" class="filter-label">{{ t.filterStatus }}</span>
        <div class="filter-options">
          <button type="button" class="filter-btn" :aria-pressed="status === null" @click="setStatus(null)">
            {{ t.filterAll }} <span class="filter-count">{{ statusCount(null) }}</span>
          </button>
          <button
            v-for="s in STATUSES"
            :key="s"
            type="button"
            class="filter-btn"
            :class="`status-${s}`"
            :aria-pressed="status === s"
            :disabled="status !== s && !statusCount(s)"
            @click="setStatus(s)"
          >
            <span class="dot" aria-hidden="true"></span>{{ statusLabel(s) }}
            <span class="filter-count">{{ statusCount(s) }}</span>
          </button>
        </div>
      </div>
      <div class="filter-row" role="group" aria-labelledby="filter-tech">
        <span id="filter-tech" class="filter-label">{{ t.filterTech }}</span>
        <div class="filter-options">
          <button type="button" class="filter-btn" :aria-pressed="tech === null" @click="setTech(null)">
            {{ t.filterAll }} <span class="filter-count">{{ techCount(null) }}</span>
          </button>
          <button
            v-for="tc in techs"
            :key="tc"
            type="button"
            class="filter-btn"
            :aria-pressed="tech === tc"
            :disabled="tech !== tc && !techCount(tc)"
            @click="setTech(tc)"
          >
            {{ tc }} <span class="filter-count">{{ techCount(tc) }}</span>
          </button>
        </div>
      </div>
    </div>

    <p class="visually-hidden" aria-live="polite">{{ touched ? projectCount(visible.length, lang) : '' }}</p>

    <TransitionGroup tag="ol" name="project" class="timeline project-timeline" :class="{ intro: !touched }">
      <li v-for="(p, i) in visible" :key="p.slug" class="project-item" :style="{ '--i': i }">
        <div class="project-item-inner">
          <span class="role-dot project-dot" :class="`status-${p.status}`" aria-hidden="true"></span>
          <article class="project-row">
            <div class="project-row-text">
              <h3 class="project-row-title">
                <RouterLink class="row-link" :to="localePath(`/projects/${p.slug}/`)">
                  <span class="vt-title" :style="{ viewTransitionName: `title-${p.slug}` }">{{ p.name }}</span>
                </RouterLink>
              </h3>
              <p class="project-row-meta">
                <span class="status-mark" :class="`status-${p.status}`">{{ statusLabel(p.status) }}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <span>{{ p.tech }}</span>
                <span class="meta-sep" aria-hidden="true">·</span>
                <time :datetime="p.released">{{ monthYear(p.released.slice(0, 7), lang) }}</time>
              </p>
              <p class="project-row-tagline">{{ p.tagline[lang] }}</p>
            </div>
            <div class="project-thumb">
              <ThemedImage v-if="cover(p)" :shot="cover(p)!" />
              <div v-else class="thumb-placeholder" :title="t.noImage">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="16" rx="2.5" />
                  <circle cx="9" cy="10" r="1.75" />
                  <path d="m3.5 18 5.5-5.5 4 4 2.5-2.5 5 5" />
                </svg>
                <span class="visually-hidden">{{ t.noImage }}</span>
              </div>
            </div>
          </article>
        </div>
      </li>
    </TransitionGroup>


    <p class="all-repos">
      <a :href="`${site.github}?tab=repositories`" target="_blank" rel="noopener">{{ t.allRepos }} <IconExternal /></a>
    </p>
  </section>
</template>
