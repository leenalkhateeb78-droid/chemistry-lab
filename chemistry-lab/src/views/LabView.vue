<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { FlaskConical, Droplets, Beaker, Flame, RotateCcw, Lightbulb, Sparkles } from 'lucide-vue-next'
import { useLabStore } from '../stores/lab'
import ReactionToast from '../components/ReactionToast.vue'

const { t } = useI18n()
const lab = useLabStore()

const liquidColor = computed(() => {
  if (!lab.hasIndicator) return 'bg-primary-100'
  if (lab.ph < 7) return 'bg-red-300'
  if (lab.ph > 7) return 'bg-blue-300'
  return 'bg-green-300'
})
</script>

<template>
  <div>
    <ReactionToast :reaction="lab.reaction" />

    <section class="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-10">
        <h1 class="text-3xl font-bold text-gray-900">{{ t('labPage.title') }}</h1>
        <p class="text-gray-500 mt-2">{{ t('labPage.subtitle') }}</p>
      </div>

      <div class="flex justify-center mb-10">
        <div class="relative w-40 h-52 border-4 border-gray-300 rounded-b-3xl rounded-t-lg overflow-visible bg-white">
          <div
            :class="['absolute bottom-0 left-0 right-0 transition-all duration-500 rounded-b-2xl', liquidColor]"
            :style="{ height: lab.liquidLevel + '%' }"
          >
            <div class="w-full h-full opacity-60 animate-pulse"></div>
          </div>
          <FlaskConical class="absolute inset-0 m-auto w-10 h-10 text-gray-300 z-10" />

          <div v-if="lab.reaction === 'bubbling'" class="absolute inset-0 flex items-end justify-center pb-4 pointer-events-none z-10">
            <span class="bubble bubble-1"></span>
            <span class="bubble bubble-2"></span>
            <span class="bubble bubble-3"></span>
          </div>

          <div v-if="lab.reaction === 'fire'" class="absolute inset-x-0 bottom-0 flex justify-center pointer-events-none z-10">
            <Flame class="w-16 h-16 text-orange-500 fire-shake" />
          </div>

          <div v-if="lab.reaction === 'explosion'" class="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <Sparkles class="w-20 h-20 text-yellow-400 explosion-pop" />
          </div>

          <div v-if="lab.reaction === 'flood'" class="absolute -top-1 left-0 right-0 flex justify-around pointer-events-none z-10">
            <span class="drip drip-1"></span>
            <span class="drip drip-2"></span>
            <span class="drip drip-3"></span>
          </div>
        </div>
      </div>

      <div v-if="lab.reaction !== 'none'" class="text-center mb-6">
        <span
          :class="[
            'inline-block px-4 py-2 rounded-full text-sm font-bold',
            lab.reaction === 'explosion' ? 'bg-yellow-100 text-yellow-800' : '',
            lab.reaction === 'fire' ? 'bg-orange-100 text-orange-800' : '',
            lab.reaction === 'bubbling' ? 'bg-blue-100 text-blue-800' : '',
            lab.reaction === 'flood' ? 'bg-cyan-100 text-cyan-800' : '',
          ]"
        >
          {{ lab.reaction === 'explosion' ? 'BOOM!' : lab.reaction === 'fire' ? 'Overheating!' : lab.reaction === 'flood' ? 'Overflow!' : 'Bubbling...' }}
        </span>
      </div>

      <div class="flex flex-wrap justify-center gap-3 mb-10">
        <button @click="lab.addHCl" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
          <Droplets class="w-4 h-4 text-red-500" /> {{ t('labPage.addHCl') }}
        </button>
        <button @click="lab.addNaOH" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
          <Droplets class="w-4 h-4 text-blue-500" /> {{ t('labPage.addNaOH') }}
        </button>
        <button @click="lab.addIndicator" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
          <Beaker class="w-4 h-4 text-purple-500" /> {{ t('labPage.addIndicator') }}
        </button>
        <button @click="lab.heat" class="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl hover:border-primary-300 transition-colors">
          <Flame class="w-4 h-4 text-orange-500" /> {{ t('labPage.heat') }}
        </button>
        <button @click="lab.reset" class="flex items-center gap-2 bg-gray-100 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-200 transition-colors">
          <RotateCcw class="w-4 h-4 text-gray-500" /> {{ t('labPage.reset') }}
        </button>
      </div>

      <div class="grid sm:grid-cols-2 gap-4 mb-8">
        <div class="bg-white border border-gray-100 rounded-xl p-5 text-center">
          <p class="text-xs text-gray-400 mb-1">{{ t('labPage.ph') }}</p>
          <p class="text-3xl font-extrabold text-primary-600">{{ lab.ph }}</p>
        </div>
        <div class="bg-white border border-gray-100 rounded-xl p-5 text-center">
          <p class="text-xs text-gray-400 mb-1">{{ t('labPage.temp') }}</p>
          <p class="text-3xl font-extrabold text-orange-500">{{ lab.temperature }} C</p>
        </div>
      </div>

      <div class="bg-primary-50 border border-primary-100 rounded-xl p-5 flex items-start gap-3">
        <Lightbulb class="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
        <p class="text-sm text-primary-800">{{ lab.status }}</p>
      </div>
    </section>
  </div>
</template>

<style scoped>
.bubble {
  position: absolute;
  width: 10px;
  height: 10px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
  animation: rise 1.5s ease-in infinite;
}
.bubble-1 { left: 40%; animation-delay: 0s; }
.bubble-2 { left: 50%; animation-delay: 0.3s; }
.bubble-3 { left: 60%; animation-delay: 0.6s; }
@keyframes rise {
  0% { bottom: 0; opacity: 1; transform: scale(1); }
  100% { bottom: 90%; opacity: 0; transform: scale(0.4); }
}

.fire-shake { animation: shake 0.3s ease-in-out infinite; }
@keyframes shake {
  0%, 100% { transform: translateX(0) scale(1); }
  25% { transform: translateX(-3px) scale(1.05); }
  75% { transform: translateX(3px) scale(0.95); }
}

.explosion-pop { animation: pop 0.6s ease-out; }
@keyframes pop {
  0% { transform: scale(0); opacity: 0; }
  50% { transform: scale(1.4); opacity: 1; }
  100% { transform: scale(1); opacity: 0.9; }
}

.drip {
  position: absolute;
  top: 0;
  width: 6px;
  height: 6px;
  background: #38bdf8;
  border-radius: 50%;
  animation: fall 0.9s ease-in infinite;
}
.drip-1 { left: 20%; animation-delay: 0s; }
.drip-2 { left: 50%; animation-delay: 0.2s; }
.drip-3 { left: 75%; animation-delay: 0.4s; }
@keyframes fall {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(60px); opacity: 0; }
}
</style>
