<script setup>
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const keys = ['t1', 't2', 't3']
</script>

<template>
  <section class="py-20 bg-gray-50/60 backdrop-blur-sm">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-14">
        <h2 class="text-3xl font-bold text-gray-900">{{ t('testimonials.title') }}</h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="k in keys" :key="k" class="bg-white rounded-2xl p-6 border border-gray-100">
          <p class="text-gray-600 text-sm leading-relaxed">{{ t('testimonials.' + k + '.text') }}</p>
          <div class="flex items-center gap-3 mt-5">
            <div class="w-9 h-9 rounded-full bg-primary-100 text-primary-700 font-bold flex items-center justify-center text-sm">
              {{ t('testimonials.' + k + '.name').charAt(0) }}
            </div>
            <div>
              <p class="text-sm font-semibold text-gray-900">{{ t('testimonials.' + k + '.name') }}</p>
              <p class="text-xs text-gray-400">{{ t('testimonials.' + k + '.role') }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
