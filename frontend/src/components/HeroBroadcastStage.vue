<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowRight, Calendar, Sparkles } from '@lucide/vue'
import AnimatedCounter from '@/components/AnimatedCounter.vue'
import { programmes } from '@/data/broadcasterData'
import { useLocale } from '@/composables/useLocale'

defineProps<{
  parallaxX: number
  parallaxY: number
}>()

const { isAssamese } = useLocale()
const brandLogoSrc = `${import.meta.env.BASE_URL}images/rengoni-logo.png`

const spotlightShows = computed(() => {
  const slugs = [
    'beharbari-outpost',
    'henguliya',
    'bal-krishna',
    'grihini-superstar-season-2',
  ]
  return slugs
    .map((s) => programmes.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
})

const activeIdx = ref(0)
const activeShow = computed(() => spotlightShows.value[activeIdx.value] ?? spotlightShows.value[0])
</script>

<template>
  <div
    class="relative space-y-4 transition-transform duration-300 ease-out"
    :style="{
      transform: `perspective(1200px) rotateY(${(parallaxX * 0.22).toFixed(2)}deg) rotateX(${(-parallaxY * 0.22).toFixed(2)}deg)`,
    }"
  >
    <!-- 1. Animated Rengoni Brand Prism Glass Header Card -->
    <div
      v-reveal="{ delay: 60, variant: 'bounce' }"
      class="relative rounded-2xl p-[1.5px] overflow-hidden shadow-lg"
    >
      <!-- Rotating Conic Prism Halo -->
      <div
        class="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,#E50949,#8B2CF5,#F5B82E,#E50949)] animate-spin-slow opacity-70"
      />
      <div class="relative overflow-hidden rounded-[14px] glass-panel px-5 py-4 flex items-center justify-between gap-4">
        <!-- Periodic Diagonal Light Sweep -->
        <div
          class="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-light-sweep"
        />
        <div class="flex items-center gap-4 relative z-10">
          <div class="animate-soft-bounce shrink-0">
            <img
              :src="brandLogoSrc"
              alt="Rengoni TV Brand Emblem"
              class="h-11 sm:h-12 w-auto object-contain drop-shadow-sm"
            />
          </div>
          <div class="border-l border-slate-300/80 pl-4">
            <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-rengoni-crimson">
              {{ isAssamese ? 'ৰেঙণি টিভি • অসম' : 'Rengoni TV • Assam' }}
            </p>
            <p class="text-xs sm:text-sm font-medium text-slate-700 mt-0.5">
              {{
                isAssamese
                  ? '৩ জুন ২০১৩ ৰ পৰা অসমীয়া মনোৰঞ্জনৰ সম্প্ৰচাৰ'
                  : 'Assamese General Entertainment Since 3 June 2013'
              }}
            </p>
          </div>
        </div>

        <Sparkles class="w-5 h-5 text-amber-600 shrink-0 relative z-10 hidden sm:block animate-pulse" />
      </div>
    </div>

    <!-- 2. Interactive 3D Spotlight Show Stage -->
    <div
      v-reveal="{ delay: 140, variant: 'right' }"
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

      <!-- Interactive Highlighted Show Switcher Thumbnails -->
      <div class="grid grid-cols-4 gap-2.5">
        <button
          v-for="(show, idx) in spotlightShows"
          :key="show.id"
          type="button"
          @click="activeIdx = idx"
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
