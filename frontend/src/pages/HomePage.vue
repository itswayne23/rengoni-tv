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
import HeroBroadcastStage from '@/components/HeroBroadcastStage.vue'
import { useLocale } from '@/composables/useLocale'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'

const { isAssamese } = useLocale()
const { announcements, categories, documents, programmes, settings } = useBroadcasterStore()
const brandLogoSrc = `${import.meta.env.BASE_URL}images/rengoni-logo.png`

const selectedCategory = ref<string>('all')
const searchQuery = ref<string>('')

const categoryCounts = computed(() => {
  const counts: Record<string, number> = { all: programmes.value.length }
  for (const p of programmes.value) {
    counts[p.section] = (counts[p.section] ?? 0) + 1
  }
  return counts
})

const visibleProgrammes = computed(() => {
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
  visibleProgrammes.value.filter((p) => p.section === 'tv-serials'),
)
const realityShows = computed(() =>
  visibleProgrammes.value.filter((p) => p.section === 'reality-shows'),
)

const rmaDoc = computed(() => documents.value[0])
const latestAnnouncements = computed(() => announcements.value.slice(0, 3))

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
  heroX.value = (nx - 0.5) * 22
  heroY.value = (ny - 0.5) * 16
  spotlightX.value = Math.round(nx * 100)
  spotlightY.value = Math.round(ny * 100)
}

function resetHeroParallax() {
  heroX.value = 0
  heroY.value = 0
}

