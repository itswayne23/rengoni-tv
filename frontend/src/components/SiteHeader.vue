<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X, Globe, ArrowUpRight } from '@lucide/vue'
import { useLocale } from '@/composables/useLocale'

const route = useRoute()
const mobileOpen = ref(false)
const { isAssamese, toggleLocale } = useLocale()
const logoSrc = `${import.meta.env.BASE_URL}images/rengoni-logo.png`

const navLinks = [
  { to: '/', label: 'Home', labelAs: 'গৃহপৃষ্ঠা' },
  { to: '/about', label: 'About', labelAs: 'আমাৰ বিষয়ে' },
  { to: '/programmes', label: 'Programmes', labelAs: 'অনুষ্ঠানসমূহ' },
  { to: '/updates', label: 'Updates', labelAs: 'ঘোষণা আৰু বাতৰি' },
  { to: '/gallery', label: 'Gallery', labelAs: 'গেলেৰী' },
  { to: '/documents', label: 'Documents', labelAs: 'নথি-পত্ৰ' },
  { to: '/contact', label: 'Contact', labelAs: 'যোগাযোগ' },
]

function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-[#FBF7F0]/90 backdrop-blur-lg border-b border-[#E7DFD3]">
    <!-- Top Corporate Utility Bar -->
    <div class="bg-[#131024] text-slate-100 text-xs">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
        <div class="flex items-center gap-2.5 truncate">
          <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-rengoni-crimson text-white">
            RMA 2025/26
          </span>
          <span class="truncate text-slate-300">
            {{
              isAssamese
                ? 'ৰেঙণি সংগীত বঁটা ২০২৫/২৬ — আনুষ্ঠানিক পঞ্জীয়ন মুকলি'
                : 'Rengoni Music Awards (RGMA) 2025/26 — Official Registration Open'
            }}
          </span>
          <RouterLink
            to="/documents"
            class="hidden sm:inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-medium underline underline-offset-2 shrink-0"
          >
            {{ isAssamese ? 'প্ৰপত্ৰ ডাউনলোড' : 'Get Form' }}
            <ArrowUpRight class="w-3 h-3" />
          </RouterLink>
        </div>

        <button
          type="button"
          @click="toggleLocale"
          class="inline-flex items-center gap-1.5 text-slate-200 hover:text-white font-medium shrink-0 cursor-pointer"
          aria-label="Switch language"
        >
          <Globe class="w-3.5 h-3.5 text-amber-400" />
          <span>{{ isAssamese ? 'English' : 'অসমীয়া' }}</span>
        </button>
      </div>
    </div>

    <!-- Main Corporate Navigation -->
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="h-18 flex items-center justify-between gap-6">
        <RouterLink to="/" class="flex items-center gap-3 shrink-0 group">
          <img
            :src="logoSrc"
            alt="Rengoni TV"
            class="h-10 w-auto object-contain"
          />
          <div class="hidden xl:block border-l border-slate-300 pl-3">
            <p class="text-sm font-bold tracking-tight text-slate-900 leading-none">
              RENGONI TV
            </p>
            <p class="text-[11px] text-slate-500 tracking-wide uppercase mt-1 leading-none">
              {{ isAssamese ? 'অসমৰ অগ্ৰণী মনোৰঞ্জন চেনেল' : 'Assam’s Entertainment Network' }}
            </p>
          </div>
        </RouterLink>

        <nav class="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-2.5 xl:px-3.5 py-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors"
            :class="
              isActive(link.to)
                ? 'text-rengoni-crimson bg-rose-50/80 font-semibold'
                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/80'
            "
          >
            {{ isAssamese ? link.labelAs : link.label }}
          </RouterLink>
        </nav>

        <div class="flex items-center gap-3 shrink-0">
          <RouterLink
            to="/contact"
            class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#181326] text-white text-sm font-semibold whitespace-nowrap hover:bg-rengoni-crimson transition-colors shadow-xs"
          >
            {{ isAssamese ? 'বিজ্ঞাপন আৰু সহযোগিতা' : 'Partner With Us' }}
          </RouterLink>

          <button
            type="button"
            class="lg:hidden p-2 rounded-md text-slate-700 hover:bg-slate-100 cursor-pointer"
            @click="mobileOpen = !mobileOpen"
            :aria-expanded="mobileOpen"
            aria-label="Toggle navigation menu"
          >
            <X v-if="mobileOpen" class="w-5 h-5" />
            <Menu v-else class="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Navigation Drawer -->
    <Transition name="slide-down">
      <div
        v-if="mobileOpen"
        class="lg:hidden border-t border-slate-200 bg-[#FAF9F6] px-4 py-4 space-y-1"
      >
        <RouterLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          @click="mobileOpen = false"
          class="block px-3 py-2.5 rounded-md text-sm font-medium"
          :class="
            isActive(link.to)
              ? 'text-rengoni-crimson bg-rose-50 font-semibold'
              : 'text-slate-700 hover:bg-slate-100'
          "
        >
          {{ isAssamese ? link.labelAs : link.label }}
        </RouterLink>
      </div>
    </Transition>
  </header>
</template>
