<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Tv, HeartHandshake, Sparkles, Radio, ArrowRight } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-slate-200/80 py-14">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          {{ isAssamese ? 'আমাৰ বিষয়ে' : 'About the Broadcaster' }}
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2 leading-tight">
          {{
            isAssamese
              ? 'অসমৰ ঘৰে ঘৰে অসমীয়া কাহিনী আৰু সংস্কৃতিৰ সেতুবন্ধন।'
              : 'Championing Assamese Storytelling & Regional Television.'
          }}
        </h1>
        <p class="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
          Launched on <strong>3 June 2013</strong> and owned by <strong>A M Television Pvt. Ltd.</strong> (Guwahati, Assam), Rengoni TV is an Assamese-language General Entertainment Channel dedicated to original fiction, family comedy, cultural music showcases, reality talent platforms, and community-rooted television across Assam and Northeast India.
        </p>
      </div>
    </section>

    <section class="py-14 bg-[#FAF9F6]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div v-reveal="{ delay: 0, variant: 'up' }" class="p-8 rounded-xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-shadow">
            <Tv class="w-6 h-6 text-rengoni-crimson" />
            <h2 class="font-serif text-2xl text-slate-900">Editorial & Programming Philosophy</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              Every Rengoni TV production is crafted for shared family viewing—balancing relatable Assamese social narratives, satirical humour like <em>Beharbari Outpost</em>, and celebratory stage formats that discover emerging regional talent.
            </p>
          </div>

          <div v-reveal="{ delay: 80, variant: 'up' }" class="p-8 rounded-xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-shadow">
            <Sparkles class="w-6 h-6 text-amber-600" />
            <h2 class="font-serif text-2xl text-slate-900">Assamese Language & Cultural Stewardship</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              From Rongali Bihu specials to the Rengoni Music Awards (RGMA), the network actively invests in Assamese musicians, writers, actors, and independent production crews.
            </p>
          </div>

          <div v-reveal="{ delay: 160, variant: 'up' }" class="p-8 rounded-xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-shadow">
            <Radio class="w-6 h-6 text-slate-800" />
            <h2 class="font-serif text-2xl text-slate-900">Broadcast & Official Digital Presence</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              While linear television remains our core broadcast medium, Rengoni TV maintains verified YouTube playlists so viewers worldwide can revisit full episodes and cultural performances.
            </p>
          </div>

          <div v-reveal="{ delay: 240, variant: 'up' }" class="p-8 rounded-xl bg-white border border-slate-200 space-y-3 hover:shadow-md transition-shadow">
            <HeartHandshake class="w-6 h-6 text-emerald-700" />
            <h2 class="font-serif text-2xl text-slate-900">Partnerships & Commercial Reach</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              We work closely with regional enterprises, national consumer brands, and cultural sponsors to deliver high-trust television reach across urban and rural Assam.
            </p>
          </div>
        </div>

        <div class="mt-12 p-8 rounded-xl bg-slate-900 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 class="font-serif text-2xl">Explore Rengoni TV’s Current Lineup</h3>
            <p class="text-sm text-slate-300 mt-1">
              Browse our serials, reality shows, and official YouTube archives.
            </p>
          </div>
          <RouterLink
            to="/programmes"
            class="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark transition-colors shrink-0"
          >
            <span>View Programmes</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
