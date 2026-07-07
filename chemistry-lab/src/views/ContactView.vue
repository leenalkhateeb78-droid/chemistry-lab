<script setup>
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')

function handleSubmit() {
  alert('Message sent (demo only) - not connected to a real server yet.')
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<template>
  <section class="py-20 max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
    <h1 class="text-3xl font-bold text-gray-900 text-center mb-10">Contact Us</h1>

    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="text-sm font-medium text-gray-700">Name</label>
        <input v-model="name" type="text" required
          class="w-full mt-1 border border-gray-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
      </div>
      <div>
        <label class="text-sm font-medium text-gray-700">Email</label>
        <input v-model="email" type="email" required
          class="w-full mt-1 border border-gray-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
      </div>
      <div>
        <label class="text-sm font-medium text-gray-700">Message</label>
        <textarea v-model="message" rows="5" required
          class="w-full mt-1 border border-gray-200 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"></textarea>
      </div>
      <button type="submit" class="w-full bg-primary-600 text-white py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
        Send Message
      </button>
    </form>
  </section>
</template>
