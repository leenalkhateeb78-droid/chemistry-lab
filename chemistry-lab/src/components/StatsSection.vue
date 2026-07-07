<script setup>
import { useExperimentsStore } from '../stores/experiments'
const store = useExperimentsStore()
</script>

<template>
  <section class="border-y border-gray-100 bg-white">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      <div v-for="s in store.stats" :key="s.label">
        <p class="text-3xl font-extrabold text-primary-600">{{ s.value }}</p>
        <p class="text-sm text-gray-500 mt-1">{{ s.label }}</p>
      </div>
    </div>
  </section>
</template>
