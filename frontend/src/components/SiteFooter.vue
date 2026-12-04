<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Tv, Video, Mail, MapPin, ArrowUpRight } from '@lucide/vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const { settings } = useBroadcasterStore()
const year = new Date().getFullYear()
const logoSrc = `${import.meta.env.BASE_URL}images/rengoni-logo.png`
</script>

<template>
  <footer class="bg-[#110E1F] text-[#D8D2E5] border-t border-[#282142]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <!-- Brand Column -->
        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <img
              :src="logoSrc"
              alt="Rengoni TV"
              class="h-10 w-auto object-contain bg-white/95 rounded px-2 py-1"
            />
          </div>
          <p class="text-sm text-slate-400 leading-relaxed">
            {{
              isAssamese
                ? 'ৰেঙণি টিভি হৈছে অসমৰ অগ্ৰণী মনোৰঞ্জন টেলিভিছন নেটৱৰ্ক, যিয়ে পৰিয়ালমুখী ধাৰাবাহিক, সংস্কৃতি আৰু সংগীত আগবঢ়ায়।'
                : 'Rengoni TV is Assam’s premier General Entertainment Channel, bringing family storytelling, cultural heritage, and music to households across the Northeast.'
            }}
          </p>
          <div class="flex items-center gap-2 text-xs text-amber-400 font-medium">
            <Tv class="w-4 h-4" />
            <span>Guwahati, Assam • Broadcast & Digital</span>
          </div>
        </div>

        <!-- Network Links -->
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            {{ isAssamese ? 'নেটৱৰ্ক' : 'The Broadcaster' }}
          </h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <RouterLink to="/about" class="hover:text-white transition-colors">
                {{ isAssamese ? 'আমাৰ বিষয়ে' : 'About Rengoni TV' }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/programmes" class="hover:text-white transition-colors">
                {{ isAssamese ? 'অনুষ্ঠানসমূহ' : 'Programmes Showcase' }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/updates" class="hover:text-white transition-colors">
                {{ isAssamese ? 'ঘোষণা আৰু বাতৰি' : 'Announcements & News' }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/gallery" class="hover:text-white transition-colors">
                {{ isAssamese ? 'গেলেৰী' : 'Studio & Event Gallery' }}
              </RouterLink>
            </li>
          </ul>
        </div>

        <!-- Corporate & Documents -->
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            {{ isAssamese ? 'কৰ্প’ৰেট আৰু নথি' : 'Corporate & Resources' }}
          </h3>
          <ul class="space-y-2.5 text-sm">
            <li>
              <RouterLink to="/documents" class="hover:text-white transition-colors">
                RMA 2025/26 Registration Form
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/contact" class="hover:text-white transition-colors">
                {{ isAssamese ? 'বিজ্ঞাপন আৰু ব্ৰেণ্ড সহযোগিতা' : 'Advertising & Partnerships' }}
              </RouterLink>
            </li>
            <li>
              <RouterLink to="/admin" class="hover:text-white transition-colors">
                {{ isAssamese ? 'প্ৰশাসক পেনেল (CMS)' : 'Admin CMS' }}
              </RouterLink>
            </li>
            <li>
              <a
                :href="settings.youtube_channel_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <Video class="w-4 h-4 text-rengoni-crimson" />
                <span>Official YouTube Channel</span>
                <ArrowUpRight class="w-3.5 h-3.5" />
              </a>
            </li>
          </ul>
        </div>

        <!-- Contact Summary -->
        <div>
          <h3 class="text-xs font-semibold uppercase tracking-wider text-white mb-4">
            {{ isAssamese ? 'যোগাযোগ' : 'Connect With Us' }}
          </h3>
          <ul class="space-y-3 text-sm text-slate-400">
            <li class="flex items-start gap-2.5">
              <MapPin class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{{ settings.address }}</span>
            </li>
            <li class="flex items-start gap-2.5">
              <Mail class="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{{ settings.email }} • {{ settings.phone }}</span>
            </li>
          </ul>
          <RouterLink
            to="/contact"
            class="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400 hover:text-amber-300"
          >
            {{ isAssamese ? 'প্ৰশ্ন বা বাৰ্তা পঠিয়াওক' : 'Send Corporate Inquiry' }}
            <ArrowUpRight class="w-3.5 h-3.5" />
          </RouterLink>
        </div>
      </div>

      <div
        class="mt-12 pt-6 border-t border-[#282142] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9C93B0] pr-14"
      >
        <p>© {{ year }} Rengoni TV (A M Television Pvt. Ltd.). All rights reserved.</p>
        <p>Assamese General Entertainment Broadcaster</p>
      </div>
    </div>
  </footer>
</template>
