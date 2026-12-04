<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  ArrowRight,
  Award,
  FileDown,
  Tv,
  Users,
  Video,
  Megaphone,
  Sparkles,
  Search,
  Radio,
} from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import ProgrammeCard from '@/components/ProgrammeCard.vue'
import AnimatedCounter from '@/components/AnimatedCounter.vue'
import { useLocale } from '@/composables/useLocale'
import { announcements, categories, documents, programmes } from '@/data/broadcasterData'

const { isAssamese } = useLocale()

const selectedCategory = ref<string>('all')
const searchQuery = ref<string>('')

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { all: programmes.length }
  for (const p of programmes) {
    counts[p.categorySlug] = (counts[p.categorySlug] ?? 0) + 1
  }
  return counts
})

const visibleProgrammes = computed(() => {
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

const rmaDoc = documents[0]
const latestAnnouncements = announcements.slice(0, 3)

const marqueeItems = [
  'A M Television Pvt. Ltd.',
  'Launched 3 June 2013',
  '57+ Original Assamese Productions',
  'Rengoni Music Awards (RGMA) 2025/26',
  'Ulubari, Guwahati, Assam',
  'Official YouTube Archives',
]

// Interactive Hero Parallax & Cursor Spotlight
const heroX = ref(0)
const heroY = ref(0)
const spotlightX = ref(50)
const spotlightY = ref(35)

function onHeroMouseMove(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement
  const rect = el.getBoundingClientRect()
  const nx = (e.clientX - rect.left) / rect.width
  const ny = (e.clientY - rect.top) / rect.height
  heroX.value = (nx - 0.5) * 18
  heroY.value = (ny - 0.5) * 14
  spotlightX.value = Math.round(nx * 100)
  spotlightY.value = Math.round(ny * 100)
}

function resetHeroParallax() {
  heroX.value = 0
  heroY.value = 0
}
</script>

<template>
  <MainLayout>
    <!-- Brand-Led Interactive Editorial Hero -->
    <section
      @mousemove="onHeroMouseMove"
      @mouseleave="resetHeroParallax"
      class="relative overflow-hidden border-b border-slate-200/80 bg-[#FAF9F6]"
    >
      <!-- Cursor-Reactive Ambient Spotlight -->
      <div
        class="pointer-events-none absolute inset-0 transition-opacity duration-500"
        :style="{
          background: `radial-gradient(620px circle at ${spotlightX}% ${spotlightY}%, rgba(229, 9, 73, 0.07), rgba(245, 184, 46, 0.06) 40%, transparent 72%)`,
        }"
      />

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div class="lg:col-span-6 space-y-6">
            <!-- Live Broadcast Waveform Badge -->
            <div
              v-reveal="{ delay: 0, variant: 'down' }"
              class="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold uppercase tracking-wider"
            >
              <span class="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                <span class="w-0.5 h-3 bg-rengoni-crimson rounded-full wave-bar" />
                <span class="w-0.5 h-3 bg-rengoni-crimson rounded-full wave-bar wave-bar-delay-1" />
                <span class="w-0.5 h-3 bg-amber-600 rounded-full wave-bar wave-bar-delay-2" />
                <span class="w-0.5 h-3 bg-rengoni-crimson rounded-full wave-bar wave-bar-delay-3" />
              </span>
              <span>
                {{
                  isAssamese
                    ? 'অসমৰ অগ্ৰণী মনোৰঞ্জন টেলিভিছন নেটৱৰ্ক'
                    : 'On Air Across Assam • Est. 3 June 2013'
                }}
              </span>
            </div>

            <h1
              v-reveal="{ delay: 80, variant: 'up' }"
              class="font-serif text-slate-950 tracking-tight"
              :class="
                isAssamese
                  ? 'text-3xl sm:text-4xl lg:text-5xl leading-[1.2]'
                  : 'text-4xl sm:text-5xl lg:text-6xl leading-[1.08]'
              "
            >
              {{
                isAssamese
                  ? 'অসমীয়া কাহিনী, সংস্কৃতি আৰু পৰিয়ালৰ মনোৰঞ্জনৰ কণ্ঠস্বৰ।'
                  : 'Stories That Bring Assamese Households Together.'
              }}
            </h1>

            <p
              v-reveal="{ delay: 160, variant: 'up' }"
              class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl"
            >
              {{
                isAssamese
                  ? 'এ এম টেলিভিছন প্ৰাইভেট লিমিটেডৰ অধীনত ৰেঙণি টিভিয়ে প্ৰতিদিনে অসমৰ ঘৰে ঘৰে মৌলিক ধাৰাবাহিক, হাস্যৰস, ৰিয়েলিটি শ্ব’ আৰু সাংস্কৃতিক অনুষ্ঠান আগবঢ়াই আহিছে।'
                  : 'Owned by A M Television Pvt. Ltd., Rengoni TV brings beloved family dramas, satirical comedy, statewide talent stages, and Bihu celebrations to households across Northeast India.'
              }}
            </p>

            <div v-reveal="{ delay: 240, variant: 'up' }" class="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#all-programmes"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark hover:-translate-y-0.5 hover:shadow-lg transition-all shadow-sm"
              >
                <span>{{ isAssamese ? `সকলো অনুষ্ঠান (${programmes.length})` : `Explore All ${programmes.length} Programmes` }}</span>
                <ArrowRight class="w-4 h-4" />
              </a>

              <RouterLink
                to="/about"
                class="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 hover:-translate-y-0.5 transition-all"
              >
                <span>{{ isAssamese ? 'নেটৱৰ্কৰ বিষয়ে' : 'About the Network' }}</span>
              </RouterLink>
            </div>
          </div>

          <!-- Parallax Floating Editorial Broadcast Mosaic -->
          <div class="lg:col-span-6">
            <div class="grid grid-cols-2 gap-4">
              <div
                class="space-y-4 transition-transform duration-300 ease-out"
                :style="{ transform: `translate3d(${heroX * 0.45}px, ${heroY * 0.45}px, 0)` }"
              >
                <div class="animate-float-slow">
                  <RouterLink
                    to="/programmes/beharbari-outpost"
                    class="group block rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all"
                  >
                    <div class="overflow-hidden">
                      <img
                        src="https://rengonitv.com/wp-content/uploads/2024/08/BOP-Website-thumbnail.jpg"
                        alt="Beharbari Outpost on Rengoni TV"
                        class="w-full aspect-video object-cover ken-burns-hover"
                      />
                    </div>
                    <div class="p-3.5">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-rengoni-crimson">
                        {{ isAssamese ? 'হাস্যৰস ধাৰাবাহিক' : 'Signature Comedy' }}
                      </p>
                      <p class="font-serif text-lg text-slate-900 mt-0.5 group-hover:text-rengoni-crimson transition-colors">
                        Beharbari Outpost
                      </p>
                    </div>
                  </RouterLink>
                </div>

                <div class="rounded-xl p-5 bg-slate-900 text-white shadow-sm">
                  <p class="text-xs uppercase tracking-wider text-amber-400 font-semibold">
                    {{ isAssamese ? 'মৌলিক অনুষ্ঠান' : 'Original Productions' }}
                  </p>
                  <p class="font-serif text-3xl mt-1">
                    <AnimatedCounter :target="programmes.length" suffix="+" />
                  </p>
                  <p class="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    {{
                      isAssamese
                        ? 'ধাৰাবাহিক, ৰিয়েলিটি শ্ব’, সংগীত আৰু ভক্তিমূলক অনুষ্ঠান।'
                        : 'Serials, reality competitions, music specials, and devotional broadcasts.'
                    }}
                  </p>
                </div>
              </div>

              <div
                class="space-y-4 pt-6 transition-transform duration-300 ease-out"
                :style="{ transform: `translate3d(${-heroX * 0.45}px, ${-heroY * 0.45}px, 0)` }"
              >
                <div class="animate-float-reverse space-y-4">
                  <div class="rounded-xl p-5 bg-[#F1EFEA] border border-slate-200 shadow-xs">
                    <p class="text-xs uppercase tracking-wider text-rengoni-crimson font-semibold">
                      RMA 2025/26
                    </p>
                    <p class="font-serif text-xl text-slate-900 mt-1">
                      {{ isAssamese ? 'ৰেঙণি সংগীত বঁটা' : 'Rengoni Music Awards' }}
                    </p>
                    <RouterLink
                      to="/documents"
                      class="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 hover:text-rengoni-crimson"
                    >
                      <span>{{ isAssamese ? 'পঞ্জীয়ন মুকলি' : 'Registration Open' }}</span>
                      <ArrowRight class="w-3.5 h-3.5" />
                    </RouterLink>
                  </div>

                  <RouterLink
                    to="/programmes/henguliya"
                    class="group block rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-xl transition-all"
                  >
                    <div class="overflow-hidden">
                      <img
                        src="https://rengonitv.com/wp-content/uploads/2024/10/henguliya-website-1.jpg"
                        alt="Henguliya on Rengoni TV"
                        class="w-full aspect-video object-cover ken-burns-hover"
                      />
                    </div>
                    <div class="p-3.5">
                      <p class="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                        {{ isAssamese ? 'প্ৰাইমটাইম ধাৰাবাহিক' : 'Primetime Drama' }}
                      </p>
                      <p class="font-serif text-lg text-slate-900 mt-0.5 group-hover:text-rengoni-crimson transition-colors">
                        Henguliya
                      </p>
                    </div>
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Kinetic Broadcast Cultural Marquee -->
    <div class="bg-slate-900 text-slate-200 py-3 overflow-hidden border-b border-slate-800">
      <div class="animate-marquee flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.2em]">
        <template v-for="loop in 2" :key="loop">
          <span
            v-for="item in marqueeItems"
            :key="`${loop}-${item}`"
            class="inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span>{{ item }}</span>
            <Radio class="w-3.5 h-3.5 text-rengoni-crimson" />
          </span>
        </template>
      </div>
    </div>

    <!-- Animated Broadcast Milestones & Pillars -->
    <section class="bg-white border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <!-- Milestone Counters -->
        <div
          v-reveal="{ variant: 'up' }"
          class="grid grid-cols-2 lg:grid-cols-4 gap-6 pb-10 mb-10 border-b border-slate-200/70"
        >
          <div>
            <p class="font-serif text-3xl sm:text-4xl text-slate-950">
              <AnimatedCounter :target="2013" />
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? '৩ জুনত সম্প্ৰচাৰ আৰম্ভ' : 'Launched 3 June' }}
            </p>
          </div>
          <div>
            <p class="font-serif text-3xl sm:text-4xl text-rengoni-crimson">
              <AnimatedCounter :target="programmes.length" suffix="+" />
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? 'মৌলিক অনুষ্ঠান' : 'Original Programmes' }}
            </p>
          </div>
          <div>
            <p class="font-serif text-3xl sm:text-4xl text-slate-950">
              <AnimatedCounter :target="categories.length" />
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? 'মনোৰঞ্জন শিতান' : 'Programming Genres' }}
            </p>
          </div>
          <div>
            <p class="font-serif text-3xl sm:text-4xl text-amber-600">
              24/7
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? 'অসমীয়া টেলিভিছন সম্প্ৰচাৰ' : 'Assamese Broadcast' }}
            </p>
          </div>
        </div>

        <!-- 4 Broadcaster Pillars -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-reveal="{ delay: 0, variant: 'up' }" class="flex items-start gap-3.5">
            <div class="p-2.5 rounded-lg bg-rose-50 text-rengoni-crimson shrink-0">
              <Tv class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-sm font-bold text-slate-900">
                {{ isAssamese ? 'পৰিয়ালমুখী টেলিভিছন' : 'Family-First Television' }}
              </h2>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                {{
                  isAssamese
                    ? 'প্ৰতিটো প্ৰজন্মৰ বাবে প্ৰাইমটাইম ধাৰাবাহিক, ভক্তিমূলক আৰু ৰিয়েলিটি শ্ব’।'
                    : 'Primetime serials, devotional stories, and weekend reality shows for every generation.'
                }}
              </p>
            </div>
          </div>

          <div v-reveal="{ delay: 80, variant: 'up' }" class="flex items-start gap-3.5">
            <div class="p-2.5 rounded-lg bg-amber-50 text-amber-700 shrink-0">
              <Sparkles class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-sm font-bold text-slate-900">
                {{ isAssamese ? 'অসমীয়া সাংস্কৃতিক পৰিচয়' : 'Assamese Cultural Identity' }}
              </h2>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                {{
                  isAssamese
                    ? 'অসমৰ ভাষা, বিহু পৰম্পৰা, সংগীত আৰু আঞ্চলিক কাহিনীৰ সৈতে গভীৰ সম্পৰ্ক।'
                    : 'Rooted in Assam’s language, Bihu traditions, music, and regional storytelling.'
                }}
              </p>
            </div>
          </div>

          <div v-reveal="{ delay: 160, variant: 'up' }" class="flex items-start gap-3.5">
            <div class="p-2.5 rounded-lg bg-slate-100 text-slate-800 shrink-0">
              <Video class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-sm font-bold text-slate-900">
                {{ isAssamese ? 'আনুষ্ঠানিক ইউটিউব আৰ্কাইভ' : 'Official YouTube Archives' }}
              </h2>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                {{
                  isAssamese
                    ? 'প্ৰতিটো অনুষ্ঠান ৰেঙণি টিভিৰ আনুষ্ঠানিক ইউটিউব প্লেলিষ্টৰ সৈতে সংযুক্ত।'
                    : 'Every programme links directly to Rengoni TV’s verified YouTube playlists.'
                }}
              </p>
            </div>
          </div>

          <div v-reveal="{ delay: 240, variant: 'up' }" class="flex items-start gap-3.5">
            <div class="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 shrink-0">
              <Users class="w-5 h-5" />
            </div>
            <div>
              <h2 class="text-sm font-bold text-slate-900">
                {{ isAssamese ? 'বিজ্ঞাপন আৰু ব্ৰেণ্ড প্ৰসাৰ' : 'Advertiser & Partner Reach' }}
              </h2>
              <p class="text-xs text-slate-600 mt-1 leading-relaxed">
                {{
                  isAssamese
                    ? 'উত্তৰ-পূব ভাৰতৰ আঞ্চলিক আৰু ৰাষ্ট্ৰীয় ব্ৰেণ্ডৰ বাবে বিশ্বাসযোগ্য মাধ্যম।'
                    : 'Trusted media platform for regional and national brands across Northeast India.'
                }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Complete Interactive Programme Showcase (All Programmes on Homepage) -->
    <section id="all-programmes" class="py-16 bg-[#FAF9F6] scroll-mt-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-reveal="{ variant: 'up' }"
          class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
              {{ isAssamese ? 'সম্পূৰ্ণ অনুষ্ঠান সূচী' : 'Complete Broadcast Catalogue' }}
            </p>
            <h2 class="font-serif text-3xl sm:text-4xl text-slate-950 mt-1">
              {{
                isAssamese
                  ? `ৰেঙণি টিভিৰ সকলো অনুষ্ঠান (${programmes.length})`
                  : `All Rengoni Programmes (${programmes.length})`
              }}
            </h2>
          </div>

          <RouterLink
            to="/programmes"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-rengoni-crimson"
          >
            <span>{{ isAssamese ? 'সুকীয়া অনুষ্ঠান পৃষ্ঠা চাওক' : 'Open Dedicated Programmes Page' }}</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <!-- Animated Category Tabs & Search -->
        <div
          v-reveal="{ delay: 80, variant: 'up' }"
          class="mb-8 p-4 rounded-xl bg-white border border-slate-200/90 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              @click="selectedCategory = 'all'"
              class="px-3.5 py-2 rounded-md text-xs font-semibold transition-all duration-200 cursor-pointer"
              :class="
                selectedCategory === 'all'
                  ? 'bg-slate-900 text-white shadow-xs scale-[1.03]'
                  : 'bg-[#F1EFEA] text-slate-700 hover:bg-slate-200'
              "
            >
              {{ isAssamese ? 'সকলো' : 'All' }} ({{ categoryCounts.all }})
            </button>

            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="selectedCategory = cat.slug"
              class="px-3.5 py-2 rounded-md text-xs font-semibold transition-all duration-200 cursor-pointer"
              :class="
                selectedCategory === cat.slug
                  ? 'bg-rengoni-crimson text-white shadow-xs scale-[1.03]'
                  : 'bg-[#F1EFEA] text-slate-700 hover:bg-slate-200'
              "
            >
              {{ isAssamese ? cat.nameAs : cat.name }} ({{ categoryCounts[cat.slug] ?? 0 }})
            </button>
          </div>

          <div class="relative w-full lg:w-72 shrink-0">
            <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="searchQuery"
              type="search"
              :placeholder="isAssamese ? 'অনুষ্ঠান বিচাৰক...' : 'Filter programmes by title...'"
              class="w-full pl-9 pr-4 py-2 rounded-md border border-slate-300 bg-[#FAF9F6] text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
            />
          </div>
        </div>

        <!-- Animated Grid of All Programmes -->
        <TransitionGroup
          v-if="visibleProgrammes.length"
          name="programme-grid"
          tag="div"
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative"
        >
          <ProgrammeCard
            v-for="programme in visibleProgrammes"
            :key="programme.id"
            :programme="programme"
          />
        </TransitionGroup>

        <div
          v-else
          class="text-center py-14 bg-white rounded-xl border border-slate-200"
        >
          <p class="font-serif text-2xl text-slate-900">No programmes matched your filter.</p>
          <button
            type="button"
            @click="selectedCategory = 'all'; searchQuery = ''"
            class="mt-4 px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-medium cursor-pointer"
          >
            Show All {{ programmes.length }} Programmes
          </button>
        </div>
      </div>
    </section>

    <!-- Official RMA 2025/26 Spotlight -->
    <section class="relative overflow-hidden py-14 bg-slate-900 text-white">
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rengoni-crimson via-rengoni-purple to-rengoni-amber animate-gradient-shimmer"
      />
      <div v-reveal="{ variant: 'up' }" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div class="lg:col-span-8 space-y-3">
            <div class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Award class="w-4 h-4" />
              <span>{{ rmaDoc.badge }} • {{ rmaDoc.status }}</span>
            </div>
            <h2 class="font-serif text-3xl sm:text-4xl text-white">
              {{ rmaDoc.title }}
            </h2>
            <p class="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
              {{ rmaDoc.description }}
            </p>
          </div>

          <div class="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <a
              :href="rmaDoc.fileUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark hover:-translate-y-0.5 transition-all"
            >
              <FileDown class="w-4 h-4" />
              <span>Download PDF Form</span>
            </a>
            <RouterLink
              to="/documents"
              class="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-700 text-slate-200 text-sm font-semibold hover:bg-slate-800 transition-colors"
            >
              <span>All Documents</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest Announcements & Updates -->
    <section class="py-16 bg-white border-b border-slate-200/80">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-reveal="{ variant: 'up' }"
          class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
              {{ isAssamese ? 'শেহতীয়া ঘোষণা' : 'Newsroom & Bulletins' }}
            </p>
            <h2 class="font-serif text-3xl sm:text-4xl text-slate-950 mt-1">
              {{ isAssamese ? 'বাতৰি আৰু আনুষ্ঠানিক ঘোষণা' : 'Updates & Announcements' }}
            </h2>
          </div>

          <RouterLink
            to="/updates"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-rengoni-crimson"
          >
            <span>{{ isAssamese ? 'সকলো ঘোষণা' : 'All Announcements' }}</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article
            v-for="(item, idx) in latestAnnouncements"
            :key="item.id"
            v-reveal="{ delay: idx * 90, variant: 'up' }"
            class="p-6 rounded-xl bg-[#FAF9F6] border border-slate-200 hover:border-slate-300 hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div class="flex items-center justify-between gap-2 text-xs mb-3">
                <span class="inline-flex items-center gap-1 font-semibold text-rengoni-crimson">
                  <Megaphone class="w-3.5 h-3.5" />
                  {{ item.badge }}
                </span>
                <span class="text-slate-500">{{ item.publishedAt }}</span>
              </div>
              <h3 class="font-serif text-xl text-slate-900 leading-snug">
                {{ isAssamese ? item.titleAs : item.title }}
              </h3>
              <p class="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {{ item.summary }}
              </p>
            </div>

            <div class="mt-5 pt-4 border-t border-slate-200/70">
              <a
                v-if="item.actionUrl"
                :href="item.actionUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-rengoni-crimson"
              >
                <span>{{ item.actionLabel }}</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </a>
              <RouterLink
                v-else
                to="/updates"
                class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-rengoni-crimson"
              >
                <span>Read Bulletin</span>
                <ArrowRight class="w-3.5 h-3.5" />
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Corporate & Advertiser Inquiry Callout -->
    <section class="py-14 bg-[#F1EFEA]">
      <div v-reveal="{ variant: 'scale' }" class="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          Advertising, Production & Corporate Inquiries
        </p>
        <h2 class="font-serif text-3xl sm:text-4xl text-slate-950">
          Connect With Rengoni TV
        </h2>
        <p class="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Reach out to A M Television Pvt. Ltd. in Ulubari, Guwahati for sponsorships, commercial airtime, or partnership proposals.
        </p>
        <div class="pt-2">
          <RouterLink
            to="/contact"
            class="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-slate-900 text-white text-sm font-semibold hover:bg-rengoni-crimson hover:-translate-y-0.5 transition-all"
          >
            <span>Contact Corporate Desk</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
