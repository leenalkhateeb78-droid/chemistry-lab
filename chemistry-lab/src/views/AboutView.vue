<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
</script>

<template>
  <section class="py-20 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">{{ t('about.title') }}</h1>
    <p class="text-gray-600 leading-relaxed">{{ t('about.body') }}</p>
  </section>
</template>
