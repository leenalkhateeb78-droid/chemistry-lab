<script setup>
import { ref } from 'vue'
import { User, Mail, Lock } from 'lucide-vue-next'

const name = ref('')
const email = ref('')
const password = ref('')

function handleSubmit() {
  alert('Registration (demo only) - not connected to a real server yet.')
}
</script>

<template>
  <section class="min-h-[70vh] flex items-center justify-center px-4 py-16">
    <div class="w-full max-w-sm bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
      <h1 class="text-2xl font-bold text-gray-900 text-center">Create Your Account</h1>
      <p class="text-sm text-gray-500 text-center mt-2 mb-8">Start learning chemistry the fun way</p>

      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-gray-700">Full Name</label>
          <div class="relative mt-1">
            <User class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input v-model="name" type="text" required
              class="w-full border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700">Email</label>
          <div class="relative mt-1">
            <Mail class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input v-model="email" type="email" required
              class="w-full border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700">Password</label>
          <div class="relative mt-1">
            <Lock class="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input v-model="password" type="password" required
              class="w-full border border-gray-200 rounded-lg py-2 pl-9 pr-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <button type="submit" class="w-full bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
          Create Account
        </button>
      </form>

      <p class="text-center text-sm text-gray-500 mt-6">
        Already have an account?
        <router-link to="/login" class="text-primary-600 font-medium hover:underline">Sign in</router-link>
      </p>
    </div>
  </section>
</template>
