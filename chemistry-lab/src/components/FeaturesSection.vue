<script setup>
import { ShieldCheck, Sparkles, Trophy, Languages } from 'lucide-vue-next'

const features = [
  { icon: ShieldCheck, title: '100% Safe', desc: 'No spills or fumes — real reactions in a virtual lab.' },
  { icon: Sparkles, title: 'Watch Reactions', desc: 'Beautiful animations bring molecules to life before your eyes.' },
  { icon: Trophy, title: 'Learn by Playing', desc: 'XP points, badges, streaks, and weekly challenges.' },
  { icon: Languages, title: 'Arabic & English', desc: 'Full support for Arabic with RTL layout.' },
]
</script>

<template>
  <section class="py-20 bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-14">
        <h2 class="text-3xl font-bold text-gray-900">Why Students Love the Platform</h2>
        <p class="text-gray-500 mt-2">Everything you need to fall in love with chemistry.</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="f in features" :key="f.title" class="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div class="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
            <component :is="f.icon" class="w-6 h-6 text-primary-600" />
          </div>
          <h3 class="font-semibold text-gray-900">{{ f.title }}</h3>
          <p class="text-sm text-gray-500 mt-2 leading-relaxed">{{ f.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
