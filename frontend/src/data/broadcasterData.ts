import programmesCatalog from './programmesCatalog.json'
import type {
  Announcement,
  Category,
  DocumentItem,
  GalleryItem,
  Programme,
} from '@/types/broadcaster'

export const categories: Category[] = [
  {
    id: 1,
    name: 'Drama & Serials',
    nameAs: 'ধাৰাবাহিক আৰু নাটক',
    slug: 'drama-serials',
    description: 'Signature Assamese family dramas and primetime storytelling.',
    displayOrder: 1,
  },
  {
    id: 2,
    name: 'Comedy & Satire',
    nameAs: 'হাস্যৰস আৰু ব্যংগ',
    slug: 'comedy-satire',
    description: 'Beloved comedy serials rooted in Assamese everyday humour.',
    displayOrder: 2,
  },
  {
    id: 3,
    name: 'Reality & Talent',
    nameAs: 'ৰিয়েলিটি আৰু প্ৰতিভা',
    slug: 'reality-talent',
    description: 'Statewide talent showcases, dance battles, and family game shows.',
    displayOrder: 3,
  },
  {
    id: 9,
    name: 'Bihu & Music',
    nameAs: 'বিহু আৰু সংগীত',
    slug: 'bihu-music',
    description: 'Cultural music programmes celebrating Assam’s folk and modern heritage.',
    displayOrder: 4,
  },
  {
    id: 5,
    name: 'Thriller & Crime',
    nameAs: 'থ্ৰিলাৰ আৰু অপৰাধ',
    slug: 'thriller-crime',
    description: 'Investigative storytelling and suspense dramas.',
    displayOrder: 5,
  },
  {
    id: 7,
    name: 'Devotional',
    nameAs: 'ভক্তিমূলক',
    slug: 'devotional',
    description: 'Mythological and spiritual programmes for family viewing.',
    displayOrder: 6,
  },
]

export const programmes: Programme[] = programmesCatalog.map((p) => ({
  ...p,
  castList: Array.isArray(p.castList) ? p.castList : [p.castList],
}))

export const announcements: Announcement[] = [
  {
    id: 1,
    badge: 'RMA 2025/26',
    title: 'Rengoni Music Awards (RGMA) 2025/26 — Official Registration Open',
    titleAs: 'ৰেঙণি সংগীত বঁটা (RGMA) ২০২৫/২৬ — আনুষ্ঠানিক পঞ্জীয়ন মুকলি',
    summary:
      'Download the official RMA / RGMA registration form from Rengoni TV to submit your entries for Assam’s premier music awards.',
    publishedAt: 'November 2026',
    category: 'Award',
    actionLabel: 'Download Registration Form (PDF)',
    actionUrl: 'https://rengonitv.com/wp-content/uploads/2026/11/registration_form.pdf',
    isPinned: true,
  },
  {
    id: 2,
    badge: 'New Season',
    title: 'Primetime Lineup Expansion: Bal Krishna & Naach Join Weekend & Daily Slots',
    titleAs: 'প্ৰাইমটাইম অনুষ্ঠান সম্প্ৰসাৰণ: নতুন ধাৰাবাহিক আৰু ৰিয়েলিটি শ্ব’',
    summary:
      'Rengoni TV introduces new devotional and celebrity reality programming alongside flagship Assamese family dramas.',
    publishedAt: 'November 2026',
    category: 'Programming',
  },
  {
    id: 3,
    badge: 'Partner With Us',
    title: 'Advertising & Brand Sponsorship Opportunities Across Assam’s Family Households',
    titleAs: 'বিজ্ঞাপন আৰু ব্ৰেণ্ড সহযোগিতাৰ সুযোগ',
    summary:
      'Connect your brand with millions of Assamese television viewers through primetime spots, programme sponsorships, and cultural events.',
    publishedAt: 'October 2026',
    category: 'Corporate',
  },
]

export const documents: DocumentItem[] = [
  {
    id: 1,
    badge: 'RMA 2025/26',
    title: 'Rengoni Music Awards (RGMA) 2025/26 Registration Form',
    status: 'Official Registration Open',
    description:
      'Official entry and submission form for artists, composers, lyricists, and production houses participating in RMA / RGMA 2025/26.',
    fileUrl: 'https://rengonitv.com/wp-content/uploads/2026/11/registration_form.pdf',
    fileType: 'PDF Document',
    updatedAt: 'November 2026',
  },
]

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Beharbari Outpost — Ensemble & Set',
    caption: 'Assam’s landmark comedy-drama production at Rengoni Studios.',
    category: 'Studio & Broadcast',
    imageUrl: 'https://rengonitv.com/wp-content/uploads/2024/08/BOP-Website-thumbnail.jpg',
    year: '2025',
  },
  {
    id: 2,
    title: 'Rengonit Rongalir Rong',
    caption: 'Celebrating Rongali Bihu traditions and folk performances on air.',
    category: 'Cultural Events',
    imageUrl: 'https://rengonitv.com/wp-content/uploads/2024/09/hqdefault-3.jpg',
    year: '2025',
  },
  {
    id: 3,
    title: 'Grihini Superstar Season 2',
    caption: 'Statewide finalists and jury on the Rengoni reality stage.',
    category: 'Awards',
    imageUrl: 'https://rengonitv.com/wp-content/uploads/2024/09/hqdefault-8.jpg',
    year: '2025',
  },
  {
    id: 4,
    title: 'Henguliya — Primetime Production',
    caption: 'On-location cinematography for Rengoni TV’s flagship drama.',
    category: 'Behind the Scenes',
    imageUrl: 'https://rengonitv.com/wp-content/uploads/2024/10/henguliya-website-1.jpg',
    year: '2026',
  },
  {
    id: 5,
    title: 'Naach — The Celebs Battle',
    caption: 'Weekend stage lighting and choreography showcase.',
    category: 'Studio & Broadcast',
    imageUrl: 'https://rengonitv.com/wp-content/uploads/2026/11/Naach.jpg-1.jpeg',
    year: '2026',
  },
  {
    id: 6,
    title: 'Mukuta Mukuta Gaan',
    caption: 'Live musical recording celebrating Assamese compositions.',
    category: 'Cultural Events',
    imageUrl: 'https://rengonitv.com/wp-content/uploads/2024/09/hqdefault-2.jpg',
    year: '2025',
  },
]
