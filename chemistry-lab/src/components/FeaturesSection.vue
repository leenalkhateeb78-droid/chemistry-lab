<script setup>
import { useI18n } from 'vue-i18n'
import { ShieldCheck, Sparkles, Trophy, Languages } from 'lucide-vue-next'
const { t } = useI18n()

const features = [
  { icon: ShieldCheck, key: 'safe' },
  { icon: Sparkles, key: 'watch' },
  { icon: Trophy, key: 'play' },
  { icon: Languages, key: 'lang' },
]
</script>

<template>
  <section class="py-20 bg-gray-50/60 backdrop-blur-sm">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-14">
        <h2 class="text-3xl font-bold text-gray-900">{{ t('features.title') }}</h2>
        <p class="text-gray-500 mt-2">{{ t('features.subtitle') }}</p>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div v-for="f in features" :key="f.key" class="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
          <div class="w-11 h-11 rounded-xl bg-primary-50 flex items-center justify-center mb-4">
            <component :is="f.icon" class="w-6 h-6 text-primary-600" />
          </div>
          <h3 class="font-semibold text-gray-900">{{ t('features.' + f.key + '.title') }}</h3>
          <p class="text-sm text-gray-500 mt-2 leading-relaxed">{{ t('features.' + f.key + '.desc') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
