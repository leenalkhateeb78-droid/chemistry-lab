<script setup>
import { ref, computed } from 'vue'
import * as icons from 'lucide-vue-next'
import { useExperimentsStore } from '../stores/experiments'

const store = useExperimentsStore()
const active = ref('All')

const filtered = computed(() =>
  active.value === 'All'
    ? store.experiments
    : store.experiments.filter((e) => e.tag === active.value)
)

const levelColor = (level) =>
  level === 'Easy' ? 'bg-green-100 text-green-700'
  : level === 'Medium' ? 'bg-amber-100 text-amber-700'
  : 'bg-red-100 text-red-700'
</script>

<template>
  <section class="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-gray-900">Experiments</h1>
      <p class="text-gray-500 mt-2">Hand-picked to give you a great first experience in the lab.</p>
    </div>

    <div class="flex flex-wrap justify-center gap-2 mb-10">
      <button
        v-for="c in store.categories"
        :key="c"
        @click="active = c"
        :class="[
          'px-4 py-2 rounded-full text-sm font-medium border transition-colors',
          active === c
            ? 'bg-primary-600 text-white border-primary-600'
            : 'bg-white text-gray-600 border-gray-200 hover:border-primary-300',
        ]"
      >
        {{ c }}
      </button>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="e in filtered" :key="e.id" class="rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow flex flex-col">
        <div class="flex items-center justify-between mb-4">
          <div class="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center">
            <component :is="icons[e.icon]" class="w-6 h-6 text-primary-600" />
          </div>
          <span :class="['text-xs font-semibold px-2.5 py-1 rounded-full', levelColor(e.level)]">{{ e.level }}</span>
        </div>

        <h3 class="font-bold text-lg text-gray-900">{{ e.title }}</h3>
        <p class="text-sm text-gray-500 mt-2 flex-1">{{ e.desc }}</p>

        <div class="flex items-center justify-between mt-4 text-xs text-gray-400">
          <span>{{ e.tag }} - {{ e.time }}</span>
          <span class="font-semibold text-primary-600">+{{ e.xp }} XP</span>
        </div>

        <router-link to="/lab" class="mt-4 text-center bg-primary-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors">
          Start
        </router-link>
      </div>
    </div>
  </section>
</template>
