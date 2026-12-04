<script setup lang="ts">
import { computed, ref } from 'vue'
import { Search } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import ProgrammeCard from '@/components/ProgrammeCard.vue'
import { categories, programmes } from '@/data/broadcasterData'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const selectedCategory = ref<string>('all')
const searchQuery = ref<string>('')

const filteredProgrammes = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  return [...programmes]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .filter((p) => {
      const matchesCategory =
        selectedCategory.value === 'all' || p.categorySlug === selectedCategory.value
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.synopsis.toLowerCase().includes(query) ||
        p.categoryName.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
})
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-slate-200/80 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          {{ isAssamese ? 'অনুষ্ঠান সূচী' : 'Broadcast Catalogue' }}
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2">
          {{ isAssamese ? 'ৰেঙণি টিভিৰ অনুষ্ঠানসমূহ' : 'Programmes & Productions' }}
        </h1>
        <p class="mt-3 text-slate-600 max-w-2xl text-base leading-relaxed">
          {{
            isAssamese
              ? 'ধাৰাবাহিক, হাস্যৰস, ৰিয়েলিটি শ্ব’, বিহু সংগীত আৰু ভক্তিমূলক অনুষ্ঠানসমূহৰ সম্পূৰ্ণ তথ্য।'
              : 'Explore Rengoni TV’s Assamese television serials, comedy, reality competitions, Bihu music specials, and devotional programming.'
          }}
        </p>

        <!-- Filter & Search Bar -->
        <div class="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              @click="selectedCategory = 'all'"
              class="px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer"
              :class="
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white'
                  : 'bg-[#F1EFEA] text-slate-700 hover:bg-slate-200'
              "
            >
              {{ isAssamese ? 'সকলো' : 'All Programmes' }}
            </button>
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="selectedCategory = cat.slug"
              class="px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer"
              :class="
                selectedCategory === cat.slug
                  ? 'bg-rengoni-crimson text-white'
                  : 'bg-[#F1EFEA] text-slate-700 hover:bg-slate-200'
              "
            >
              {{ isAssamese ? cat.nameAs : cat.name }}
            </button>
          </div>

          <div class="relative w-full lg:w-72">
            <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="searchQuery"
              type="search"
              :placeholder="isAssamese ? 'অনুষ্ঠান বিচাৰক...' : 'Search programmes...'"
              class="w-full pl-9 pr-4 py-2 rounded-md border border-slate-300 bg-[#FAF9F6] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="py-12 bg-[#FAF9F6]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-if="filteredProgrammes.length"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <ProgrammeCard
            v-for="programme in filteredProgrammes"
            :key="programme.id"
            :programme="programme"
          />
        </div>

        <div
          v-else
          class="text-center py-16 bg-white rounded-xl border border-slate-200"
        >
          <p class="font-serif text-2xl text-slate-900">No programmes matched your filter.</p>
          <button
            type="button"
            @click="selectedCategory = 'all'; searchQuery = ''"
            class="mt-4 px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-medium cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
