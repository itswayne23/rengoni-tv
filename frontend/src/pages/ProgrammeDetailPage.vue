<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { ArrowLeft, Calendar, Globe, Clapperboard, Users, Video, ArrowUpRight } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'

const route = useRoute()
const { programmes } = useBroadcasterStore()

const programme = computed(() =>
  programmes.value.find((p) => p.slug === route.params.slug),
)

const relatedProgrammes = computed(() => {
  if (!programme.value) return []
  return programmes.value
    .filter((p) => p.categoryId === programme.value?.categoryId && p.id !== programme.value?.id)
    .slice(0, 3)
})
</script>

<template>
  <MainLayout>
    <div v-if="programme" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <RouterLink
        to="/programmes"
        class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-rengoni-crimson mb-8"
      >
        <ArrowLeft class="w-4 h-4" />
        <span>Back to Programmes</span>
      </RouterLink>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div class="lg:col-span-6">
          <div class="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <img
              :src="programme.posterUrl"
              :alt="programme.title"
              class="w-full aspect-video object-cover"
            />
          </div>
        </div>

        <div class="lg:col-span-6 space-y-6">
          <div>
            <span class="inline-block px-3 py-1 rounded-full bg-rose-50 text-rengoni-crimson text-xs font-semibold uppercase tracking-wider">
              {{ programme.categoryName }}
            </span>
            <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-3">
              {{ programme.title }}
            </h1>
          </div>

          <p class="text-slate-700 text-base leading-relaxed">
            {{ programme.synopsis }}
          </p>

          <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-xl bg-white border border-slate-200">
            <div class="flex items-start gap-2.5">
              <Calendar class="w-4 h-4 text-rengoni-crimson mt-0.5 shrink-0" />
              <div>
                <dt class="text-xs text-slate-500 uppercase tracking-wider">Air Schedule</dt>
                <dd class="text-sm font-semibold text-slate-900 mt-0.5">{{ programme.airSchedule }}</dd>
              </div>
            </div>

            <div class="flex items-start gap-2.5">
              <Globe class="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <dt class="text-xs text-slate-500 uppercase tracking-wider">Language</dt>
                <dd class="text-sm font-semibold text-slate-900 mt-0.5">{{ programme.language }}</dd>
              </div>
            </div>

            <div class="flex items-start gap-2.5">
              <Clapperboard class="w-4 h-4 text-slate-700 mt-0.5 shrink-0" />
              <div>
                <dt class="text-xs text-slate-500 uppercase tracking-wider">Production</dt>
                <dd class="text-sm font-semibold text-slate-900 mt-0.5">{{ programme.director }}</dd>
              </div>
            </div>

            <div class="flex items-start gap-2.5">
              <Users class="w-4 h-4 text-slate-700 mt-0.5 shrink-0" />
              <div>
                <dt class="text-xs text-slate-500 uppercase tracking-wider">Featured Cast</dt>
                <dd class="text-sm font-semibold text-slate-900 mt-0.5">
                  {{ programme.castList.join(', ') }}
                </dd>
              </div>
            </div>
          </dl>

          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a
              v-if="programme.youtubePlaylistUrl"
              :href="programme.youtubePlaylistUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark transition-colors"
            >
              <Video class="w-4 h-4" />
              <span>Official YouTube Playlist</span>
              <ArrowUpRight class="w-4 h-4" />
            </a>

            <RouterLink
              to="/contact"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-300 bg-white text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
            >
              <span>Sponsorship Inquiry</span>
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Related Programmes -->
      <div v-if="relatedProgrammes.length" class="mt-16 pt-12 border-t border-slate-200">
        <h2 class="font-serif text-2xl sm:text-3xl text-slate-950 mb-6">
          More in {{ programme.categoryName }}
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <RouterLink
            v-for="item in relatedProgrammes"
            :key="item.id"
            :to="`/programmes/${item.slug}`"
            class="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-all"
          >
            <img :src="item.posterUrl" :alt="item.title" class="w-full aspect-video object-cover" />
            <div class="p-4">
              <p class="text-xs font-semibold text-rengoni-crimson uppercase tracking-wider">
                {{ item.categoryName }}
              </p>
              <h3 class="font-serif text-xl text-slate-900 group-hover:text-rengoni-crimson mt-1">
                {{ item.title }}
              </h3>
            </div>
          </RouterLink>
        </div>
      </div>
    </div>

    <div v-else class="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
      <h1 class="font-serif text-3xl text-slate-900">Programme Not Found</h1>
      <p class="text-slate-600">The requested programme record could not be located.</p>
      <RouterLink
        to="/programmes"
        class="inline-block px-5 py-2.5 rounded-md bg-slate-900 text-white text-sm font-semibold"
      >
        Return to Programmes
      </RouterLink>
    </div>
  </MainLayout>
</template>
