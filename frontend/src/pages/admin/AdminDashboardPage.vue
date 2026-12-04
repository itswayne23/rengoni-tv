<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import {
  LayoutDashboard,
  Tv,
  Megaphone,
  Image as ImageIcon,
  FileText,
  Inbox,
  Settings,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Search,
  Upload,
  X,
  CheckCircle2,
  Menu,
  Sparkles,
} from '@lucide/vue'
import AnimatedCounter from '@/components/AnimatedCounter.vue'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'
import type { Announcement, DocumentItem, GalleryItem, Programme } from '@/types/broadcaster'

const router = useRouter()
const store = useBroadcasterStore()
const brandLogoSrc = `${import.meta.env.BASE_URL}images/rengoni-logo.png`

type TabKey =
  | 'overview'
  | 'programmes'
  | 'announcements'
  | 'gallery'
  | 'documents'
  | 'inquiries'
  | 'settings'

const activeTab = ref<TabKey>('overview')
const sidebarOpen = ref(false)
const toastMessage = ref('')
const searchProg = ref('')
const progSectionFilter = ref<'all' | 'tv-serials' | 'reality-shows'>('all')

function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    if (toastMessage.value === msg) toastMessage.value = ''
  }, 3200)
}

onMounted(async () => {
  await store.initStore()
  if (store.apiOnline.value && store.isAuthenticated.value) {
    store.fetchInquiries().catch(() => {})
  }
})

const navItems: { key: TabKey; label: string; icon: unknown }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'programmes', label: 'Programmes', icon: Tv },
  { key: 'announcements', label: 'Announcements', icon: Megaphone },
  { key: 'gallery', label: 'Gallery', icon: ImageIcon },
  { key: 'documents', label: 'Documents / RMA', icon: FileText },
  { key: 'inquiries', label: 'Inquiries Inbox', icon: Inbox },
  { key: 'settings', label: 'Site Settings', icon: Settings },
]

const filteredProgrammes = computed(() => {
  const q = searchProg.value.trim().toLowerCase()
  return [...store.programmes.value]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .filter((p) => {
      const okSec = progSectionFilter.value === 'all' || p.section === progSectionFilter.value
      const okSearch = !q || p.title.toLowerCase().includes(q) || p.categoryName.toLowerCase().includes(q)
      return okSec && okSearch
    })
})

const tvSerialCount = computed(() => store.programmes.value.filter((p) => p.section === 'tv-serials').length)
const realityCount = computed(() => store.programmes.value.filter((p) => p.section === 'reality-shows').length)
const unreadInquiries = computed(() => store.inquiries.value.filter((i) => !i.is_read).length)

// Programme Modal
const progModalOpen = ref(false)
const editingProgId = ref<number | undefined>(undefined)
const progForm = ref<Partial<Programme>>({
  title: '',
  slug: '',
  section: 'tv-serials',
  categoryName: 'TV Serials',
  synopsis: '',
  language: 'Assamese',
  releaseYear: 2026,
  airSchedule: 'Mon–Sat • Rengoni TV',
  posterUrl: '',
  youtubePlaylistUrl: '',
  director: 'Rengoni Studios',
  isFeatured: false,
  displayOrder: 1,
})

function openProgrammeModal(item?: Programme) {
  if (item) {
    editingProgId.value = item.id
    progForm.value = { ...item }
  } else {
    editingProgId.value = undefined
    progForm.value = {
      title: '',
      slug: '',
      section: 'tv-serials',
      categoryName: 'TV Serials',
      synopsis: '',
      language: 'Assamese',
      releaseYear: 2026,
      airSchedule: 'Mon–Sat • Rengoni TV',
      posterUrl: '',
      youtubePlaylistUrl: '',
      director: 'Rengoni Studios',
      isFeatured: false,
      displayOrder: store.programmes.value.length + 1,
    }
  }
  progModalOpen.value = true
}

async function handleSaveProgramme() {
  await store.saveProgramme(progForm.value, editingProgId.value)
  progModalOpen.value = false
  showToast(editingProgId.value ? 'Programme updated.' : 'Programme created.')
}

