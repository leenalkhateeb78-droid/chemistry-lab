<script setup>
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { FlaskConical, Menu, X, Globe } from 'lucide-vue-next'

const { t, locale } = useI18n()
const open = ref(false)

const links = computed(() => [
  { label: t('nav.home'), to: '/' },
  { label: t('nav.experiments'), to: '/experiments' },
  { label: t('nav.lab'), to: '/lab' },
  { label: t('nav.dashboard'), to: '/dashboard' },
  { label: t('nav.leaderboard'), to: '/leaderboard' },
  { label: t('nav.about'), to: '/about' },
])

function toggleLang() {
  locale.value = locale.value === 'en' ? 'ar' : 'en'
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 font-bold text-primary-600">
        <FlaskConical class="w-6 h-6" />
        <span>{{ locale === 'ar' ? 'مختبر الكيمياء الافتراضي' : 'Virtual Chemistry Lab' }}</span>
      </router-link>

      <nav class="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600">
        <router-link v-for="l in links" :key="l.to" :to="l.to" class="hover:text-primary-600 transition-colors">
          {{ l.label }}
        </router-link>
      </nav>

      <div class="hidden lg:flex items-center gap-3">
        <button @click="toggleLang" class="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-primary-600 border border-gray-200 rounded-lg px-3 py-1.5">
          <Globe class="w-4 h-4" /> {{ locale === 'ar' ? 'English' : 'العربية' }}
        </button>
        <router-link to="/login" class="text-sm font-medium text-gray-600 hover:text-primary-600">{{ t('nav.signin') }}</router-link>
        <router-link to="/register" class="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
          {{ t('nav.getstarted') }}
        </router-link>
      </div>

      <button class="lg:hidden" @click="open = !open">
        <component :is="open ? X : Menu" class="w-6 h-6 text-gray-700" />
      </button>
    </div>

    <div v-if="open" class="lg:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
      <router-link v-for="l in links" :key="l.to" :to="l.to" class="block text-gray-700" @click="open = false">
        {{ l.label }}
      </router-link>
      <button @click="toggleLang" class="flex items-center gap-1.5 text-gray-700">
        <Globe class="w-4 h-4" /> {{ locale === 'ar' ? 'English' : 'العربية' }}
      </button>
      <router-link to="/register" class="block text-center bg-primary-600 text-white py-2 rounded-lg" @click="open = false">
        {{ t('nav.getstarted') }}
      </router-link>
    </div>
  </header>
</template>
