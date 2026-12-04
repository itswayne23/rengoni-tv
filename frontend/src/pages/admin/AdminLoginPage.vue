<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { Lock, Mail, ArrowRight, ArrowLeft, ShieldCheck } from '@lucide/vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'

const router = useRouter()
const { login, apiOnline, initStore } = useBroadcasterStore()
const brandLogoSrc = `${import.meta.env.BASE_URL}images/rengoni-logo.png`

onMounted(() => {
  initStore(true)
})

const email = ref('admin@rengonitv.com')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    await login(email.value, password.value)
    router.push('/admin')
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Sign-in failed.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#FBF7F0] via-[#F6EDE3] to-[#EFE3D5] flex items-center justify-center p-4">
    <!-- Drifting Ambient Orbs -->
    <div class="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-rengoni-crimson/15 blur-3xl animate-orb-drift" />
    <div class="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#F5B82E]/22 blur-3xl animate-orb-drift" style="animation-delay: -5s;" />

    <div class="relative w-full max-w-md space-y-5">
      <RouterLink
        to="/"
        class="inline-flex items-center gap-1.5 text-xs font-semibold text-[#575068] hover:text-rengoni-crimson transition-colors"
      >
        <ArrowLeft class="w-4 h-4" />
        <span>Back to Rengoni TV</span>
      </RouterLink>

      <div class="relative rounded-3xl p-[1.5px] overflow-hidden shadow-2xl">
        <div class="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,#E50949,#8B2CF5,#F5B82E,#E50949)] animate-spin-slow opacity-70" />
        <div class="relative glass-panel rounded-[22px] p-7 sm:p-9 space-y-6">
          <div class="text-center space-y-2">
            <img :src="brandLogoSrc" alt="Rengoni TV" class="h-12 mx-auto object-contain" />
            <p class="font-broadcast text-[11px] font-bold uppercase tracking-[0.2em] text-rengoni-crimson pt-1">
              Rengoni Broadcast CMS
            </p>
            <h1 class="font-serif text-3xl text-[#181326]">Administrator Sign In</h1>
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border"
              :class="apiOnline ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'"
            >
              <ShieldCheck class="w-3.5 h-3.5" />
              <span>{{ apiOnline ? 'Connected to Laravel + MySQL API' : 'Static Demo Mode (use admin@rengonitv.com)' }}</span>
            </div>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-4">
            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#575068] mb-1.5">
                Admin Email
              </label>
              <div class="relative">
                <Mail class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  v-model="email"
                  type="email"
                  required
                  class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300/90 bg-white/85 text-sm text-[#181326] focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                />
              </div>
            </div>

            <div>
              <label class="block text-xs font-semibold uppercase tracking-wider text-[#575068] mb-1.5">
                Password
              </label>
              <div class="relative">
                <Lock class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  v-model="password"
                  type="password"
                  required
                  placeholder="••••••••"
                  class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300/90 bg-white/85 text-sm text-[#181326] focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                />
              </div>
            </div>

            <p v-if="error" class="text-xs font-medium text-rengoni-crimson bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2">
              {{ error }}
            </p>

            <button
              type="submit"
              :disabled="loading"
              class="spring-hover w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#181326] hover:bg-rengoni-crimson text-white text-sm font-semibold shadow-md cursor-pointer disabled:opacity-60"
            >
              <span>{{ loading ? 'Signing in...' : 'Open Admin Dashboard' }}</span>
              <ArrowRight class="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>
