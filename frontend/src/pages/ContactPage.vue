<script setup lang="ts">
import { ref } from 'vue'
import { Mail, MapPin, Phone, Tv, CheckCircle2 } from '@lucide/vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import { useLocale } from '@/composables/useLocale'

const { isAssamese } = useLocale()
const { settings, submitInquiry } = useBroadcasterStore()

const name = ref('')
const organization = ref('')
const email = ref('')
const inquiryType = ref('Advertising & Sponsorship')
const message = ref('')
const submitted = ref(false)
const submitting = ref(false)

async function handleSubmit() {
  if (!name.value.trim() || !email.value.trim() || !message.value.trim()) return
  submitting.value = true
  try {
    await submitInquiry({
      name: name.value.trim(),
      organization: organization.value.trim() || null,
      email: email.value.trim(),
      department: inquiryType.value,
      message: message.value.trim(),
    })
    submitted.value = true
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <MainLayout>
    <section class="bg-white border-b border-[#E7DFD3] py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-rengoni-crimson">
          Corporate & Commercial Desk
        </p>
        <h1 class="font-serif text-4xl sm:text-5xl text-slate-950 mt-2">
          {{ isAssamese ? 'যোগাযোগ আৰু বিজ্ঞাপন' : 'Contact & Partnerships' }}
        </h1>
        <p class="mt-3 text-slate-600 max-w-2xl text-base">
          Connect with Rengoni TV for television advertising, programme sponsorships, production proposals, or viewer feedback.
        </p>
      </div>
    </section>

    <section class="py-12 bg-[#FBF7F0]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <!-- Contact Information -->
          <div class="lg:col-span-5 space-y-6">
            <div class="p-7 rounded-xl bg-white border border-slate-200 space-y-5">
              <h2 class="font-serif text-2xl text-slate-900">A M Television Pvt. Ltd. — Rengoni TV</h2>

              <div class="flex items-start gap-3 text-sm text-slate-600">
                <MapPin class="w-5 h-5 text-rengoni-crimson shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-slate-900">Broadcast Centre</p>
                  <p>{{ settings.address }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3 text-sm text-slate-600">
                <Phone class="w-5 h-5 text-rengoni-crimson shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-slate-900">Phone</p>
                  <p>{{ settings.phone }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3 text-sm text-slate-600">
                <Mail class="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-slate-900">Corporate & Ad Sales Email</p>
                  <p>{{ settings.email }}</p>
                </div>
              </div>

              <div class="flex items-start gap-3 text-sm text-slate-600">
                <Tv class="w-5 h-5 text-slate-800 shrink-0 mt-0.5" />
                <div>
                  <p class="font-semibold text-slate-900">Broadcast Coverage</p>
                  <p>Assam & Northeast India • Assamese General Entertainment</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Inquiry Form -->
          <div class="lg:col-span-7">
            <div class="p-7 sm:p-8 rounded-xl bg-white border border-slate-200 shadow-xs">
              <div v-if="submitted" class="py-10 text-center space-y-3">
                <CheckCircle2 class="w-10 h-10 text-emerald-600 mx-auto" />
                <h2 class="font-serif text-2xl text-slate-900">Inquiry Received</h2>
                <p class="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, {{ name }}. Your {{ inquiryType.toLowerCase() }} message has been recorded for our corporate desk.
                </p>
                <button
                  type="button"
                  @click="submitted = false; message = ''"
                  class="mt-3 px-4 py-2 rounded-md bg-[#181326] text-white text-xs font-semibold cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>

              <form v-else @submit.prevent="handleSubmit" class="space-y-5">
                <h2 class="font-serif text-2xl text-slate-900">Send a Message</h2>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      v-model="name"
                      type="text"
                      required
                      class="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-[#FBF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                    />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Organization / Brand
                    </label>
                    <input
                      v-model="organization"
                      type="text"
                      class="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-[#FBF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                    />
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      v-model="email"
                      type="email"
                      required
                      class="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-[#FBF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                    />
                  </div>
                  <div>
                    <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Department
                    </label>
                    <select
                      v-model="inquiryType"
                      class="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-[#FBF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                    >
                      <option>Advertising & Sponsorship</option>
                      <option>Programme Commissioning</option>
                      <option>RMA / Event Participation</option>
                      <option>Viewer Feedback & General</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    v-model="message"
                    rows="4"
                    required
                    class="w-full px-3.5 py-2.5 rounded-md border border-slate-300 bg-[#FBF7F0] text-sm focus:outline-none focus:ring-2 focus:ring-rengoni-crimson/30 focus:border-rengoni-crimson"
                  />
                </div>

                <button
                  type="submit"
                  class="px-6 py-3 rounded-md bg-rengoni-crimson text-white text-sm font-semibold hover:bg-rengoni-crimson-dark transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  </MainLayout>
</template>
