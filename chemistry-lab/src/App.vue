<script setup>
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import NavBar from './components/NavBar.vue'
import FooterSection from './components/FooterSection.vue'
import LabAssistant from './components/LabAssistant.vue'

const { locale } = useI18n()

watch(locale, (val) => {
  document.documentElement.setAttribute('dir', val === 'ar' ? 'rtl' : 'ltr')
  document.documentElement.setAttribute('lang', val)
  localStorage.setItem('lang', val)
}, { immediate: true })
</script>

<template>
  <div class="ambient-bg">
    <span class="ambient-blob b1"></span>
    <span class="ambient-blob b2"></span>
    <span class="ambient-blob b3"></span>
  </div>

  <div class="font-sans min-h-screen flex flex-col">
    <NavBar />
    <main class="flex-1">
      <router-view v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </router-view>
    </main>
    <FooterSection />
    <LabAssistant />
  </div>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
