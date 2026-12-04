<script setup lang="ts">
import { ref, computed } from 'vue'
import { Megaphone, ArrowUpRight } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const { announcements } = useBroadcasterStore()
const selectedType = ref<string>('All')
const types = ['All', 'Award', 'Programming', 'Corporate']

const filteredAnnouncements = computed(() =>
  selectedType.value === 'All'
    ? announcements.value
    : announcements.value.filter((a) => a.category === selectedType.value),
)
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-[#E7DFD3] py-12">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          Newsroom & Official Notices
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2">
          {{ isAssamese ? 'ঘোষণা আৰু বাতৰি' : 'Updates & Announcements' }}
        </h1>
        <p class="mt-3 text-slate-600 max-w-2xl text-base">
          Official network bulletins, programme launch notices, and award registration announcements from Rengoni TV.
        </p>

        <div class="mt-6 flex flex-wrap gap-2">
          <button
            v-for="t in types"
            :key="t"
            type="button"
            @click="selectedType = t"
            class="px-3.5 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors"
            :class="
              selectedType === t
                ? 'bg-[#181326] text-white'
                : 'bg-[#F3ECE1] text-slate-700 hover:bg-slate-200'
            "
          >
            {{ t }}
          </button>
        </div>
      </div>
    </section>

    <section class="py-12 bg-[#FBF7F0]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <article
          v-for="item in filteredAnnouncements"
          :key="item.id"
          class="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs"
        >
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rengoni-crimson font-semibold">
                <Megaphone class="w-3.5 h-3.5" />
                {{ item.badge }}
              </span>
              <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
                {{ item.category }}
              </span>
            </div>
            <span class="text-slate-500">{{ item.publishedAt }}</span>
          </div>

          <h2 class="font-serif text-2xl sm:text-3xl text-slate-950">
            {{ isAssamese ? item.titleAs : item.title }}
          </h2>
          <p class="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            {{ item.summary }}
          </p>

          <div v-if="item.actionUrl" class="mt-5">
            <a
              :href="item.actionUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md bg-rengoni-crimson text-white text-xs font-semibold hover:bg-rengoni-crimson-dark transition-colors"
            >
              <span>{{ item.actionLabel }}</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>
    </section>
  </MainLayout>
</template>
