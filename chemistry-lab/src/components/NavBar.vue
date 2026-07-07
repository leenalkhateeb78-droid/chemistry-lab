<script setup>
import { ref } from 'vue'
import { FlaskConical, Menu, X } from 'lucide-vue-next'

const open = ref(false)
const links = [
  { label: 'Home', to: '/' },
  { label: 'Experiments', to: '/experiments' },
  { label: 'Virtual Lab', to: '/lab' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Leaderboard', to: '/leaderboard' },
  { label: 'About', to: '/about' },
]
</script>

<template>
  <header class="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 font-bold text-primary-600">
        <FlaskConical class="w-6 h-6" />
        <span>Virtual Chemistry Lab</span>
      </router-link>

      <nav class="hidden lg:flex items-center gap-6 text-sm font-medium text-gray-600">
        <router-link v-for="l in links" :key="l.to" :to="l.to" class="hover:text-primary-600 transition-colors">
          {{ l.label }}
        </router-link>
      </nav>

      <div class="hidden lg:flex items-center gap-3">
        <router-link to="/login" class="text-sm font-medium text-gray-600 hover:text-primary-600">Sign In</router-link>
        <router-link to="/register" class="text-sm font-medium bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
          Get Started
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
      <router-link to="/login" class="block text-gray-700" @click="open = false">Sign In</router-link>
      <router-link to="/register" class="block text-center bg-primary-600 text-white py-2 rounded-lg" @click="open = false">
        Get Started
      </router-link>
    </div>
  </header>
</template>
