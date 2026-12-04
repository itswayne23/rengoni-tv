<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ArrowUp } from '@lucide/vue'

const visible = ref(false)
const scrollPercent = ref(0)

function onScroll() {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollPercent.value = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0
  visible.value = scrollTop > 420
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <!-- Top Broadcast Reading Progress Bar -->
  <div
    class="fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent pointer-events-none"
    aria-hidden="true"
  >
    <div
      class="h-full bg-gradient-to-r from-rengoni-crimson via-rengoni-purple to-rengoni-amber transition-[width] duration-100 ease-out"
      :style="{ width: `${scrollPercent}%` }"
    />
  </div>

  <!-- Floating Back-to-Top Button -->
  <Transition name="slide-down">
    <button
      v-if="visible"
      type="button"
      @click="scrollToTop"
      aria-label="Back to top"
      class="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#181326] text-white shadow-xl border border-[#F5B82E]/35 flex items-center justify-center hover:bg-rengoni-crimson hover:-translate-y-1 transition-all cursor-pointer"
    >
      <ArrowUp class="w-4 h-4" />
    </button>
  </Transition>
</template>
