import { ref, computed } from 'vue'
import {
  announcements as defaultAnnouncements,
  categories as defaultCategories,
  documents as defaultDocuments,
  galleryItems as defaultGallery,
  programmes as defaultProgrammes,
} from '@/data/broadcasterData'
import type {
  Announcement,
  DocumentItem,
  GalleryItem,
  Programme,
} from '@/types/broadcaster'

export interface SiteSettings {
  company_name: string
  channel_name: string
  launch_date: string
  address: string
  phone: string
  email: string
  youtube_channel_url: string
  hero_subtitle: string
  [key: string]: string
}

export interface InquiryItem {
  id: number
  name: string
  organization?: string | null
  email: string
  department: string
  message: string
  is_read: boolean
  created_at?: string
}

export interface AdminUser {
  id: number
  name: string
  email: string
}

const STORAGE_KEY = 'rengoni_cms_state_v1'
const TOKEN_KEY = 'rengoni_admin_token'
const USER_KEY = 'rengoni_admin_user'

const defaultSettings: SiteSettings = {
  company_name: 'A M Television Pvt. Ltd.',
  channel_name: 'Rengoni TV',
  launch_date: '3 June 2013',
  address: '1st Floor, Prag Tower, Ulubari, Guwahati, Assam - 781007',
  phone: '+91 98649 99544',
  email: 'rengonitv@gmail.com',
  youtube_channel_url: 'https://www.youtube.com/@RengoniTV',
  hero_subtitle:
    'Rengoni TV brings beloved family dramas, satirical comedy, statewide talent stages, and Bihu celebrations to households across Assam and Northeast India.',
}

const programmes = ref<Programme[]>([...defaultProgrammes])
const announcements = ref<Announcement[]>([...defaultAnnouncements])
const gallery = ref<GalleryItem[]>([...defaultGallery])
const documents = ref<DocumentItem[]>([...defaultDocuments])
const settings = ref<SiteSettings>({ ...defaultSettings })
const inquiries = ref<InquiryItem[]>([])

const apiOnline = ref(false)
const initialized = ref(false)
const adminToken = ref<string | null>(localStorage.getItem(TOKEN_KEY))
const adminUser = ref<AdminUser | null>(
  (() => {
    try {
      const raw = localStorage.getItem(USER_KEY)
      return raw ? (JSON.parse(raw) as AdminUser) : null
    } catch {
      return null
    }
  })(),
)

function saveLocalState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        programmes: programmes.value,
        announcements: announcements.value,
        gallery: gallery.value,
        documents: documents.value,
        settings: settings.value,
        inquiries: inquiries.value,
      }),
    )
  } catch {
    // ignore storage quota errors
  }
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed.programmes) && parsed.programmes.length) {
      programmes.value = parsed.programmes
    }
    if (Array.isArray(parsed.announcements)) announcements.value = parsed.announcements
    if (Array.isArray(parsed.gallery)) gallery.value = parsed.gallery
    if (Array.isArray(parsed.documents)) documents.value = parsed.documents
    if (parsed.settings) settings.value = { ...defaultSettings, ...parsed.settings }
    if (Array.isArray(parsed.inquiries)) inquiries.value = parsed.inquiries
  } catch {
    // ignore parse errors
  }
}

async function apiFetch<T>(url: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers || {})
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json')
  }
  headers.set('Accept', 'application/json')
  if (adminToken.value && adminToken.value !== 'demo-token') {
    headers.set('Authorization', `Bearer ${adminToken.value}`)
  }

  const res = await fetch(url, { ...options, headers })
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.message || `Request failed (${res.status})`)
  }
  return res.json() as Promise<T>
}

