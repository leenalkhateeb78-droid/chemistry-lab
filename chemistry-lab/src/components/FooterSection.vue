<script setup>
import { FlaskConical } from 'lucide-vue-next'
</script>

<template>
  <footer class="bg-gray-900 text-gray-300 py-12">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-3 gap-8">
      <div>
        <div class="flex items-center gap-2 font-bold text-white mb-3">
          <FlaskConical class="w-5 h-5" /> Virtual Chemistry Lab
        </div>
        <p class="text-sm text-gray-400">Made with love for curious minds.</p>
      </div>

      <div>
        <h4 class="font-semibold text-white mb-3">Product</h4>
        <ul class="space-y-2 text-sm">
          <li><router-link to="/experiments" class="hover:text-white">Experiments</router-link></li>
          <li><router-link to="/lab" class="hover:text-white">Virtual Lab</router-link></li>
          <li><router-link to="/achievements" class="hover:text-white">Achievements</router-link></li>
        </ul>
      </div>

      <div>
        <h4 class="font-semibold text-white mb-3">Company</h4>
        <ul class="space-y-2 text-sm">
          <li><router-link to="/about" class="hover:text-white">About</router-link></li>
          <li><router-link to="/contact" class="hover:text-white">Contact</router-link></li>
        </ul>
      </div>
    </div>
    <p class="text-center text-xs text-gray-500 mt-10">&#169; 2026 Virtual Chemistry Lab</p>
  </footer>
</template>
