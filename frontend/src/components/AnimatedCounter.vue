<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const props = withDefaults(
  defineProps<{
    target: number
    suffix?: string
    duration?: number
  }>(),
  {
    suffix: '',
    duration: 1100,
  },
)

const elRef = ref<HTMLElement | null>(null)
const displayValue = ref(0)
let hasAnimated = false
let observer: IntersectionObserver | null = null

function runCount() {
  if (hasAnimated) return
  hasAnimated = true
  const start = performance.now()
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

  function step(now: number) {
    const raw = Math.min((now - start) / props.duration, 1)
    displayValue.value = Math.round(easeOutCubic(raw) * props.target)
    if (raw < 1) {
      requestAnimationFrame(step)
    }
  }
  requestAnimationFrame(step)
}

onMounted(() => {
  if (!elRef.value) return
  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        runCount()
        observer?.disconnect()
      }
    },
    { threshold: 0.2 },
  )
  observer.observe(elRef.value)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <span ref="elRef">{{ displayValue }}{{ suffix }}</span>
</template>
