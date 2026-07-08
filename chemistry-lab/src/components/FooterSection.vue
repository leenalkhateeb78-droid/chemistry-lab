<script setup>
import { useI18n } from 'vue-i18n'
import AnimatedLogo from './AnimatedLogo.vue'
const { t } = useI18n()
</script>

<template>
  <footer class="bg-gray-900 text-gray-300 py-12">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-8">
      <div>
        <div class="flex items-center gap-2 font-bold text-white mb-3">
          <AnimatedLogo :size="24" /> {{ t('siteName') }}
        </div>
        <p class="text-sm text-gray-400">{{ t('footer.tagline') }}</p>
      </div>

      <div>
        <h4 class="font-semibold text-white mb-3">{{ t('footer.product') }}</h4>
        <ul class="space-y-2 text-sm">
          <li><router-link to="/experiments" class="hover:text-white">{{ t('nav.experiments') }}</router-link></li>
          <li><router-link to="/lab" class="hover:text-white">{{ t('nav.lab') }}</router-link></li>
          <li><router-link to="/achievements" class="hover:text-white">{{ t('achievements.title') }}</router-link></li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold text-white mb-3">{{ t('footer.company') }}</h4>
        <ul class="space-y-2 text-sm">
          <li><router-link to="/about" class="hover:text-white">{{ t('nav.about') }}</router-link></li>
          <li><router-link to="/contact" class="hover:text-white">{{ t('footer.contact') }}</router-link></li>
        </ul>
      </div>
    </div>
    <p class="text-center text-xs text-gray-500 mt-10">{{ t('footer.rights') }}</p>
  </footer>
</template>
