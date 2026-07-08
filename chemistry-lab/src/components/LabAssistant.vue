<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { FlaskConical, Send, X, Sparkles, RotateCcw } from 'lucide-vue-next'
import { useRouter } from 'vue-router'

const { t, locale } = useI18n()
const router = useRouter()

const open = ref(false)
const hasUnread = ref(true)
const input = ref('')
const typing = ref(false)
const scrollBox = ref(null)

const messages = ref([
  { from: 'bot', text: computedGreeting() }
])

function computedGreeting() {
  return locale.value === 'ar'
    ? 'أهلاً فيك! أنا فلاسكو 🧪 مساعدك في مختبر الكيمياء الافتراضي. اسألني عن التجارب أو المختبر أو كيف تبدأ!'
    : "Hi! I'm Flasko 🧪 your Virtual Chemistry Lab assistant. Ask me about experiments, the lab, or how to get started!"
}

const suggestions = computed(() => locale.value === 'ar'
  ? ['شو أسوي أول شي؟', 'احكيلي عن المختبر الافتراضي', 'كيف بكسب نقاط خبرة؟', 'التجارب آمنة؟']
  : ['Where do I start?', 'Tell me about the virtual lab', 'How do I earn XP?', 'Is it safe?'])

function toggle() {
  open.value = !open.value
  if (open.value) hasUnread.value = false
}

function scrollToBottom() {
  nextTick(() => {
    if (scrollBox.value) scrollBox.value.scrollTop = scrollBox.value.scrollHeight
  })
}

watch(open, (v) => { if (v) scrollToBottom() })

function reset() {
  messages.value = [{ from: 'bot', text: computedGreeting() }]
}

function findAnswer(raw) {
  const q = raw.toLowerCase()
  const isAr = locale.value === 'ar'

  const has = (arr) => arr.some((w) => q.includes(w))

  if (has(['start', 'begin', 'ابدأ', 'أول', 'اول شي', 'كيف ابدا'])) {
    router.push('/experiments')
    return isAr
      ? 'أفضل بداية هي صفحة "التجارب" — اختار تجربة سهلة متل "معايرة حمض-قاعدة" ودوس ابدأ. رحت فتحتلك الصفحة الآن! 🚀'
      : 'The best start is the Experiments page — pick an easy one like "Acid-Base Titration" and hit Start. I just opened it for you! 🚀'
  }
  if (has(['lab', 'virtual lab', 'مختبر', 'المختبر'])) {
    router.push('/lab')
    return isAr
      ? 'المختبر الافتراضي فيه تفاعل حقيقي: ضيف HCl أو NaOH أو الكاشف وشوف الرقم الهيدروجيني ودرجة الحرارة تتغير بشكل حي. جربه بنفسك! 🔬'
      : 'The Virtual Lab lets you mix HCl, NaOH, and an indicator and watch pH and temperature react live. Try it yourself! 🔬'
  }
  if (has(['xp', 'point', 'badge', 'نقاط', 'خبرة', 'أوسمة', 'وسام'])) {
    return isAr
      ? 'بتكسب نقاط خبرة كل ما تكمل تجربة، وبتفتح أوسمة بصفحة "الإنجازات". كمّل التجارب بالتتابع عشان تحافظ على الـ streak! 🏅'
      : 'You earn XP every time you finish an experiment, and unlock badges on the Achievements page. Keep your daily streak going for bonus XP! 🏅'
  }
  if (has(['safe', 'danger', 'آمن', 'خطر', 'أمان'])) {
    return isAr
      ? 'كلشي هون افتراضي 100% — بدون انسكاب ولا دخان ولا خطر حقيقي. جرب أي تفاعل بارتياح! ✅'
      : "Everything here is 100% virtual — no spills, no fumes, no real risk. Feel free to experiment freely! ✅"
  }
  if (has(['leaderboard', 'متصدر', 'ترتيب'])) {
    router.push('/leaderboard')
    return isAr ? 'هاي قائمة المتصدرين لهالأسبوع 🏆' : "Here's this week's leaderboard 🏆"
  }
  if (has(['contact', 'تواصل', 'اتصل'])) {
    router.push('/contact')
    return isAr ? 'فتحتلك صفحة التواصل، راسلنا بأي وقت! ✉️' : 'Opened the contact page for you — reach out anytime! ✉️'
  }
  if (has(['hi', 'hello', 'hey', 'مرحبا', 'هاي', 'السلام'])) {
    return isAr ? 'هاي! 👋 كيف بقدر ساعدك اليوم بمختبر الكيمياء؟' : 'Hey there! 👋 How can I help with your chemistry lab today?'
  }
  if (has(['thank', 'شكرا', 'يعطيك'])) {
    return isAr ? 'العفو! 😊 دايما هون إذا احتجتني.' : "You're welcome! 😊 I'm always here if you need me."
  }

  return isAr
    ? 'ممكن تسأل عن "التجارب" أو "المختبر" أو "نقاط الخبرة"، وبساعدك فوراً 🧪'
    : 'Try asking about "experiments", "the lab", or "XP points" — I can help right away 🧪'
}