async function handleDeleteProgramme(id: number, title: string) {
  if (!confirm(`Delete "${title}"?`)) return
  await store.deleteProgramme(id)
  showToast(`Deleted "${title}".`)
}

// Announcement Modal
const annModalOpen = ref(false)
const editingAnnId = ref<number | undefined>(undefined)
const annForm = ref<Partial<Announcement>>({
  badge: 'Update',
  title: '',
  titleAs: '',
  summary: '',
  publishedAt: 'December 2026',
  category: 'Corporate',
  actionLabel: '',
  actionUrl: '',
  isPinned: false,
})

function openAnnModal(item?: Announcement) {
  if (item) {
    editingAnnId.value = item.id
    annForm.value = { ...item }
  } else {
    editingAnnId.value = undefined
    annForm.value = {
      badge: 'Update',
      title: '',
      titleAs: '',
      summary: '',
      publishedAt: 'December 2026',
      category: 'Corporate',
      actionLabel: '',
      actionUrl: '',
      isPinned: false,
    }
  }
  annModalOpen.value = true
}

async function handleSaveAnnouncement() {
  await store.saveAnnouncement(annForm.value, editingAnnId.value)
  annModalOpen.value = false
  showToast(editingAnnId.value ? 'Announcement updated.' : 'Announcement published.')
}

// Gallery Modal
const galModalOpen = ref(false)
const editingGalId = ref<number | undefined>(undefined)
const galForm = ref<Partial<GalleryItem>>({
  title: '',
  caption: '',
  category: 'Studio & Broadcast',
  imageUrl: '',
  year: '2026',
})

function openGalModal(item?: GalleryItem) {
  if (item) {
    editingGalId.value = item.id
    galForm.value = { ...item }
  } else {
    editingGalId.value = undefined
    galForm.value = {
      title: '',
      caption: '',
      category: 'Studio & Broadcast',
      imageUrl: '',
      year: '2026',
    }
  }
  galModalOpen.value = true
}

async function handleSaveGallery() {
  await store.saveGalleryItem(galForm.value, editingGalId.value)
  galModalOpen.value = false
  showToast(editingGalId.value ? 'Gallery item updated.' : 'Gallery item added.')
}

// Document Modal
const docModalOpen = ref(false)
const editingDocId = ref<number | undefined>(undefined)
const docForm = ref<Partial<DocumentItem>>({
  badge: 'RMA 2025/26',
  title: '',
  status: 'Official Document',
  description: '',
  fileUrl: '',
  fileType: 'PDF Document',
  updatedAt: 'December 2026',
})

function openDocModal(item?: DocumentItem) {
  if (item) {
    editingDocId.value = item.id
    docForm.value = { ...item }
  } else {
    editingDocId.value = undefined
    docForm.value = {
      badge: 'RMA 2025/26',
      title: '',
      status: 'Official Document',
      description: '',
      fileUrl: '',
      fileType: 'PDF Document',
      updatedAt: 'December 2026',
    }
  }
  docModalOpen.value = true
}

async function handleSaveDocument() {
  await store.saveDocument(docForm.value, editingDocId.value)
  docModalOpen.value = false
  showToast(editingDocId.value ? 'Document updated.' : 'Document added.')
}

// File Upload Handler
const uploading = ref(false)
async function handleFileUpload(e: Event, target: 'programme' | 'gallery' | 'document') {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  uploading.value = true
  try {
    const url = await store.uploadFile(file)
    if (target === 'programme') progForm.value.posterUrl = url
    if (target === 'gallery') galForm.value.imageUrl = url
    if (target === 'document') docForm.value.fileUrl = url
    showToast('File uploaded successfully.')
  } finally {
    uploading.value = false
    input.value = ''
  }
}

// Settings Form
const settingsForm = ref({ ...store.settings.value })
async function handleSaveSettings() {
  await store.saveSettings(settingsForm.value)
  showToast('Corporate settings saved.')
}

async function handleLogout() {
  await store.logout()
  router.push('/admin/login')
}
</script>

