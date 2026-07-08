<script setup>
import { useI18n } from 'vue-i18n'
import { useExperimentsStore } from '../stores/experiments'
const { t } = useI18n()
const store = useExperimentsStore()

const items = [
  { key: 'experiments', value: '40+' },
  { key: 'students', value: '12k+' },
  { key: 'countries', value: '24' },
  { key: 'rating', value: '4.9' },
]
</script>

<template>
  <section class="border-y border-gray-100 bg-white/70 backdrop-blur-sm">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div v-for="s in items" :key="s.key">
        <p class="text-3xl font-extrabold text-primary-600">{{ s.value }}</p>
        <p class="text-sm text-gray-500 mt-1">{{ t('stats.' + s.key) }}</p>
      </div>
    </div>
  </section>
</template>
