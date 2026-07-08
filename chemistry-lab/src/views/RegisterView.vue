<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { User, Mail, Lock } from 'lucide-vue-next'

const { t } = useI18n()
const name = ref('')
const email = ref('')
const password = ref('')

function handleSubmit() {
  alert('Registration demo - not connected to a server yet.')
}
</script>

<template>
  <section class="min-h-[70vh] flex items-center justify-center px-4 py-16">
    <div class="w-full max-w-sm bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
      <h1 class="text-2xl font-bold text-gray-900 text-center">{{ t('register.title') }}</h1>
      <p class="text-sm text-gray-500 text-center mt-2 mb-8">{{ t('register.subtitle') }}</p>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-gray-700">{{ t('register.name') }}</label>
          <div class="relative mt-1">
            <User class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input v-model="name" type="text" required
              class="w-full border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700">{{ t('register.email') }}</label>
          <div class="relative mt-1">
            <Mail class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input v-model="email" type="email" required
              class="w-full border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700">{{ t('register.password') }}</label>
          <div class="relative mt-1">
            <Lock class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input v-model="password" type="password" required
              class="w-full border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <button type="submit" class="w-full bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
          {{ t('register.submit') }}
        </button>
      </form>

      <p class="text-center text-sm text-gray-500 mt-6">
        {{ t('register.haveAccount') }}
        <router-link to="/login" class="text-primary-600 font-medium hover:underline">{{ t('register.signin') }}</router-link>
      </p>
    </div>
  </section>
</template>
