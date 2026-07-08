<script setup>
import { useI18n } from 'vue-i18n'
import { useUserStore } from '../stores/user'
const { t } = useI18n()
const user = useUserStore()
</script>

<template>
  <section class="py-16 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-10">
      <h1 class="text-3xl font-bold text-gray-900">{{ t('leaderboard.title') }}</h1>
      <p class="text-gray-500 mt-2">{{ t('leaderboard.subtitle') }}</p>
    </div>

    <div class="bg-white border border-gray-100 rounded-2xl divide-y divide-gray-100">
      <div
        v-for="p in user.leaderboard"
        :key="p.rank"
        :class="['flex items-center justify-between px-5 py-4', p.isYou ? 'bg-primary-50' : '']"
      >
        <div class="flex items-center gap-4">
          <span class="w-6 text-sm font-bold text-gray-400">{{ p.rank }}</span>
          <div class="w-9 h-9 rounded-full bg-primary-100 text-primary-700 font-bold flex items-center justify-center text-sm">
            {{ p.name.charAt(0) }}
          </div>
          <span class="font-medium text-gray-800">{{ p.name }}</span>
        </div>
        <span class="text-sm font-semibold text-primary-600">{{ p.xp.toLocaleString() }} XP</span>
      </div>
    </div>
  </section>
</template>
