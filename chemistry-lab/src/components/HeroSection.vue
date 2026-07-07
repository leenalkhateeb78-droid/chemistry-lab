<script setup>
import { FlaskConical } from 'lucide-vue-next'
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
      <span class="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
        <FlaskConical class="w-4 h-4" /> Interactive Learning Platform
      </span>

      <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
        Chemistry That Reacts With You
      </h1>

      <p class="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
        Run beautiful, safe virtual experiments. Earn XP, unlock badges, and become a chemistry pro.
      </p>

      <div class="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <router-link to="/lab" class="bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors">
          Start Experimenting
        </router-link>
        <router-link to="/experiments" class="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
          Explore Experiments
        </router-link>
      </div>
    </div>
  </section>
</template>
