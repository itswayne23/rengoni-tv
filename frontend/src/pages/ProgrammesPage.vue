<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search, Tv, Sparkles } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import ProgrammeCard from '@/components/ProgrammeCard.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const { categories, programmes } = useBroadcasterStore()
const selectedCategory = ref<string>('all')
const searchQuery = ref<string>('')

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { all: programmes.value.length }
  for (const p of programmes.value) {
    counts[p.section] = (counts[p.section] ?? 0) + 1
  }
  return counts
})

const filteredProgrammes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return [...programmes.value]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .filter((p) => {
      const matchesCategory =
        selectedCategory.value === 'all' || p.section === selectedCategory.value
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.synopsis.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
})

const tvSerials = computed(() =>
  filteredProgrammes.value.filter((p) => p.section === 'tv-serials'),
)
const realityShows = computed(() =>
  filteredProgrammes.value.filter((p) => p.section === 'reality-shows'),
)

function onGridMouseMove(e: MouseEvent) {
  const grid = e.currentTarget as HTMLElement
  grid.querySelectorAll<HTMLElement>('.spotlight-card').forEach((card) => {
    const r = card.getBoundingClientRect()
    card.style.setProperty('--grid-mx', `${e.clientX - r.left}px`)
    card.style.setProperty('--grid-my', `${e.clientY - r.top}px`)
  })
}
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-[#E7DFD3] py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          {{ isAssamese ? 'অনুষ্ঠান সূচী' : 'Official Broadcast Catalogue' }}
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2">
          {{ isAssamese ? 'ৰেঙণি টিভিৰ অনুষ্ঠানসমূহ' : 'TV Serials & Reality Shows' }}
        </h1>
        <p class="mt-3 text-slate-600 max-w-2xl text-base leading-relaxed">
          {{
            isAssamese
              ? 'ৰেঙণি টিভিৰ আনুষ্ঠানিক ক্ৰমত সজোৱা টিভি ধাৰাবাহিক আৰু ৰিয়েলিটি শ্ব’সমূহ।'
              : 'Explore Rengoni TV’s official lineup of 48 TV Serials and 12 Reality Shows in the exact broadcast order.'
          }}
        </p>

        <!-- Filter & Search Bar -->
        <div class="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              @click="selectedCategory = 'all'"
              class="spring-hover px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              :class="
                selectedCategory === 'all'
                  ? 'bg-[#181326] text-white shadow-sm'
                  : 'bg-[#F3ECE1] text-slate-700 hover:bg-slate-200'
              "
            >
              {{ isAssamese ? 'সকলো' : 'All' }} ({{ categoryCounts.all }})
            </button>
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="selectedCategory = cat.slug"
              class="spring-hover px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              :class="
                selectedCategory === cat.slug
                  ? 'bg-rengoni-crimson text-white shadow-sm'
                  : 'bg-[#F3ECE1] text-slate-700 hover:bg-slate-200'
              "
            >
              {{ isAssamese ? cat.nameAs : cat.name }} ({{ categoryCounts[cat.slug] ?? 0 }})
            </button>
          </div>

          <div class="relative w-full lg:w-72">
            <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="searchQuery"
              type="search"
              :placeholder="isAssamese ? 'অনুষ্ঠান বিচাৰক...' : 'Search programmes...'"
              class="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 bg-[#FBF7F0] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="py-12 bg-[#FBF7F0] overflow-x-clip">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <!-- Section 1: TV Serials -->
        <div v-if="tvSerials.length" class="space-y-6">
          <div class="flex items-center justify-between border-b border-[#E7DFD3] pb-4">
            <div class="flex items-center gap-3">
              <div class="p-2.5 rounded-xl bg-rose-50 text-rengoni-crimson">
                <Tv class="w-5 h-5" />
              </div>
              <div>
                <h2 class="font-serif text-3xl text-[#181326]">
                  {{ isAssamese ? 'টিভি ধাৰাবাহিক' : 'TV Serials' }}
                </h2>
                <p class="text-xs text-[#575068]">
                  {{ tvSerials.length }} {{ isAssamese ? 'খন ধাৰাবাহিক' : 'Serials in Official Order' }}
                </p>
              </div>
            </div>
          </div>

          <div
            @mousemove="onGridMouseMove"
            class="spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div v-for="(programme, idx) in tvSerials" :key="programme.id" v-assemble="idx">
              <ProgrammeCard :programme="programme" />
            </div>
          </div>
        </div>

        <!-- Section 2: Reality Shows -->
        <div v-if="realityShows.length" class="space-y-6">
          <div class="flex items-center justify-between border-b border-[#E7DFD3] pb-4">
            <div class="flex items-center gap-3">
              <div class="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                <Sparkles class="w-5 h-5" />
              </div>
              <div>
                <h2 class="font-serif text-3xl text-[#181326]">
                  {{ isAssamese ? 'ৰিয়েলিটি শ্ব’' : 'Reality Shows' }}
                </h2>
                <p class="text-xs text-[#575068]">
                  {{ realityShows.length }} {{ isAssamese ? 'টা অনুষ্ঠান' : 'Shows & Specials in Official Order' }}
                </p>
              </div>
            </div>
          </div>

          <div
            @mousemove="onGridMouseMove"
            class="spotlight-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div v-for="(programme, idx) in realityShows" :key="programme.id" v-assemble="idx">
              <ProgrammeCard :programme="programme" />
            </div>
          </div>
        </div>

        <div
          v-if="!tvSerials.length && !realityShows.length"
          class="text-center py-16 bg-white rounded-2xl border border-slate-200"
        >
          <p class="font-serif text-2xl text-slate-900">No programmes matched your filter.</p>
          <button
            type="button"
            @click="selectedCategory = 'all'; searchQuery = ''"
            class="mt-4 px-4 py-2 rounded-xl bg-[#181326] text-white text-sm font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
