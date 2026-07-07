<script setup>
import { computed } from 'vue'
import { FlaskConical, Droplets, Beaker, Flame, RotateCcw, Lightbulb } from 'lucide-vue-next'
import { useLabStore } from '../stores/lab'

const lab = useLabStore()

const liquidColor = computed(() => {
  if (!lab.hasIndicator) return 'bg-primary-100'
  if (lab.ph < 7) return 'bg-red-300'
  if (lab.ph > 7) return 'bg-blue-300'
  return 'bg-green-300'
})
</script>

<template>
  <section class="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-gray-900">Virtual Lab</h1>
      <p class="text-gray-500 mt-2">Mix chemicals, watch the reaction, and learn the science behind it.</p>
    </div>

    <div class="flex justify-center mb-10">
      <div class="relative w-40 h-52 border-4 border-gray-300 rounded-b-3xl rounded-t-lg overflow-hidden bg-white">
        <div :class="['absolute bottom-0 left-0 right-0 transition-all duration-500', liquidColor]" style="height: 60%">
          <div class="w-full h-full opacity-60 animate-pulse"></div>
        </div>
        <FlaskConical class="absolute inset-0 m-auto w-10 h-10 text-gray-300" />
      </div>
    </div>

    <div class="flex flex-wrap justify-center gap-3 mb-10">
      <button @click="lab.addHCl" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
        <Droplets class="w-4 h-4 text-red-500" /> Add HCl
      </button>
      <button @click="lab.addNaOH" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
        <Droplets class="w-4 h-4 text-blue-500" /> Add NaOH
      </button>
      <button @click="lab.addIndicator" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
        <Beaker class="w-4 h-4 text-purple-500" /> Add Indicator
      </button>
      <button @click="lab.heat" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
        <Flame class="w-4 h-4 text-orange-500" /> Heat
      </button>
      <button @click="lab.reset" class="flex items-center gap-2 bg-gray-100 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-200 transition-colors">
        <RotateCcw class="w-4 h-4 text-gray-500" /> Reset
      </button>
    </div>

    <div class="grid sm:grid-cols-2 gap-4 mb-8">
      <div class="bg-white border border-gray-100 rounded-xl p-5 text-center">
        <p class="text-xs text-gray-400 mb-1">pH Level</p>
        <p class="text-3xl font-extrabold text-primary-600">{{ lab.ph }}</p>
      </div>
      <div class="bg-white border border-gray-100 rounded-xl p-5 text-center">
        <p class="text-xs text-gray-400 mb-1">Temperature</p>
        <p class="text-3xl font-extrabold text-orange-500">{{ lab.temperature }}C</p>
      </div>
    </div>

    <div class="bg-primary-50 border border-primary-100 rounded-xl p-5 flex items-start gap-3">
      <Lightbulb class="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
      <p class="text-sm text-primary-800">{{ lab.status }}</p>
    </div>
  </section>
</template>