function jumpToGenre(slug: string) {
  selectedCategory.value = slug
  document.getElementById('all-programmes')?.scrollIntoView({ behavior: 'smooth' })
}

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
    <!-- Brand-Led Interactive Glass & Parallax Editorial Hero -->
    <section
      @mousemove="onHeroMouseMove"
      @mouseleave="resetHeroParallax"
      class="relative overflow-hidden border-b border-[#E7DFD3] bg-gradient-to-br from-[#FBF7F0] via-[#F9F1E7] to-[#F3E9DF]"
    >
      <!-- Drifting Ambient Gradient Orbs for Glass Refraction -->
      <div
        class="pointer-events-none absolute -top-24 -right-16 w-[28rem] h-[28rem] rounded-full bg-rengoni-crimson/15 blur-3xl animate-orb-drift"
      />
      <div
        class="pointer-events-none absolute -bottom-28 -left-20 w-[26rem] h-[26rem] rounded-full bg-[#F5B82E]/24 blur-3xl animate-orb-drift"
        style="animation-delay: -4s;"
      />
      <div
        class="pointer-events-none absolute top-1/3 left-1/2 w-80 h-80 rounded-full bg-[#8B2CF5]/12 blur-3xl animate-orb-drift"
        style="animation-delay: -8s;"
      />

      <!-- Cursor-Reactive Ambient Spotlight -->
      <div
        class="pointer-events-none absolute inset-0 transition-opacity duration-500"
        :style="{
          background: `radial-gradient(640px circle at ${spotlightX}% ${spotlightY}%, rgba(229, 9, 73, 0.08), rgba(245, 184, 46, 0.07) 40%, transparent 72%)`,
        }"
      />

      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-10 lg:space-y-12">
        <!-- Full-Width Animated Rengoni Brand Prism Glass Banner -->
        <div
          v-reveal="{ delay: 20, variant: 'bounce' }"
          class="relative rounded-3xl p-[2px] overflow-hidden shadow-xl"
        >
          <div
            class="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,#E50949,#8B2CF5,#F5B82E,#E50949)] animate-spin-slow opacity-75"
          />
          <div class="relative overflow-hidden rounded-[22px] glass-panel px-6 py-6 sm:px-8 lg:px-10 lg:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 lg:gap-6">
            <div
              class="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-light-sweep"
            />
            <div class="flex items-center gap-4 sm:gap-6 relative z-10 min-w-0">
              <div class="animate-soft-bounce shrink-0">
                <img
                  :src="brandLogoSrc"
                  alt="Rengoni TV Brand Emblem"
                  class="h-14 sm:h-16 lg:h-20 w-auto object-contain drop-shadow-sm"
                />
              </div>
              <div class="border-l border-slate-300/80 pl-4 sm:pl-6 min-w-0">
                <p class="text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-rengoni-crimson">
                  {{ isAssamese ? 'ৰেঙণি টিভি • অসম' : 'Rengoni TV • Assam' }}
                </p>
                <p class="font-serif text-lg sm:text-2xl lg:text-3xl text-[#181326] mt-1 leading-snug">
                  {{
                    isAssamese
                      ? '৩ জুন ২০১৩ ৰ পৰা অসমীয়া মনোৰঞ্জনৰ সম্প্ৰচাৰ'
                      : 'Assamese General Entertainment Since 3 June 2013'
                  }}
                </p>
              </div>
            </div>

            <div class="relative z-10 flex items-center text-xs sm:text-sm font-semibold text-[#575068] shrink-0">
              <span class="px-4 py-2 rounded-full bg-white/85 border border-[#E7DFD3] shadow-xs">
                {{ isAssamese ? 'এ এম টেলিভিছন প্ৰাইভেট লিমিটেড' : 'A M Television Pvt. Ltd. • Guwahati' }}
              </span>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Left Editorial Column (Sliding Entrance + Gamosa Accent + Quick-Jump Chips) -->
          <div class="lg:col-span-6 space-y-6">
            <div v-reveal="{ delay: 0, variant: 'left' }" class="flex items-center gap-2.5">
              <span class="h-1 w-10 rounded-full bg-rengoni-crimson" />
              <span class="h-1 w-5 rounded-full bg-[#F5B82E]" />
              <span class="text-[11px] font-bold uppercase tracking-[0.22em] text-[#575068]">
                {{ isAssamese ? 'এ এম টেলিভিছন প্ৰাইভেট লিমিটেড' : 'A M Television Pvt. Ltd.' }}
              </span>
            </div>

            <h1
              v-reveal="{ delay: 60, variant: 'left' }"
              class="font-serif text-[#181326] tracking-tight"
              :class="
                isAssamese
                  ? 'text-3xl sm:text-4xl lg:text-5xl leading-[1.2]'
                  : 'text-4xl sm:text-5xl lg:text-6xl leading-[1.06]'
              "
            >
              <template v-if="isAssamese">
                অসমীয়া কাহিনী, সংস্কৃতি আৰু পৰিয়ালৰ মনোৰঞ্জনৰ কণ্ঠস্বৰ।
              </template>
              <template v-else>
                Stories That Bring
                <span class="italic font-semibold bg-gradient-to-r from-rengoni-crimson via-[#8B2CF5] to-[#D48806] bg-clip-text text-transparent animate-gradient-shimmer">
                  Assamese Households
                </span>
                Together.
              </template>
            </h1>

            <p
              v-reveal="{ delay: 140, variant: 'left' }"
              class="text-base sm:text-lg text-[#575068] leading-relaxed max-w-xl"
            >
              {{
                isAssamese
                  ? 'এ এম টেলিভিছন প্ৰাইভেট লিমিটেডৰ অধীনত ৰেঙণি টিভিয়ে প্ৰতিদিনে অসমৰ ঘৰে ঘৰে মৌলিক ধাৰাবাহিক, হাস্যৰস, ৰিয়েলিটি শ্ব’ আৰু সাংস্কৃতিক অনুষ্ঠান আগবঢ়াই আহিছে।'
                  : settings.hero_subtitle
              }}
            </p>

            <div v-reveal="{ delay: 200, variant: 'bounce' }" class="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#all-programmes"
                class="spring-hover inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark shadow-md hover:shadow-xl"
              >
                <span>{{ isAssamese ? `সকলো অনুষ্ঠান (${programmes.length})` : `Explore All ${programmes.length} Programmes` }}</span>
                <ArrowRight class="w-4 h-4" />
              </a>

              <RouterLink
                to="/about"
                class="spring-hover glass-panel inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[#181326] text-sm font-semibold"
              >
                <span>{{ isAssamese ? 'নেটৱৰ্কৰ বিষয়ে' : 'About the Network' }}</span>
              </RouterLink>
            </div>

            <!-- Interactive Genre Quick-Jump Chips -->
            <div v-reveal="{ delay: 260, variant: 'up' }" class="pt-2 flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-semibold uppercase tracking-wider text-[#575068] mr-1">
                {{ isAssamese ? 'দ্ৰুত দৰ্শন:' : 'Browse:' }}
              </span>
              <button
                v-for="cat in categories.slice(0, 4)"
                :key="cat.id"
                type="button"
                @click="jumpToGenre(cat.slug)"
                class="spring-hover px-3 py-1 rounded-full text-xs font-medium bg-white/75 hover:bg-white border border-[#E7DFD3] text-[#181326] hover:text-rengoni-crimson hover:border-rengoni-crimson/40 cursor-pointer"
              >
                {{ isAssamese ? cat.nameAs : cat.name }}
              </button>
            </div>
          </div>

          <!-- Right Interactive 3D Glass Broadcast Stage -->
          <div class="lg:col-span-6">
            <HeroBroadcastStage :parallax-x="heroX" :parallax-y="heroY" />
          </div>
        </div>
      </div>
    </section>

    <!-- Kinetic Broadcast Cultural Marquee -->
    <div class="bg-[#131024] text-[#EFEAF8] py-3.5 overflow-hidden border-b border-[#2A2246]">
      <div class="animate-marquee font-broadcast flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.22em]">
        <template v-for="loop in 2" :key="loop">
          <span
            v-for="item in marqueeItems"
            :key="`${loop}-${item}`"
            class="inline-flex items-center gap-8 whitespace-nowrap"
          >
            <span>{{ item }}</span>
            <Radio class="w-3.5 h-3.5 text-[#F5B82E]" />
          </span>
        </template>
      </div>
    </div>

    <!-- Animated Broadcast Milestones & Glass Pillars -->
    <section class="relative overflow-hidden bg-[#F5EFE6]/80 border-b border-[#E7DFD3]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <!-- Glassmorphic Milestone Counters -->
        <div
          v-reveal="{ variant: 'bounce' }"
          class="glass-panel rounded-2xl p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          <div class="spring-hover p-2 rounded-xl">
            <p class="font-serif text-3xl sm:text-4xl text-slate-950">
              <AnimatedCounter :target="2013" />
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? '৩ জুনত সম্প্ৰচাৰ আৰম্ভ' : 'Launched 3 June' }}
            </p>
          </div>
          <div class="spring-hover p-2 rounded-xl">
            <p class="font-serif text-3xl sm:text-4xl text-rengoni-crimson">
              <AnimatedCounter :target="programmes.length" suffix="+" />
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? 'মৌলিক অনুষ্ঠান' : 'Original Programmes' }}
            </p>
          </div>
          <div class="spring-hover p-2 rounded-xl">
            <p class="font-serif text-3xl sm:text-4xl text-slate-950">
              <AnimatedCounter :target="categories.length" />
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? 'মনোৰঞ্জন শিতান' : 'Programming Genres' }}
            </p>
          </div>
          <div class="spring-hover p-2 rounded-xl">
            <p class="font-serif text-3xl sm:text-4xl text-amber-600">
              24/7
            </p>
            <p class="text-xs uppercase tracking-wider text-slate-500 mt-1 font-semibold">
              {{ isAssamese ? 'অসমীয়া টেলিভিছন সম্প্ৰচাৰ' : 'Assamese Broadcast' }}
            </p>
          </div>
        </div>

        <!-- 4 Sliding Glass Broadcaster Pillars -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div
            v-reveal="{ delay: 0, variant: 'left' }"
            class="spring-hover glass-panel rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div class="p-2.5 rounded-xl bg-rose-50 text-rengoni-crimson shrink-0">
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

          <div
            v-reveal="{ delay: 80, variant: 'up' }"
            class="spring-hover glass-panel rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div class="p-2.5 rounded-xl bg-amber-50 text-amber-700 shrink-0">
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

          <div
            v-reveal="{ delay: 160, variant: 'up' }"
            class="spring-hover glass-panel rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div class="p-2.5 rounded-xl bg-slate-100 text-slate-800 shrink-0">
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

          <div
            v-reveal="{ delay: 240, variant: 'right' }"
            class="spring-hover glass-panel rounded-2xl p-5 flex items-start gap-3.5"
          >
            <div class="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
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
    <section id="all-programmes" class="relative overflow-x-clip py-16 bg-[#FBF7F0] scroll-mt-24">
      <div
        class="pointer-events-none absolute top-24 right-0 w-96 h-96 rounded-full bg-rengoni-crimson/6 blur-3xl animate-orb-drift"
      />
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-reveal="{ variant: 'left' }"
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
            class="spring-hover inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-rengoni-crimson"
          >
            <span>{{ isAssamese ? 'সুকীয়া অনুষ্ঠান পৃষ্ঠা চাওক' : 'Open Dedicated Programmes Page' }}</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <!-- Frosted Glass Category Tabs & Search -->
        <div
          v-reveal="{ delay: 80, variant: 'bounce' }"
          class="mb-8 p-4 rounded-2xl glass-panel flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div class="flex flex-wrap gap-2">
            <button
              type="button"
              @click="selectedCategory = 'all'"
              class="spring-hover px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              :class="
                selectedCategory === 'all'
                  ? 'bg-[#181326] text-white shadow-md scale-[1.03]'
                  : 'bg-white/75 text-slate-700 hover:bg-white'
              "
            >
              {{ isAssamese ? 'সকলো' : 'All' }} ({{ categoryCounts.all }})
            </button>

            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              @click="selectedCategory = cat.slug"
              class="spring-hover px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              :class="
                selectedCategory === cat.slug
                  ? 'bg-rengoni-crimson text-white shadow-md scale-[1.03]'
                  : 'bg-white/75 text-slate-700 hover:bg-white'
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
              class="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300/80 bg-white/85 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson transition-all"
            />
          </div>
        </div>

        <!-- Sectioned Programmes with Bidirectional Gather/Disperse Scroll Choreography -->
        <div v-if="tvSerials.length || realityShows.length" class="space-y-16">
          <!-- Section 1: TV Serials (Exact rengonitv.com Order) -->
          <div v-if="tvSerials.length" class="space-y-6">
            <div class="flex items-center justify-between border-b border-[#E7DFD3] pb-4">
              <div class="flex items-center gap-3">
                <div class="p-2.5 rounded-xl bg-rose-50 text-rengoni-crimson">
                  <Tv class="w-5 h-5" />
                </div>
                <div>
                  <h3 class="font-serif text-3xl text-[#181326]">
                    {{ isAssamese ? 'টিভি ধাৰাবাহিক' : 'TV Serials' }}
                  </h3>
                  <p class="text-xs text-[#575068]">
                    {{ tvSerials.length }} {{ isAssamese ? 'খন ধাৰাবাহিক' : 'Serials • Official Broadcast Order' }}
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

          <!-- Section 2: Reality Shows (Exact rengonitv.com Order) -->
          <div v-if="realityShows.length" class="space-y-6">
            <div class="flex items-center justify-between border-b border-[#E7DFD3] pb-4">
              <div class="flex items-center gap-3">
                <div class="p-2.5 rounded-xl bg-amber-50 text-amber-700">
                  <Sparkles class="w-5 h-5" />
                </div>
                <div>
                  <h3 class="font-serif text-3xl text-[#181326]">
                    {{ isAssamese ? 'ৰিয়েলিটি শ্ব’' : 'Reality Shows' }}
                  </h3>
                  <p class="text-xs text-[#575068]">
                    {{ realityShows.length }} {{ isAssamese ? 'টা অনুষ্ঠান' : 'Shows & Specials • Official Broadcast Order' }}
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
        </div>

        <div
          v-else
          class="text-center py-14 glass-panel rounded-2xl"
        >
          <p class="font-serif text-2xl text-slate-900">No programmes matched your filter.</p>
          <button
            type="button"
            @click="selectedCategory = 'all'; searchQuery = ''"
            class="spring-hover mt-4 px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium cursor-pointer"
          >
            Show All {{ programmes.length }} Programmes
          </button>
        </div>
      </div>
    </section>

    <!-- Official RMA 2025/26 Frosted Dark Glass Spotlight -->
    <section v-if="rmaDoc" class="relative overflow-hidden py-16 bg-gradient-to-br from-[#131024] via-[#1C1435] to-[#261230] text-white">
      <div
        class="pointer-events-none absolute -top-16 left-1/4 w-80 h-80 rounded-full bg-rengoni-crimson/25 blur-3xl animate-orb-drift"
      />
      <div
        class="pointer-events-none absolute -bottom-16 right-1/4 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl animate-orb-drift"
        style="animation-delay: -5s;"
      />
      <div
        class="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rengoni-crimson via-rengoni-purple to-rengoni-amber animate-gradient-shimmer"
      />
      <div v-reveal="{ variant: 'bounce' }" class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="glass-panel-dark rounded-3xl p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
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
              class="spring-hover inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark shadow-lg"
            >
              <FileDown class="w-4 h-4" />
              <span>Download PDF Form</span>
            </a>
            <RouterLink
              to="/documents"
              class="spring-hover inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/10 text-slate-100 text-sm font-semibold hover:bg-white/20"
            >
              <span>All Documents</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest Announcements & Updates -->
    <section class="py-16 bg-[#FBF7F0] border-b border-[#E7DFD3]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          v-reveal="{ variant: 'left' }"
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
            class="spring-hover inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-rengoni-crimson"
          >
            <span>{{ isAssamese ? 'সকলো ঘোষণা' : 'All Announcements' }}</span>
            <ArrowRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article
            v-for="(item, idx) in latestAnnouncements"
            :key="item.id"
            v-reveal="{ delay: idx * 100, variant: 'bounce' }"
            class="spring-hover glass-panel p-6 rounded-2xl flex flex-col justify-between"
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

    <!-- Corporate & Advertiser Inquiry Glass Callout -->
    <section class="relative overflow-hidden py-16 bg-gradient-to-br from-[#F4ECE0] via-[#F8F1E7] to-[#EFE4D6]">
      <div
        class="pointer-events-none absolute -bottom-16 left-1/3 w-72 h-72 rounded-full bg-amber-400/20 blur-3xl animate-orb-drift"
      />
      <div v-reveal="{ variant: 'bounce' }" class="relative max-w-4xl mx-auto px-4 sm:px-6">
        <div class="glass-panel rounded-3xl p-8 sm:p-12 text-center space-y-4">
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
              class="spring-hover inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#181326] text-white text-sm font-semibold hover:bg-rengoni-crimson shadow-md"
            >
              <span>Contact Corporate Desk</span>
              <ArrowRight class="w-4 h-4" />
            </RouterLink>
          </div>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
