<script setup lang="ts">
import { useLang } from '../composables/useLang'
import { usePageHead } from '../composables/usePageHead'
import NotFoundContent from '../components/NotFoundContent.vue'

const { t } = useLang()
usePageHead({ title: () => t.value.notFoundTitle, description: () => t.value.notFoundText })
</script>

<template>
  <NotFoundContent />
</template>
