<script setup>
import { useI18n } from 'vue-i18n'
import { FlaskConical } from 'lucide-vue-next'
import VolcanoBackground from './VolcanoBackground.vue'
const { t } = useI18n()
</script>

<template>
  <section class="relative overflow-hidden bg-gradient-to-b from-primary-50 to-white">
    <VolcanoBackground />
    <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
      <span class="inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-6">
        <FlaskConical class="w-4 h-4" /> {{ t('hero.badge') }}
      </span>

      <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
        {{ t('hero.title') }}
      </h1>

      <p class="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
        {{ t('hero.subtitle') }}
      </p>

      <div class="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
        <router-link to="/lab" class="bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-700 transition-colors">
          {{ t('hero.cta1') }}
        </router-link>
        <router-link to="/experiments" class="bg-white border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
          {{ t('hero.cta2') }}
        </router-link>
      </div>
    </div>
  </section>
</template>
