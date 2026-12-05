<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Screenshot } from '../content/types'
import { useLang } from '../composables/useLang'
import ThemedImage from './ThemedImage.vue'

const props = defineProps<{ shots: Screenshot[] }>()
const { lang, t } = useLang()

// Phone screenshots sit side by side in a scrolling row; landscape images stack full width.
const portrait = computed(() => props.shots.every((s) => s.height > s.width))

const dialog = ref<HTMLDialogElement>()
const current = ref(0)
const shot = computed(() => props.shots[current.value])

function open(index: number) {
  current.value = index
  dialog.value?.showModal()
}

function step(by: number) {
  const n = props.shots.length
  current.value = (current.value + by + n) % n
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') step(1)
  else if (e.key === 'ArrowLeft') step(-1)
}

// A click on the backdrop lands on the <dialog> itself, not on its content.
function onDialogClick(e: MouseEvent) {
  if (e.target === dialog.value) dialog.value?.close()
}

const counter = computed(() =>
  t.value.imageOf.replace('{n}', String(current.value + 1)).replace('{total}', String(props.shots.length)),
)
</script>

<template>
  <ul class="gallery" :class="portrait ? 'gallery-portrait' : 'gallery-landscape'">
    <li v-for="(s, i) in shots" :key="s.src">
      <button type="button" class="gallery-item" @click="open(i)">
        <ThemedImage :shot="s" />
        <span class="visually-hidden">{{ t.enlarge }}</span>
      </button>
    </li>
  </ul>

  <dialog ref="dialog" class="lightbox" :aria-label="t.screenshots" @keydown="onKey" @click="onDialogClick">
    <figure v-if="shot" class="lightbox-figure">
      <ThemedImage :key="shot.src" :shot="shot" loading="eager" />
      <figcaption>
        <span>{{ shot.alt[lang] }}</span>
        <span v-if="shots.length > 1" class="muted-small">{{ counter }}</span>
      </figcaption>
    </figure>
    <div class="lightbox-controls">
      <template v-if="shots.length > 1">
        <button type="button" @click="step(-1)">← {{ t.previous }}</button>
        <button type="button" @click="step(1)">{{ t.next }} →</button>
      </template>
      <button type="button" class="lightbox-close" autofocus @click="dialog?.close()">{{ t.close }}</button>
    </div>
  </dialog>
</template>