export function useBroadcasterStore() {
  const isAuthenticated = computed(() => Boolean(adminToken.value && adminUser.value))
  const categories = computed(() => defaultCategories)

  async function initStore(force = false) {
    if (initialized.value && !force) return
    initialized.value = true

    try {
      const data = await apiFetch<{
        programmes: Programme[]
        announcements: Announcement[]
        gallery: GalleryItem[]
        documents: DocumentItem[]
        settings: Partial<SiteSettings>
      }>('/api/bootstrap')

      apiOnline.value = true
      if (Array.isArray(data.programmes) && data.programmes.length) {
        programmes.value = data.programmes
      }
      if (Array.isArray(data.announcements)) announcements.value = data.announcements
      if (Array.isArray(data.gallery)) gallery.value = data.gallery
      if (Array.isArray(data.documents)) documents.value = data.documents
      if (data.settings) settings.value = { ...defaultSettings, ...data.settings }
    } catch {
      apiOnline.value = false
      loadLocalState()
    }
  }

  async function login(email: string, password: string): Promise<void> {
    if (!apiOnline.value) {
      await initStore(true)
    }

    if (apiOnline.value) {
      const res = await apiFetch<{ token: string; user: AdminUser }>('/api/admin/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      adminToken.value = res.token
      adminUser.value = res.user
      localStorage.setItem(TOKEN_KEY, res.token)
      localStorage.setItem(USER_KEY, JSON.stringify(res.user))
      return
    }

    // Static / GitHub Pages fallback demo mode
    if (email.trim().toLowerCase() === 'admin@rengonitv.com' && password.length >= 6) {
      const demoUser = { id: 1, name: 'Rengoni Admin (Demo)', email: 'admin@rengonitv.com' }
      adminToken.value = 'demo-token'
      adminUser.value = demoUser
      localStorage.setItem(TOKEN_KEY, 'demo-token')
      localStorage.setItem(USER_KEY, JSON.stringify(demoUser))
      return
    }

    throw new Error('Invalid credentials. In static demo mode use admin@rengonitv.com.')
  }

  async function logout() {
    if (apiOnline.value && adminToken.value && adminToken.value !== 'demo-token') {
      try {
        await apiFetch('/api/admin/logout', { method: 'POST' })
      } catch {
        // ignore logout error
      }
    }
    adminToken.value = null
    adminUser.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  async function uploadFile(file: File): Promise<string> {
    if (apiOnline.value) {
      const form = new FormData()
      form.append('file', file)
      const res = await apiFetch<{ url: string }>('/api/admin/upload', {
        method: 'POST',
        body: form,
      })
      return res.url
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(String(reader.result || ''))
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsDataURL(file)
    })
  }

  async function saveProgramme(payload: Partial<Programme>, id?: number) {
    if (apiOnline.value) {
      if (id) {
        await apiFetch(`/api/admin/programmes/${id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await apiFetch('/api/admin/programmes', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
      }
      await initStore(true)
      return
    }

    const slug =
      payload.slug?.trim() ||
      (payload.title || 'programme')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')

    if (id) {
      const idx = programmes.value.findIndex((p) => p.id === id)
      if (idx !== -1) {
        programmes.value[idx] = { ...programmes.value[idx], ...payload, slug } as Programme
      }
    } else {
      const nextId = Math.max(0, ...programmes.value.map((p) => p.id)) + 1
      const nextOrder = Math.max(0, ...programmes.value.map((p) => p.displayOrder)) + 1
      programmes.value.push({
        id: nextId,
        title: payload.title || 'Untitled Programme',
        slug,
        section: payload.section || 'tv-serials',
        sectionLabel: payload.section === 'reality-shows' ? 'Reality Shows' : 'TV Serials',
        categoryId: payload.section === 'reality-shows' ? 3 : 1,
        categoryName:
          payload.categoryName ||
          (payload.section === 'reality-shows' ? 'Reality Shows' : 'TV Serials'),
        categorySlug: payload.section || 'tv-serials',
        synopsis: payload.synopsis || '',
        language: payload.language || 'Assamese',
        releaseYear: payload.releaseYear || new Date().getFullYear(),
        airSchedule: payload.airSchedule || 'Mon–Sat • Rengoni TV',
        posterUrl: payload.posterUrl || '',
        youtubePlaylistUrl: payload.youtubePlaylistUrl || '',
        castList: payload.castList || ['Rengoni TV Ensemble'],
        director: payload.director || 'Rengoni Studios',
        isFeatured: Boolean(payload.isFeatured),
        displayOrder: payload.displayOrder ?? nextOrder,
      })
    }
    saveLocalState()
  }

  async function deleteProgramme(id: number) {
    if (apiOnline.value) {
      await apiFetch(`/api/admin/programmes/${id}`, { method: 'DELETE' })
      await initStore(true)
      return
    }
    programmes.value = programmes.value.filter((p) => p.id !== id)
    saveLocalState()
  }

  async function saveAnnouncement(payload: Partial<Announcement>, id?: number) {
    if (apiOnline.value) {
      if (id) {
        await apiFetch(`/api/admin/announcements/${id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await apiFetch('/api/admin/announcements', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
      }
      await initStore(true)
      return
    }

    if (id) {
      const idx = announcements.value.findIndex((a) => a.id === id)
      if (idx !== -1) {
        announcements.value[idx] = { ...announcements.value[idx], ...payload } as Announcement
      }
    } else {
      const nextId = Math.max(0, ...announcements.value.map((a) => a.id)) + 1
      announcements.value.unshift({
        id: nextId,
        badge: payload.badge || 'Update',
        title: payload.title || '',
        titleAs: payload.titleAs || payload.title || '',
        summary: payload.summary || '',
        publishedAt: payload.publishedAt || 'December 2026',
        category: payload.category || 'Corporate',
        actionLabel: payload.actionLabel,
        actionUrl: payload.actionUrl,
        isPinned: payload.isPinned,
      })
    }
    saveLocalState()
  }

  async function deleteAnnouncement(id: number) {
    if (apiOnline.value) {
      await apiFetch(`/api/admin/announcements/${id}`, { method: 'DELETE' })
      await initStore(true)
      return
    }
    announcements.value = announcements.value.filter((a) => a.id !== id)
    saveLocalState()
  }

  async function saveGalleryItem(payload: Partial<GalleryItem>, id?: number) {
    if (apiOnline.value) {
      if (id) {
        await apiFetch(`/api/admin/gallery/${id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await apiFetch('/api/admin/gallery', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
      }
      await initStore(true)
      return
    }

    if (id) {
      const idx = gallery.value.findIndex((g) => g.id === id)
      if (idx !== -1) gallery.value[idx] = { ...gallery.value[idx], ...payload } as GalleryItem
    } else {
      const nextId = Math.max(0, ...gallery.value.map((g) => g.id)) + 1
      gallery.value.unshift({
        id: nextId,
        title: payload.title || '',
        caption: payload.caption || '',
        category: payload.category || 'Studio & Broadcast',
        imageUrl: payload.imageUrl || '',
        year: payload.year || '2026',
      })
    }
    saveLocalState()
  }

  async function deleteGalleryItem(id: number) {
    if (apiOnline.value) {
      await apiFetch(`/api/admin/gallery/${id}`, { method: 'DELETE' })
      await initStore(true)
      return
    }
    gallery.value = gallery.value.filter((g) => g.id !== id)
    saveLocalState()
  }

  async function saveDocument(payload: Partial<DocumentItem>, id?: number) {
    if (apiOnline.value) {
      if (id) {
        await apiFetch(`/api/admin/documents/${id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await apiFetch('/api/admin/documents', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
      }
      await initStore(true)
      return
    }

    if (id) {
      const idx = documents.value.findIndex((d) => d.id === id)
      if (idx !== -1) documents.value[idx] = { ...documents.value[idx], ...payload } as DocumentItem
    } else {
      const nextId = Math.max(0, ...documents.value.map((d) => d.id)) + 1
      documents.value.unshift({
        id: nextId,
        badge: payload.badge || 'Document',
        title: payload.title || '',
        status: payload.status || 'Official Document',
        description: payload.description || '',
        fileUrl: payload.fileUrl || '',
        fileType: payload.fileType || 'PDF Document',
        updatedAt: payload.updatedAt || 'December 2026',
      })
    }
    saveLocalState()
  }

  async function deleteDocument(id: number) {
    if (apiOnline.value) {
      await apiFetch(`/api/admin/documents/${id}`, { method: 'DELETE' })
      await initStore(true)
      return
    }
    documents.value = documents.value.filter((d) => d.id !== id)
    saveLocalState()
  }

  async function saveSettings(nextSettings: Partial<SiteSettings>) {
    if (apiOnline.value) {
      const res = await apiFetch<{ settings: Partial<SiteSettings> }>('/api/admin/settings', {
        method: 'PUT',
        body: JSON.stringify({ settings: nextSettings }),
      })
      settings.value = { ...settings.value, ...res.settings }
      return
    }
    settings.value = { ...settings.value, ...nextSettings }
    saveLocalState()
  }

  async function submitInquiry(payload: Omit<InquiryItem, 'id' | 'is_read'>) {
    if (apiOnline.value) {
      await apiFetch('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      return
    }
    const nextId = Math.max(0, ...inquiries.value.map((i) => i.id)) + 1
    inquiries.value.unshift({
      id: nextId,
      ...payload,
      is_read: false,
      created_at: new Date().toISOString(),
    })
    saveLocalState()
  }

  async function fetchInquiries() {
    if (apiOnline.value) {
      const res = await apiFetch<{ inquiries: InquiryItem[] }>('/api/admin/inquiries')
      inquiries.value = res.inquiries
    }
  }

  async function markInquiryRead(id: number) {
    if (apiOnline.value) {
      await apiFetch(`/api/admin/inquiries/${id}/read`, { method: 'PATCH' })
      await fetchInquiries()
      return
    }
    const item = inquiries.value.find((i) => i.id === id)
    if (item) item.is_read = true
    saveLocalState()
  }

  async function deleteInquiry(id: number) {
    if (apiOnline.value) {
      await apiFetch(`/api/admin/inquiries/${id}`, { method: 'DELETE' })
      await fetchInquiries()
      return
    }
    inquiries.value = inquiries.value.filter((i) => i.id !== id)
    saveLocalState()
  }

  return {
    programmes,
    announcements,
    gallery,
    documents,
    settings,
    inquiries,
    categories,
    apiOnline,
    adminUser,
    isAuthenticated,
    initStore,
    login,
    logout,
    uploadFile,
    saveProgramme,
    deleteProgramme,
    saveAnnouncement,
    deleteAnnouncement,
    saveGalleryItem,
    deleteGalleryItem,
    saveDocument,
    deleteDocument,
    saveSettings,
    submitInquiry,
    fetchInquiries,
    markInquiryRead,
    deleteInquiry,
  }
}
