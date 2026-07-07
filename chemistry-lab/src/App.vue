<script setup>
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'

const { locale } = useI18n()

watch(locale, (val) => {
  document.documentElement.setAttribute('dir', val === 'ar' ? 'rtl' : 'ltr')
  document.documentElement.setAttribute('lang', val)
  localStorage.setItem('lang', val)
}, { immediate: true })
</script>

<template>
  <div class="font-sans min-h-screen flex flex-col">
    <NavBar />
    <main class="flex-1">
      <router-view />
    </main>
    <FooterSection />
  </div>
</template>
