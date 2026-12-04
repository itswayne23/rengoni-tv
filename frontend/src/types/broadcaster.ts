export type Locale = 'en' | 'as'

export interface Category {
  id: number
  name: string
  nameAs: string
  slug: string
  description: string
  displayOrder: number
}

export interface Programme {
  id: number
  title: string
  slug: string
  section: 'tv-serials' | 'reality-shows'
  sectionLabel: string
  categoryId: number
  categoryName: string
  categorySlug: string
  synopsis: string
  language: string
  releaseYear: number
  airSchedule: string
  posterUrl: string
  youtubePlaylistUrl: string
  castList: string[]
  director: string
  isFeatured: boolean
  displayOrder: number
}

export interface Announcement {
  id: number
  badge: string
  title: string
  titleAs: string
  summary: string
  publishedAt: string
  category: 'Award' | 'Programming' | 'Corporate' | 'Cultural'
  actionLabel?: string
  actionUrl?: string
  isPinned?: boolean
}

export interface DocumentItem {
  id: number
  title: string
  badge: string
  status: string
  description: string
  fileUrl: string
  fileType: string
  updatedAt: string
}

export interface GalleryItem {
  id: number
  title: string
  caption: string
  category: 'Studio & Broadcast' | 'Cultural Events' | 'Awards' | 'Behind the Scenes'
  imageUrl: string
  year: string
}
