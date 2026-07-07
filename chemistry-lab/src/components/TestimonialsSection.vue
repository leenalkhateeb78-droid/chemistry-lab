<script setup>
import { useExperimentsStore } from '../stores/experiments'
const store = useExperimentsStore()
</script>

<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-14">
        <h2 class="text-3xl font-bold text-gray-900">What Students & Teachers Say</h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="t in store.testimonials" :key="t.name" class="bg-white rounded-2xl p-6 border border-gray-100">
          <p class="text-gray-600 text-sm leading-relaxed">{{ t.text }}</p>
          <div class="flex items-center gap-3 mt-5">
            <div class="w-9 h-9 rounded-full bg-primary-100 text-primary-700 font-bold flex items-center justify-center text-sm">
              {{ t.name.charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-semibold text-gray-900">{{ t.name }}</p>
              <p class="text-xs text-gray-400">{{ t.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
