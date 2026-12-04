<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Calendar, ArrowRight, Video } from '@lucide/vue'
import type { Programme } from '@/types/broadcaster'

defineProps<{
  programme: Programme
}>()

const tiltStyle = ref('transform: perspective(900px) rotateX(0deg) rotateY(0deg);')
const glareStyle = ref('opacity: 0;')
const imgFailed = ref(false)
const fallbackLogo = `${import.meta.env.BASE_URL}images/rengoni-logo.png`

function onMouseMove(e: MouseEvent) {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const px = (e.clientX - rect.left) / rect.width
  const py = (e.clientY - rect.top) / rect.height
  const rotateY = ((px - 0.5) * 8).toFixed(2)
  const rotateX = (-(py - 0.5) * 8).toFixed(2)

  tiltStyle.value = `transform: perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01);`
  glareStyle.value = `opacity: 1; background: radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.38) 0%, rgba(255,255,255,0) 62%);`
}

function onMouseLeave() {
  tiltStyle.value = 'transform: perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1);'
  glareStyle.value = 'opacity: 0;'
}
</script>

<template>
  <article
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
    :style="tiltStyle"
    class="group relative glass-panel rounded-2xl overflow-hidden hover:shadow-2xl hover:border-rengoni-crimson/40 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] flex flex-col will-change-transform"
  >
    <!-- Animated Top Broadcast Spectrum Bar -->
    <div
      class="h-1 w-full bg-gradient-to-r from-rengoni-crimson via-rengoni-purple to-rengoni-amber animate-gradient-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    />

    <!-- Magnetic Specular Glare Overlay -->
    <div
      class="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      :style="glareStyle"
    />

    <RouterLink
      :to="`/programmes/${programme.slug}`"
      class="block aspect-video bg-slate-100 overflow-hidden relative"
    >
      <img
        :src="imgFailed ? fallbackLogo : programme.posterUrl"
        :alt="programme.title"
        @error="imgFailed = true"
        class="w-full h-full transition-transform duration-500 ease-out"
        :class="imgFailed ? 'object-contain p-8 bg-slate-100' : 'object-cover ken-burns-hover'"
        loading="lazy"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
      <span
        class="absolute bottom-2.5 right-2.5 px-3 py-1 rounded-full bg-slate-950/75 text-white text-[10px] font-semibold tracking-wider uppercase opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] backdrop-blur-md border border-white/20"
      >
        Explore Programme
      </span>
    </RouterLink>

    <div class="p-5 flex-1 flex flex-col relative z-20">
      <div class="flex items-center justify-between gap-2 text-xs mb-2">
        <span class="font-semibold uppercase tracking-wider text-rengoni-crimson">
          {{ programme.categoryName }}
        </span>
        <span class="px-2 py-0.5 rounded-full bg-white/80 border border-slate-200/80 text-slate-600 font-medium text-[11px]">
          {{ programme.language }}
        </span>
      </div>

      <RouterLink :to="`/programmes/${programme.slug}`">
        <h3 class="font-serif text-2xl text-slate-900 group-hover:text-rengoni-crimson transition-colors leading-snug">
          {{ programme.title }}
        </h3>
      </RouterLink>

      <p class="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
        {{ programme.synopsis }}
      </p>

      <div class="mt-4 pt-3.5 border-t border-slate-200/70 flex items-center justify-between gap-3 text-xs">
        <span class="inline-flex items-center gap-1.5 text-slate-500">
          <Calendar class="w-3.5 h-3.5 text-amber-600" />
          {{ programme.airSchedule }}
        </span>

        <div class="flex items-center gap-3">
          <a
            v-if="programme.youtubePlaylistUrl"
            :href="programme.youtubePlaylistUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-slate-600 hover:text-rengoni-crimson font-medium transition-colors"
            title="Official YouTube Playlist"
          >
            <Video class="w-3.5 h-3.5" />
            <span>YouTube</span>
          </a>
          <RouterLink
            :to="`/programmes/${programme.slug}`"
            class="inline-flex items-center gap-1 font-semibold text-slate-900 group-hover:text-rengoni-crimson transition-colors"
          >
            <span>Details</span>
            <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]" />
          </RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