function send(text) {
  const value = (text ?? input.value).trim()
  if (!value) return
  messages.value.push({ from: 'user', text: value })
  input.value = ''
  scrollToBottom()
  typing.value = true

  const delay = 500 + Math.random() * 500
  setTimeout(() => {
    typing.value = false
    messages.value.push({ from: 'bot', text: findAnswer(value) })
    scrollToBottom()
  }, delay)
}
</script>

<template>
  <div class="fixed bottom-5 end-5 z-[100] flex flex-col items-end gap-3">
    <!-- Chat window -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-4 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-4 scale-95"
    >
      <div
        v-if="open"
        class="w-[22rem] max-w-[92vw] h-[32rem] max-h-[75vh] flex flex-col rounded-3xl overflow-hidden border border-white/40 shadow-2xl shadow-primary-900/20 backdrop-blur-xl bg-white/90"
      >
        <!-- Header -->
        <div class="relative flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-primary-600 via-primary-500 to-fuchsia-500 text-white overflow-hidden">
          <div class="absolute -top-6 -end-6 w-24 h-24 rounded-full bg-white/10 blur-xl"></div>
          <div class="relative w-11 h-11 shrink-0 rounded-2xl bg-white/15 flex items-center justify-center">
            <svg viewBox="0 0 48 48" class="w-8 h-8">
              <g>
                <path d="M19 6h10v9l8 16a4 4 0 0 1-3.6 5.8H14.6A4 4 0 0 1 11 30.9l8-15.9V6z" fill="rgba(255,255,255,0.25)" stroke="white" stroke-width="2" stroke-linejoin="round"/>
                <path d="M14.5 27h19" stroke="white" stroke-width="2"/>
                <circle class="lab-bubble" cx="21" cy="30" r="1.6" fill="#a7f3d0"/>
                <circle class="lab-bubble lab-bubble-delay1" cx="25" cy="32" r="1.2" fill="#fef08a"/>
                <circle class="lab-bubble lab-bubble-delay2" cx="23" cy="34" r="1" fill="#fca5f1"/>
                <circle class="eye-blink" cx="20.5" cy="16.5" r="1.3" fill="white"/>
                <circle class="eye-blink" cx="25.5" cy="16.5" r="1.3" fill="white"/>
              </g>
            </svg>
          </div>
          <div class="relative flex-1 min-w-0">
            <p class="font-bold leading-tight truncate">{{ locale === 'ar' ? 'فلاسكو' : 'Flasko' }}</p>
            <p class="text-xs text-white/80 flex items-center gap-1">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
              {{ locale === 'ar' ? 'متصل الآن' : 'Online now' }}
            </p>
          </div>
          <button @click="reset" :title="locale === 'ar' ? 'إعادة تعيين' : 'Reset'" class="relative w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors">
            <RotateCcw class="w-4 h-4" />
          </button>
          <button @click="open = false" class="relative w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors">
            <X class="w-4.5 h-4.5" />
          </button>
        </div>

        <!-- Messages -->
        <div ref="scrollBox" class="flex-1 overflow-y-auto p
        -3 py-4 space-y-3 chat-scroll bg-gradient-to-b from-primary-50/40 to-white">
          <div v-for="(m, i) in messages" :key="i" class="flex" :class="m.from === 'user' ? 'justify-end' : 'justify-start'">
            <div
              class="max-w-[80%] px-3.5 py-2.5 text-sm leading-relaxed shadow-sm animate-pop"
              :class="m.from === 'user'
                ? 'bg-gradient-to-br from-primary-600 to-primary-500 text-white rounded-2xl rounded-ee-sm'
                : 'bg-white text-gray-700 border border-gray-100 rounded-2xl rounded-ss-sm'"
            >
              {{ m.text }}
            </div>
          </div>

          <div v-if="typing" class="flex justify-start">
            <div class="bg-white border border-gray-100 rounded-2xl rounded-ss-sm px-4 py-3 flex items-center gap-1.5">
              <span class="typing-dot"></span>
              <span class="typing-dot" style="animation-delay:.15s"></span>
              <span class="typing-dot" style="animation-delay:.3s"></span>
            </div>
          </div>
        </div>

        <!-- Suggestions -->
        <div v-if="messages.length < 3" class="px-3 pb-2 flex flex-wrap gap-1.5">
          <button
            v-for="s in suggestions" :key="s"
            @click="send(s)"
            class="text-xs px-3 py-1.5 rounded-full border border-primary-200 text-primary-700 bg-primary-50 hover:bg-primary-100 transition-colors flex items-center gap-1"
          >
            <Sparkles class="w-3 h-3" /> {{ s }}
          </button>
        </div>

        <!-- Input -->
        <form @submit.prevent="send()" class="flex items-center gap-2 p-3 border-t border-gray-100 bg-white">
          <input
            v-model="input"
            type="text"
            :placeholder="locale === 'ar' ? 'اكتب سؤالك هون...' : 'Type your question...'"
            class="flex-1 text-sm bg-gray-100 rounded-full px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary-400 transition-shadow"
          />
          <button
            type="submit"
            class="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-primary-600 to-primary-500 text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-transform shadow-lg shadow-primary-500/30"
          >
            <Send class="w-4 h-4 rtl:-scale-x-100" />
          </button>
        </form>
      </div>
    </Transition>

    <!-- Toggle button -->
    <button
      @click="toggle"
      class="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary-600 to-fuchsia-500 text-white shadow-xl shadow-primary-600/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform animate-float"
    >
      <span class="absolute inset-0 rounded-full bg-primary-500 animate-glow-pulse"></span>
      <FlaskConical v-if="!open" class="relative w-7 h-7" />
      <X v-else class="relative w-7 h-7" />
      <span v-if="hasUnread && !open" class="absolute -top-1 -end-1 w-4 h-4 rounded-full bg-rose-500 border-2 border-white animate-pulse"></span>
    </button>
  </div>
</template>

<style scoped>
.chat-scroll::-webkit-scrollbar { width: 6px; }
.chat-scroll::-webkit-scrollbar-thumb { background: rgba(139, 92, 246, 0.35); border-radius: 999px; }
.chat-scroll::-webkit-scrollbar-track { background: transparent; }

.typing-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #8b5cf6;
  display: inline-block;
  animation: typingBounce 1s infinite ease-in-out;
}

@keyframes typingBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: .5; }
  30% { transform: translateY(-5px); opacity: 1; }
}

.animate-pop { animation: popIn .25s ease-out; }
@keyframes popIn {
  from { opacity: 0; transform: translateY(6px) scale(.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

.lab-bubble { animation: bubbleRise 2.2s infinite ease-in; transform-origin: center; }
.lab-bubble-delay1 { animation-delay: .6s; }
.lab-bubble-delay2 { animation-delay: 1.1s; }
@keyframes bubbleRise {
  0% { opacity: 0; transform: translateY(0) scale(.6); }
  20% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-14px) scale(1.1); }
}

.eye-blink { animation: blink 4s infinite; transform-origin: center; }
@keyframes blink {
  0%, 92%, 100% { transform: scaleY(1); }
  96% { transform: scaleY(.1); }
}
</style>