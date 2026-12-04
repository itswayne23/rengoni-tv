<script setup lang="ts">
import { ref, computed } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { galleryItems } from '@/data/broadcasterData'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const selectedCategory = ref<string>('All')
const categories = ['All', 'Studio & Broadcast', 'Cultural Events', 'Awards', 'Behind the Scenes']

const filteredItems = computed(() =>
  selectedCategory.value === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === selectedCategory.value),
)
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-slate-200/80 py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          Media & Productions
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2">
          {{ isAssamese ? 'ষ্টুডিঅ’ আৰু অনুষ্ঠান গেলেৰী' : 'Studio & Event Gallery' }}
        </h1>
        <p class="mt-3 text-slate-600 max-w-2xl text-base">
          Highlights from Rengoni TV sets, cultural broadcasts, reality stages, and production units across Assam.
        </p>

        <div class="mt-6 flex flex-wrap gap-2">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            @click="selectedCategory = cat"
            class="px-3.5 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors"
            :class="
              selectedCategory === cat
                ? 'bg-slate-900 text-white'
                : 'bg-[#F1EFEA] text-slate-700 hover:bg-slate-200'
            "
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </section>

    <section class="py-12 bg-[#FAF9F6]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <figure
            v-for="item in filteredItems"
            :key="item.id"
            class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs"
          >
            <img
              :src="item.imageUrl"
              :alt="item.title"
              class="w-full aspect-video object-cover"
              loading="lazy"
            />
            <figcaption class="p-5">
              <div class="flex items-center justify-between text-xs mb-1.5">
                <span class="font-semibold text-rengoni-crimson uppercase tracking-wider">
                  {{ item.category }}
                </span>
                <span class="text-slate-500">{{ item.year }}</span>
              </div>
              <h2 class="font-serif text-xl text-slate-900">{{ item.title }}</h2>
              <p class="mt-1.5 text-sm text-slate-600">{{ item.caption }}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
