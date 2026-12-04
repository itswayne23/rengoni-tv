<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, Calendar } from '@lucide/vue'
import AnimatedCounter from '@/components/AnimatedCounter.vue'
import { programmes } from '@/data/broadcasterData'
import { useLocale } from '@/composables/useLocale'

defineProps<{
  parallaxX: number
  parallaxY: number
}>()

const { isAssamese } = useLocale()

const spotlightShows = computed(() => {
  const slugs = [
    'beharbari-outpost',
    'deuta',
    'bal-krishna',
    'grihini-superstar-season-2',
  ]
  return slugs
    .map((s) => programmes.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

const activeIdx = ref(0)
const isPaused = ref(false)
const activeShow = computed(() => spotlightShows.value[activeIdx.value] ?? spotlightShows.value[0])

const INTERVAL_MS = 4200
let timer: ReturnType<typeof setInterval> | null = null

function startTimer() {
  stopTimer()
  timer = setInterval(() => {
    if (isPaused.value || spotlightShows.value.length <= 1) return
    activeIdx.value = (activeIdx.value + 1) % spotlightShows.value.length
  }, INTERVAL_MS)
}

function stopTimer() {
  if (timer !== null) {
    clearInterval(timer)
    timer = null
  }
}

function selectShow(idx: number) {
  activeIdx.value = idx
  startTimer()
}

onMounted(startTimer)
onUnmounted(stopTimer)
</script>

<template>
  <div
    class="relative space-y-4 transition-transform duration-300 ease-out"
    :style="{
      transform: `perspective(1200px) rotateY(${(parallaxX * 0.22).toFixed(2)}deg) rotateX(${(-parallaxY * 0.22).toFixed(2)}deg)`,
    }"
  >
    <!-- 1. Interactive Auto-Cycling 3D Spotlight Show Stage -->
    <div
      v-reveal="{ delay: 140, variant: 'right' }"
      @mouseenter="isPaused = true"
      @mouseleave="isPaused = false"
      @focusin="isPaused = true"
      @focusout="isPaused = false"
      class="glass-panel rounded-2xl p-4 sm:p-5 space-y-4"
    >
      <Transition name="page-fade" mode="out-in">
        <div v-if="activeShow" :key="activeShow.id" class="group">
          <RouterLink
            :to="`/programmes/${activeShow.slug}`"
            class="block relative rounded-xl overflow-hidden bg-slate-900 aspect-video shadow-md"
          >
            <img
              :src="activeShow.posterUrl"
              :alt="activeShow.title"
              class="w-full h-full object-cover ken-burns-hover"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#131024]/90 via-[#131024]/25 to-transparent"
            />
            <div class="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-3 text-white">
              <div>
                <span class="inline-block px-2.5 py-0.5 rounded-full bg-rengoni-crimson text-[10px] font-bold uppercase tracking-wider">
                  {{ activeShow.categoryName }}
                </span>
                <h3 class="font-serif text-2xl sm:text-3xl mt-1 leading-tight">
                  {{ activeShow.title }}
                </h3>
                <p class="text-xs text-slate-200 inline-flex items-center gap-1.5 mt-1">
                  <Calendar class="w-3.5 h-3.5 text-[#F5B82E]" />
                  <span>{{ activeShow.airSchedule }}</span>
                </p>
              </div>

              <span
                class="spring-hover shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-semibold"
              >
                <span>{{ isAssamese ? 'বিৱৰণ' : 'Details' }}</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </span>
            </div>
          </RouterLink>
        </div>
      </Transition>

      <!-- Interactive Highlighted Show Switcher Thumbnails (2x2 on mobile, 4-col on sm+) -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <button
          v-for="(show, idx) in spotlightShows"
          :key="show.id"
          type="button"
          @click="selectShow(idx)"
          class="spring-hover relative rounded-xl overflow-hidden border-2 transition-all text-left cursor-pointer"
          :class="
            activeIdx === idx
              ? 'border-rengoni-crimson ring-2 ring-rengoni-crimson/25 shadow-md scale-[1.03]'
              : 'border-white/70 opacity-75 hover:opacity-100'
          "
        >
          <img
            :src="show.posterUrl"
            :alt="show.title"
            class="w-full aspect-video object-cover"
          />
          <div class="px-2 py-1.5 bg-white/90">
            <p class="text-[11px] font-semibold text-slate-900 truncate">
              {{ show.title }}
            </p>
          </div>
          <!-- Auto-advance progress bar on active thumbnail -->
          <span
            v-if="activeIdx === idx"
            class="block h-0.5 bg-gradient-to-r from-rengoni-crimson via-[#8B2CF5] to-[#F5B82E]"
            :class="isPaused ? 'w-full' : 'animate-spotlight-progress'"
          />
        </button>
      </div>
    </div>

    <!-- 3. Floating Royal Indigo Glass RMA & Productions Strip -->
    <div
      v-reveal="{ delay: 220, variant: 'bounce' }"
      class="spring-hover glass-panel-dark rounded-2xl px-5 py-4 text-white flex flex-wrap items-center justify-between gap-4"
    >
      <div class="flex items-center gap-4">
        <p class="font-serif text-3xl text-[#F5B82E] leading-none">
          <AnimatedCounter :target="programmes.length" suffix="+" />
        </p>
        <div class="text-xs">
          <p class="font-semibold text-white">
            {{ isAssamese ? 'মৌলিক অনুষ্ঠান' : 'Original Productions' }}
          </p>
          <p class="text-slate-300">Rengoni Music Awards (RGMA) 2025/26</p>
        </div>
      </div>

      <RouterLink
        to="/documents"
        class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-rengoni-crimson border border-white/20 text-xs font-semibold text-amber-300 hover:text-white transition-colors"
      >
        <span>{{ isAssamese ? 'RMA পঞ্জীয়ন মুকলি' : 'RMA Registration Open' }}</span>
        <ArrowRight class="w-3.5 h-3.5" />
      </RouterLink>
    </div>
  </div>
</template>
