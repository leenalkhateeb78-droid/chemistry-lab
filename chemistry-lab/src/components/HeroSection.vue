<script setup>
import { useI18n } from 'vue-i18n'
import { FlaskConical } from 'lucide-vue-next'
const { t } = useI18n()
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
      <span class="hero-in inline-flex items-center gap-2 bg-primary-100 text-primary-700 text-xs font-semibold px-3 py-1 rounded-full mb-6" style="animation-delay: 0ms">
        <FlaskConical class="w-4 h-4" /> {{ t('hero.badge') }}
      </span>

      <h1 class="hero-in text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight" style="animation-delay: 120ms">
        {{ t('hero.title') }}
      </h1>

      <p class="hero-in mt-6 text-lg text-gray-600 max-w-2xl mx-auto" style="animation-delay: 240ms">
        {{ t('hero.subtitle') }}
      </p>

      <div class="hero-in mt-8 flex flex-col sm:flex-row gap-4 justify-center" style="animation-delay: 360ms">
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

<style scoped>
.hero-in {
  opacity: 0;
  transform: translateY(16px);
  animation: heroFadeUp 0.7s ease-out forwards;
}
@keyframes heroFadeUp {
  to { opacity: 1; transform: translateY(0); }
}
</style>