<template>
  <div class="min-h-screen relative bg-gradient-to-br from-[#FBF7F0] via-[#F7EFE5] to-[#F0E5D8] text-[#181326] flex">
    <!-- Ambient Drifting Orbs -->
    <div class="pointer-events-none fixed -top-20 right-1/4 w-96 h-96 rounded-full bg-rengoni-crimson/10 blur-3xl animate-orb-drift" />
    <div class="pointer-events-none fixed bottom-0 left-1/3 w-96 h-96 rounded-full bg-[#F5B82E]/15 blur-3xl animate-orb-drift" style="animation-delay: -6s;" />

    <!-- Toast Notification -->
    <Transition name="slide-down">
      <div
        v-if="toastMessage"
        class="fixed top-5 right-5 z-50 glass-panel-dark text-white px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-semibold"
      >
        <CheckCircle2 class="w-4 h-4 text-[#F5B82E]" />
        <span>{{ toastMessage }}</span>
      </div>
    </Transition>

    <!-- Royal Indigo Glass Sidebar -->
    <aside
      class="fixed lg:sticky top-0 left-0 z-40 h-screen w-68 shrink-0 bg-[#131024] text-slate-200 flex flex-col border-r border-[#282142] transition-transform duration-300"
      :class="sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'"
    >
      <div class="p-5 border-b border-[#282142] flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img :src="brandLogoSrc" alt="Rengoni TV" class="h-8 bg-white/95 rounded px-1.5 py-0.5 object-contain" />
          <div>
            <p class="text-xs font-bold tracking-wider text-white">RENGONI CMS</p>
            <p class="text-[10px] text-[#F5B82E] uppercase tracking-widest">Broadcaster Admin</p>
          </div>
        </div>
        <button type="button" class="lg:hidden text-slate-400 hover:text-white cursor-pointer" @click="sidebarOpen = false">
          <X class="w-5 h-5" />
        </button>
      </div>

      <nav class="flex-1 p-3.5 space-y-1 overflow-y-auto">
        <button
          v-for="item in navItems"
          :key="item.key"
          type="button"
          @click="activeTab = item.key; sidebarOpen = false"
          class="spring-hover w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium cursor-pointer"
          :class="
            activeTab === item.key
              ? 'bg-gradient-to-r from-rengoni-crimson to-[#B8063A] text-white shadow-md'
              : 'text-slate-300 hover:bg-white/10 hover:text-white'
          "
        >
          <span class="flex items-center gap-3">
            <component :is="item.icon" class="w-4 h-4" />
            <span>{{ item.label }}</span>
          </span>
          <span
            v-if="item.key === 'inquiries' && unreadInquiries > 0"
            class="px-2 py-0.5 rounded-full bg-[#F5B82E] text-[#131024] text-[10px] font-bold"
          >
            {{ unreadInquiries }}
          </span>
        </button>
      </nav>

      <div class="p-4 border-t border-[#282142] space-y-2">
        <RouterLink
          to="/"
          class="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
        >
          <span>View Live Site</span>
          <ExternalLink class="w-3.5 h-3.5" />
        </RouterLink>
        <button
          type="button"
          @click="handleLogout"
          class="w-full flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer"
        >
          <LogOut class="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>

    <!-- Main Admin Workspace -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Top Command Bar -->
      <header class="sticky top-0 z-30 glass-panel border-b border-[#E7DFD3] px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3">
          <button
            type="button"
            class="lg:hidden p-2 rounded-lg hover:bg-white/70 cursor-pointer"
            @click="sidebarOpen = true"
          >
            <Menu class="w-5 h-5" />
          </button>
          <div>
            <h1 class="font-serif text-2xl text-[#181326] capitalize leading-none">
              {{ navItems.find((n) => n.key === activeTab)?.label }}
            </h1>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <span
            class="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border"
            :class="store.apiOnline.value ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'"
          >
            <span class="w-2 h-2 rounded-full" :class="store.apiOnline.value ? 'bg-emerald-500' : 'bg-amber-500'" />
            {{ store.apiOnline.value ? 'MySQL Live' : 'Demo Mode' }}
          </span>
          <span class="text-xs font-medium text-[#575068] hidden md:inline">
            {{ store.adminUser.value?.email }}
          </span>
        </div>
      </header>

      <main class="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
        <Transition name="page-fade" mode="out-in">
          <!-- OVERVIEW TAB -->
          <div v-if="activeTab === 'overview'" key="overview" class="space-y-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div class="spring-hover glass-panel rounded-2xl p-6">
                <p class="text-xs font-bold uppercase tracking-wider text-rengoni-crimson">Total Programmes</p>
                <p class="font-serif text-4xl mt-2 text-[#181326]">
                  <AnimatedCounter :target="store.programmes.value.length" />
                </p>
                <p class="text-xs text-[#575068] mt-1">Synced with Homepage & /programmes</p>
              </div>
              <div class="spring-hover glass-panel rounded-2xl p-6">
                <p class="text-xs font-bold uppercase tracking-wider text-amber-700">TV Serials</p>
                <p class="font-serif text-4xl mt-2 text-[#181326]">
                  <AnimatedCounter :target="tvSerialCount" />
                </p>
                <p class="text-xs text-[#575068] mt-1">Official serials lineup</p>
              </div>
              <div class="spring-hover glass-panel rounded-2xl p-6">
                <p class="text-xs font-bold uppercase tracking-wider text-[#8B2CF5]">Reality Shows</p>
                <p class="font-serif text-4xl mt-2 text-[#181326]">
                  <AnimatedCounter :target="realityCount" />
                </p>
                <p class="text-xs text-[#575068] mt-1">Talent, Bihu & Award specials</p>
              </div>
              <div class="spring-hover glass-panel-dark rounded-2xl p-6 text-white">
                <p class="text-xs font-bold uppercase tracking-wider text-[#F5B82E]">Corporate Inquiries</p>
                <p class="font-serif text-4xl mt-2">
                  <AnimatedCounter :target="store.inquiries.value.length" />
                </p>
                <p class="text-xs text-slate-300 mt-1">{{ unreadInquiries }} unread messages</p>
              </div>
            </div>

            <div class="glass-panel rounded-2xl p-6 sm:p-8 space-y-4">
              <div class="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rengoni-crimson">
                <Sparkles class="w-4 h-4" />
                <span>Quick Content Actions</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <button
                  type="button"
                  @click="activeTab = 'programmes'; openProgrammeModal()"
                  class="spring-hover p-4 rounded-xl bg-white/80 border border-[#E7DFD3] text-left cursor-pointer"
                >
                  <Plus class="w-5 h-5 text-rengoni-crimson mb-2" />
                  <p class="font-semibold text-sm">Add Programme</p>
                  <p class="text-xs text-[#575068] mt-0.5">Add TV Serial or Reality Show</p>
                </button>
                <button
                  type="button"
                  @click="activeTab = 'announcements'; openAnnModal()"
                  class="spring-hover p-4 rounded-xl bg-white/80 border border-[#E7DFD3] text-left cursor-pointer"
                >
                  <Megaphone class="w-5 h-5 text-amber-600 mb-2" />
                  <p class="font-semibold text-sm">Post Announcement</p>
                  <p class="text-xs text-[#575068] mt-0.5">Publish network news or RMA update</p>
                </button>
                <button
                  type="button"
                  @click="activeTab = 'gallery'; openGalModal()"
                  class="spring-hover p-4 rounded-xl bg-white/80 border border-[#E7DFD3] text-left cursor-pointer"
                >
                  <ImageIcon class="w-5 h-5 text-[#8B2CF5] mb-2" />
                  <p class="font-semibold text-sm">Add Gallery Photo</p>
                  <p class="text-xs text-[#575068] mt-0.5">Upload studio or event photography</p>
                </button>
                <button
                  type="button"
                  @click="activeTab = 'settings'"
                  class="spring-hover p-4 rounded-xl bg-white/80 border border-[#E7DFD3] text-left cursor-pointer"
                >
                  <Settings class="w-5 h-5 text-[#181326] mb-2" />
                  <p class="font-semibold text-sm">Edit Corporate Info</p>
                  <p class="text-xs text-[#575068] mt-0.5">Update address, phone & hero text</p>
                </button>
              </div>
            </div>
          </div>

          <!-- PROGRAMMES TAB -->
          <div v-else-if="activeTab === 'programmes'" key="programmes" class="space-y-6">
            <div class="glass-panel rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="sec in (['all', 'tv-serials', 'reality-shows'] as const)"
                  :key="sec"
                  type="button"
                  @click="progSectionFilter = sec"
                  class="spring-hover px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                  :class="progSectionFilter === sec ? 'bg-[#181326] text-white' : 'bg-white/80 text-[#575068]'"
                >
                  {{ sec === 'all' ? 'All' : sec === 'tv-serials' ? 'TV Serials' : 'Reality Shows' }}
                </button>
              </div>

              <div class="flex flex-wrap items-center gap-3">
                <div class="relative w-64">
                  <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    v-model="searchProg"
                    type="search"
                    placeholder="Search programmes..."
                    class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 bg-white/85 text-xs"
                  />
                </div>
                <button
                  type="button"
                  @click="openProgrammeModal()"
                  class="spring-hover inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer"
                >
                  <Plus class="w-4 h-4" />
                  <span>Add Programme</span>
                </button>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div
                v-for="prog in filteredProgrammes"
                :key="prog.id"
                class="spring-hover glass-panel rounded-2xl overflow-hidden flex flex-col"
              >
                <img
                  :src="prog.posterUrl || brandLogoSrc"
                  :alt="prog.title"
                  class="w-full aspect-video bg-slate-100"
                  :class="prog.posterUrl ? 'object-cover' : 'object-contain p-6'"
                />
                <div class="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div class="flex items-center justify-between text-[11px] font-semibold">
                      <span class="text-rengoni-crimson uppercase">{{ prog.sectionLabel }}</span>
                      <span class="text-[#575068]">#{{ prog.displayOrder }}</span>
                    </div>
                    <h3 class="font-serif text-xl text-[#181326] mt-1">{{ prog.title }}</h3>
                    <p class="text-xs text-[#575068] line-clamp-2 mt-1">{{ prog.synopsis }}</p>
                  </div>

                  <div class="pt-3 border-t border-[#E7DFD3] flex items-center justify-end gap-2">
                    <button
                      type="button"
                      @click="openProgrammeModal(prog)"
                      class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold hover:border-rengoni-crimson cursor-pointer"
                    >
                      <Pencil class="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      @click="handleDeleteProgramme(prog.id, prog.title)"
                      class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-50 text-rengoni-crimson text-xs font-semibold hover:bg-rose-100 cursor-pointer"
                    >
                      <Trash2 class="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ANNOUNCEMENTS TAB -->
          <div v-else-if="activeTab === 'announcements'" key="announcements" class="space-y-5">
            <div class="flex justify-end">
              <button
                type="button"
                @click="openAnnModal()"
                class="spring-hover inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer"
              >
                <Plus class="w-4 h-4" />
                <span>New Announcement</span>
              </button>
            </div>
            <div class="space-y-4">
              <div
                v-for="ann in store.announcements.value"
                :key="ann.id"
                class="spring-hover glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span class="text-xs font-bold uppercase text-rengoni-crimson">{{ ann.badge }} • {{ ann.category }}</span>
                  <h3 class="font-serif text-2xl text-[#181326] mt-1">{{ ann.title }}</h3>
                  <p class="text-sm text-[#575068] mt-1">{{ ann.summary }}</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    @click="openAnnModal(ann)"
                    class="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-semibold cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    @click="store.deleteAnnouncement(ann.id); showToast('Announcement deleted.')"
                    class="px-3.5 py-2 rounded-xl bg-rose-50 text-rengoni-crimson text-xs font-semibold cursor-pointer"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- GALLERY TAB -->
          <div v-else-if="activeTab === 'gallery'" key="gallery" class="space-y-5">
            <div class="flex justify-end">
              <button
                type="button"
                @click="openGalModal()"
                class="spring-hover inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer"
              >
                <Plus class="w-4 h-4" />
                <span>Add Gallery Item</span>
              </button>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div v-for="item in store.gallery.value" :key="item.id" class="spring-hover glass-panel rounded-2xl overflow-hidden">
                <img :src="item.imageUrl" :alt="item.title" class="w-full aspect-video object-cover" />
                <div class="p-4 space-y-2">
                  <p class="text-[11px] font-bold uppercase text-rengoni-crimson">{{ item.category }} • {{ item.year }}</p>
                  <h3 class="font-serif text-xl">{{ item.title }}</h3>
                  <p class="text-xs text-[#575068]">{{ item.caption }}</p>
                  <div class="pt-2 flex justify-end gap-2">
                    <button type="button" @click="openGalModal(item)" class="px-3 py-1.5 rounded-lg bg-white border text-xs font-semibold cursor-pointer">Edit</button>
                    <button type="button" @click="store.deleteGalleryItem(item.id); showToast('Gallery item removed.')" class="px-3 py-1.5 rounded-lg bg-rose-50 text-rengoni-crimson text-xs font-semibold cursor-pointer">Delete</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- DOCUMENTS / RMA TAB -->
          <div v-else-if="activeTab === 'documents'" key="documents" class="space-y-5">
            <div class="flex justify-end">
              <button
                type="button"
                @click="openDocModal()"
                class="spring-hover inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer"
              >
                <Plus class="w-4 h-4" />
                <span>Add Document / PDF</span>
              </button>
            </div>
            <div class="space-y-4">
              <div
                v-for="doc in store.documents.value"
                :key="doc.id"
                class="spring-hover glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <span class="text-xs font-bold uppercase text-rengoni-crimson">{{ doc.badge }} • {{ doc.status }}</span>
                  <h3 class="font-serif text-2xl mt-1">{{ doc.title }}</h3>
                  <p class="text-sm text-[#575068] mt-1">{{ doc.description }}</p>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <button type="button" @click="openDocModal(doc)" class="px-3.5 py-2 rounded-xl bg-white border text-xs font-semibold cursor-pointer">Edit</button>
                  <button type="button" @click="store.deleteDocument(doc.id); showToast('Document deleted.')" class="px-3.5 py-2 rounded-xl bg-rose-50 text-rengoni-crimson text-xs font-semibold cursor-pointer">Delete</button>
                </div>
              </div>
            </div>
          </div>

          <!-- INQUIRIES TAB -->
          <div v-else-if="activeTab === 'inquiries'" key="inquiries" class="space-y-4">
            <div v-if="!store.inquiries.value.length" class="glass-panel rounded-2xl p-12 text-center">
              <Inbox class="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <p class="font-serif text-2xl">No inquiries yet</p>
              <p class="text-sm text-[#575068] mt-1">Messages submitted via /contact will appear here.</p>
            </div>
            <div
              v-for="inq in store.inquiries.value"
              :key="inq.id"
              class="spring-hover glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div class="space-y-1">
                <div class="flex items-center gap-2 text-xs">
                  <span class="font-bold text-rengoni-crimson uppercase">{{ inq.department }}</span>
                  <span v-if="!inq.is_read" class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-semibold">New</span>
                </div>
                <h3 class="font-serif text-xl">{{ inq.name }} <span v-if="inq.organization" class="text-sm font-sans text-[#575068]">({{ inq.organization }})</span></h3>
                <p class="text-xs text-[#575068]">{{ inq.email }}</p>
                <p class="text-sm text-[#181326] pt-2">{{ inq.message }}</p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <button v-if="!inq.is_read" type="button" @click="store.markInquiryRead(inq.id)" class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold cursor-pointer">Mark Read</button>
                <button type="button" @click="store.deleteInquiry(inq.id); showToast('Inquiry deleted.')" class="px-3 py-1.5 rounded-lg bg-rose-50 text-rengoni-crimson text-xs font-semibold cursor-pointer">Delete</button>
              </div>
            </div>
          </div>

          <!-- SETTINGS TAB -->
          <div v-else-if="activeTab === 'settings'" key="settings" class="glass-panel rounded-2xl p-6 sm:p-8 max-w-3xl">
            <form @submit.prevent="handleSaveSettings" class="space-y-5">
              <h2 class="font-serif text-2xl">Corporate Broadcaster Settings</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Company Name</label>
                  <input v-model="settingsForm.company_name" type="text" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Channel Name</label>
                  <input v-model="settingsForm.channel_name" type="text" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Phone</label>
                  <input v-model="settingsForm.phone" type="text" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
                </div>
                <div>
                  <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Corporate Email</label>
                  <input v-model="settingsForm.email" type="email" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
                </div>
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Broadcast Centre Address</label>
                <input v-model="settingsForm.address" type="text" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Official YouTube Channel URL</label>
                <input v-model="settingsForm.youtube_channel_url" type="url" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold uppercase text-[#575068] mb-1">Hero Subheadline</label>
                <textarea v-model="settingsForm.hero_subtitle" rows="3" class="w-full px-3.5 py-2.5 rounded-xl border bg-white/85 text-sm" />
              </div>
              <button type="submit" class="spring-hover px-6 py-3 rounded-xl bg-[#181326] hover:bg-rengoni-crimson text-white text-sm font-semibold cursor-pointer">
                Save Corporate Settings
              </button>
            </form>
          </div>
        </Transition>
      </main>
    </div>

    <!-- PROGRAMME MODAL -->
    <Transition name="modal-fade">
      <div v-if="progModalOpen" @click.self="progModalOpen = false" class="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div class="bg-[#FBF7F0] rounded-2xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl border border-white">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl">{{ editingProgId ? 'Edit Programme' : 'Add Programme' }}</h2>
            <button type="button" @click="progModalOpen = false" class="p-1.5 rounded-lg hover:bg-slate-200 cursor-pointer"><X class="w-4 h-4" /></button>
          </div>
          <form @submit.prevent="handleSaveProgramme" class="space-y-3.5">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold mb-1">Title *</label>
                <input v-model="progForm.title" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Section *</label>
                <select v-model="progForm.section" class="w-full px-3 py-2 rounded-xl border bg-white text-sm">
                  <option value="tv-serials">TV Serials</option>
                  <option value="reality-shows">Reality Shows</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Category Label</label>
                <input v-model="progForm.categoryName" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Display Order</label>
                <input v-model.number="progForm.displayOrder" type="number" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Synopsis *</label>
              <textarea v-model="progForm.synopsis" rows="2" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold mb-1">Air Schedule</label>
                <input v-model="progForm.airSchedule" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">YouTube Playlist URL</label>
                <input v-model="progForm.youtubePlaylistUrl" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Poster Image URL or Upload</label>
              <div class="flex gap-2">
                <input v-model="progForm.posterUrl" placeholder="https://..." class="flex-1 px-3 py-2 rounded-xl border bg-white text-sm" />
                <label class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#181326] text-white text-xs font-semibold cursor-pointer shrink-0">
                  <Upload class="w-3.5 h-3.5" />
                  <span>{{ uploading ? '...' : 'Upload' }}</span>
                  <input type="file" accept="image/*" class="hidden" @change="(e) => handleFileUpload(e, 'programme')" />
                </label>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="progModalOpen = false" class="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer">Cancel</button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer">Save Programme</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- ANNOUNCEMENT MODAL -->
    <Transition name="modal-fade">
      <div v-if="annModalOpen" @click.self="annModalOpen = false" class="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div class="bg-[#FBF7F0] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-white">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl">{{ editingAnnId ? 'Edit Announcement' : 'New Announcement' }}</h2>
            <button type="button" @click="annModalOpen = false" class="p-1.5 rounded-lg hover:bg-slate-200 cursor-pointer"><X class="w-4 h-4" /></button>
          </div>
          <form @submit.prevent="handleSaveAnnouncement" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold mb-1">Badge *</label>
                <input v-model="annForm.badge" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Category *</label>
                <select v-model="annForm.category" class="w-full px-3 py-2 rounded-xl border bg-white text-sm">
                  <option>Award</option>
                  <option>Programming</option>
                  <option>Corporate</option>
                  <option>Cultural</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Title (English) *</label>
              <input v-model="annForm.title" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Title (Assamese)</label>
              <input v-model="annForm.titleAs" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Summary *</label>
              <textarea v-model="annForm.summary" rows="3" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="annModalOpen = false" class="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer">Cancel</button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- GALLERY MODAL -->
    <Transition name="modal-fade">
      <div v-if="galModalOpen" @click.self="galModalOpen = false" class="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div class="bg-[#FBF7F0] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-white">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl">{{ editingGalId ? 'Edit Gallery Item' : 'Add Gallery Item' }}</h2>
            <button type="button" @click="galModalOpen = false" class="p-1.5 rounded-lg hover:bg-slate-200 cursor-pointer"><X class="w-4 h-4" /></button>
          </div>
          <form @submit.prevent="handleSaveGallery" class="space-y-3">
            <div>
              <label class="block text-xs font-semibold mb-1">Title *</label>
              <input v-model="galForm.title" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold mb-1">Category *</label>
                <select v-model="galForm.category" class="w-full px-3 py-2 rounded-xl border bg-white text-sm">
                  <option>Studio & Broadcast</option>
                  <option>Cultural Events</option>
                  <option>Awards</option>
                  <option>Behind the Scenes</option>
                </select>
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Year</label>
                <input v-model="galForm.year" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Caption</label>
              <input v-model="galForm.caption" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Image URL or Upload *</label>
              <div class="flex gap-2">
                <input v-model="galForm.imageUrl" required class="flex-1 px-3 py-2 rounded-xl border bg-white text-sm" />
                <label class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#181326] text-white text-xs font-semibold cursor-pointer shrink-0">
                  <Upload class="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input type="file" accept="image/*" class="hidden" @change="(e) => handleFileUpload(e, 'gallery')" />
                </label>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="galModalOpen = false" class="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer">Cancel</button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>

    <!-- DOCUMENT MODAL -->
    <Transition name="modal-fade">
      <div v-if="docModalOpen" @click.self="docModalOpen = false" class="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div class="bg-[#FBF7F0] rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-white">
          <div class="flex items-center justify-between">
            <h2 class="font-serif text-2xl">{{ editingDocId ? 'Edit Document' : 'Add Document' }}</h2>
            <button type="button" @click="docModalOpen = false" class="p-1.5 rounded-lg hover:bg-slate-200 cursor-pointer"><X class="w-4 h-4" /></button>
          </div>
          <form @submit.prevent="handleSaveDocument" class="space-y-3">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-semibold mb-1">Badge *</label>
                <input v-model="docForm.badge" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
              <div>
                <label class="block text-xs font-semibold mb-1">Status *</label>
                <input v-model="docForm.status" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Title *</label>
              <input v-model="docForm.title" required class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">Description</label>
              <textarea v-model="docForm.description" rows="2" class="w-full px-3 py-2 rounded-xl border bg-white text-sm" />
            </div>
            <div>
              <label class="block text-xs font-semibold mb-1">PDF / File URL or Upload *</label>
              <div class="flex gap-2">
                <input v-model="docForm.fileUrl" required class="flex-1 px-3 py-2 rounded-xl border bg-white text-sm" />
                <label class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#181326] text-white text-xs font-semibold cursor-pointer shrink-0">
                  <Upload class="w-3.5 h-3.5" />
                  <span>Upload</span>
                  <input type="file" accept=".pdf,image/*" class="hidden" @change="(e) => handleFileUpload(e, 'document')" />
                </label>
              </div>
            </div>
            <div class="flex justify-end gap-2 pt-2">
              <button type="button" @click="docModalOpen = false" class="px-4 py-2 rounded-xl border text-xs font-semibold cursor-pointer">Cancel</button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-rengoni-crimson text-white text-xs font-semibold cursor-pointer">Save</button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>
