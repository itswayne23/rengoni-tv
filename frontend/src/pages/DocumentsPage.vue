<script setup lang="ts">
import { FileDown, FileText, CheckCircle2 } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const { documents } = useBroadcasterStore()
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-[#E7DFD3] py-12">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          Official Downloads
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2">
          {{ isAssamese ? 'নথি-পত্ৰ আৰু পঞ্জীয়ন প্ৰপত্ৰ' : 'Documents & Registration Forms' }}
        </h1>
        <p class="mt-3 text-slate-600 max-w-2xl text-base">
          Access official Rengoni TV registration forms, award guidelines, and downloadable corporate documents.
        </p>
      </div>
    </section>

    <section class="py-12 bg-[#FBF7F0]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div
          v-for="doc in documents"
          :key="doc.id"
          class="p-6 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div class="space-y-2.5">
            <div class="flex flex-wrap items-center gap-2 text-xs">
              <span class="px-2.5 py-1 rounded-full bg-rose-50 text-rengoni-crimson font-semibold">
                {{ doc.badge }}
              </span>
              <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                <CheckCircle2 class="w-3.5 h-3.5" />
                {{ doc.status }}
              </span>
              <span class="text-slate-500">{{ doc.fileType }} • Updated {{ doc.updatedAt }}</span>
            </div>

            <h2 class="font-serif text-2xl sm:text-3xl text-slate-950 flex items-center gap-2.5">
              <FileText class="w-6 h-6 text-amber-600 shrink-0 hidden sm:block" />
              <span>{{ doc.title }}</span>
            </h2>
            <p class="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              {{ doc.description }}
            </p>
          </div>

          <a
            :href="doc.fileUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#181326] text-white text-sm font-semibold hover:bg-rengoni-crimson transition-colors shrink-0"
          >
            <FileDown class="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
