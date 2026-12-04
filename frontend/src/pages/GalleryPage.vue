<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { X, ChevronLeft, ChevronRight, Maximize2 } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import { useLocale } from '@/composables/useLocale'
import type { GalleryItem } from '@/types/broadcaster'

const { isAssamese } = useLocale()
const { gallery: galleryItems } = useBroadcasterStore()
const selectedCategory = ref<string>('All')
const categories = ['All', 'Studio & Broadcast', 'Cultural Events', 'Awards', 'Behind the Scenes']

const filteredItems = computed(() =>
  selectedCategory.value === 'All'
    ? galleryItems.value
    : galleryItems.value.filter((item) => item.category === selectedCategory.value),
)

const activeIndex = ref<number | null>(null)
const activeItem = computed<GalleryItem | null>(() =>
  activeIndex.value !== null ? (filteredItems.value[activeIndex.value] ?? null) : null,
)

function openLightbox(index: number) {
  activeIndex.value = index
}

function closeLightbox() {
  activeIndex.value = null
}

function prevItem() {
  if (activeIndex.value === null) return
  const total = filteredItems.value.length
  activeIndex.value = (activeIndex.value - 1 + total) % total
}

function nextItem() {
  if (activeIndex.value === null) return
  const total = filteredItems.value.length
  activeIndex.value = (activeIndex.value + 1) % total
}

function onKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevItem()
  if (e.key === 'ArrowRight') nextItem()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-[#E7DFD3] py-12">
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
            @click="selectedCategory = cat; closeLightbox()"
            class="px-3.5 py-2 rounded-md text-xs font-semibold cursor-pointer transition-all duration-200"
            :class="
              selectedCategory === cat
                ? 'bg-[#181326] text-white shadow-xs scale-[1.03]'
                : 'bg-[#F3ECE1] text-slate-700 hover:bg-slate-200'
            "
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </section>

    <section class="py-12 bg-[#FBF7F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TransitionGroup
          name="programme-grid"
          tag="div"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative"
        >
          <figure
            v-for="(item, idx) in filteredItems"
            :key="item.id"
            @click="openLightbox(idx)"
            class="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            <div class="relative overflow-hidden">
              <img
                :src="item.imageUrl"
                :alt="item.title"
                class="w-full aspect-video object-cover ken-burns-hover"
                loading="lazy"
              />
              <div
                class="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
              >
                <span class="p-2.5 rounded-full bg-white/90 text-slate-900 shadow-md">
                  <Maximize2 class="w-4 h-4" />
                </span>
              </div>
            </div>
            <figcaption class="p-5">
              <div class="flex items-center justify-between text-xs mb-1.5">
                <span class="font-semibold text-rengoni-crimson uppercase tracking-wider">
                  {{ item.category }}
                </span>
                <span class="text-slate-500">{{ item.year }}</span>
              </div>
              <h2 class="font-serif text-xl text-slate-900 group-hover:text-rengoni-crimson transition-colors">
                {{ item.title }}
              </h2>
              <p class="mt-1.5 text-sm text-slate-600">{{ item.caption }}</p>
            </figcaption>
          </figure>
        </TransitionGroup>
      </div>
    </section>

    <!-- Animated Lightbox Modal -->
    <Transition name="modal-fade">
      <div
        v-if="activeItem"
        @click.self="closeLightbox"
        class="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
      >
        <div class="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl">
          <button
            type="button"
            @click="closeLightbox"
            aria-label="Close preview"
            class="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-slate-950/75 text-white flex items-center justify-center hover:bg-rengoni-crimson transition-colors cursor-pointer"
          >
            <X class="w-4 h-4" />
          </button>

          <div class="relative bg-slate-950">
            <img
              :src="activeItem.imageUrl"
              :alt="activeItem.title"
              class="w-full max-h-[65vh] object-contain mx-auto"
            />
            <button
              v-if="filteredItems.length > 1"
              type="button"
              @click.stop="prevItem"
              aria-label="Previous image"
              class="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-rengoni-crimson transition-colors cursor-pointer"
            >
              <ChevronLeft class="w-5 h-5" />
            </button>
            <button
              v-if="filteredItems.length > 1"
              type="button"
              @click.stop="nextItem"
              aria-label="Next image"
              class="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/70 text-white flex items-center justify-center hover:bg-rengoni-crimson transition-colors cursor-pointer"
            >
              <ChevronRight class="w-5 h-5" />
            </button>
          </div>

          <div class="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p class="text-xs font-semibold uppercase tracking-wider text-rengoni-crimson">
                {{ activeItem.category }} • {{ activeItem.year }}
              </p>
              <h3 class="font-serif text-2xl text-slate-950 mt-0.5">{{ activeItem.title }}</h3>
              <p class="text-sm text-slate-600 mt-1">{{ activeItem.caption }}</p>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </MainLayout>
</template>
