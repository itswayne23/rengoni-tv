<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Calendar, ArrowRight, Video } from '@lucide/vue'
import type { Programme } from '@/types/broadcaster'

defineProps<{
  programme: Programme
}>()

const tiltStyle = ref<string>('transform: perspective(900px) rotateX(0deg) rotateY(0deg);')

function onMouseMove(e: MouseEvent) {
  const card = e.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  const rotateY = (x * 6).toFixed(2)
  const rotateX = (-y * 6).toFixed(2)
  tiltStyle.value = `transform: perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px);`
}

function onMouseLeave() {
  tiltStyle.value = 'transform: perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px);'
}
</script>

<template>
  <article
    @mousemove="onMouseMove"
    @mouseleave="onMouseLeave"
    :style="tiltStyle"
    class="group relative bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-rengoni-crimson/40 transition-all duration-300 ease-out flex flex-col will-change-transform"
  >
    <!-- Subtle Top Gradient Accent Bar on Hover -->
    <div
      class="h-0.5 w-full bg-gradient-to-r from-rengoni-crimson via-rengoni-purple to-rengoni-amber opacity-0 group-hover:opacity-100 transition-opacity duration-300"
    />

    <RouterLink
      :to="`/programmes/${programme.slug}`"
      class="block aspect-video bg-slate-100 overflow-hidden relative"
    >
      <img
        :src="programme.posterUrl"
        :alt="programme.title"
        class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        loading="lazy"
      />
      <div
        class="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />
    </RouterLink>

    <div class="p-5 flex-1 flex flex-col">
      <div class="flex items-center justify-between gap-2 text-xs mb-2">
        <span class="font-semibold uppercase tracking-wider text-rengoni-crimson">
          {{ programme.categoryName }}
        </span>
        <span class="text-slate-500 font-medium">{{ programme.language }}</span>
      </div>

      <RouterLink :to="`/programmes/${programme.slug}`">
        <h3 class="font-serif text-2xl text-slate-900 group-hover:text-rengoni-crimson transition-colors leading-snug">
          {{ programme.title }}
        </h3>
      </RouterLink>

      <p class="mt-2 text-sm text-slate-600 line-clamp-2 leading-relaxed flex-1">
        {{ programme.synopsis }}
      </p>

      <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
        <span class="inline-flex items-center gap-1.5 text-slate-500">
          <Calendar class="w-3.5 h-3.5 text-amber-600" />
          {{ programme.airSchedule }}
        </span>

        <div class="flex items-center gap-3">
          <a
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
            <ArrowRight class="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
          </RouterLink>
        </div>
      </div>
    </div>
  </article>
</template>
