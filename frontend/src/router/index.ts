import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import ProgrammesPage from '@/pages/ProgrammesPage.vue'
import ProgrammeDetailPage from '@/pages/ProgrammeDetailPage.vue'
import UpdatesPage from '@/pages/UpdatesPage.vue'
import GalleryPage from '@/pages/GalleryPage.vue'
import DocumentsPage from '@/pages/DocumentsPage.vue'
import ContactPage from '@/pages/ContactPage.vue'
import AdminLoginPage from '@/pages/admin/AdminLoginPage.vue'
import AdminDashboardPage from '@/pages/admin/AdminDashboardPage.vue'
import { programmes } from '@/data/broadcasterData'
import { useBroadcasterStore } from '@/stores/useBroadcasterStore'

const SITE_ORIGIN = 'https://itswayne23.github.io/rengoni-tv'
const DEFAULT_TITLE = 'Rengoni TV — Official Assamese Entertainment Broadcaster'
const DEFAULT_DESC =
  'Official corporate website of Rengoni TV (A M Television Pvt. Ltd., Guwahati). Explore 48 Assamese TV serials, 12 reality shows, RMA 2025/26 registration, and broadcast updates.'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage,
      meta: {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESC,
      },
    },
    {
      path: '/about',
      name: 'about',
      component: AboutPage,
      meta: {
        title: 'About Rengoni TV — A M Television Pvt. Ltd. | Assamese Broadcaster',
        description:
          'Launched on 3 June 2013 by A M Television Pvt. Ltd. in Guwahati, Rengoni TV is Assam’s premier General Entertainment Channel.',
      },
    },
    {
      path: '/programmes',
      name: 'programmes',
      component: ProgrammesPage,
      meta: {
        title: 'Programmes — TV Serials & Reality Shows | Rengoni TV',
        description:
          'Browse all 48 Assamese TV serials and 12 reality shows broadcast on Rengoni TV with schedules and official YouTube playlists.',
      },
    },
    {
      path: '/programmes/:slug',
      name: 'programme-detail',
      component: ProgrammeDetailPage,
      meta: {
        title: 'Programme Details | Rengoni TV',
        description: DEFAULT_DESC,
      },
    },
    {
      path: '/updates',
      name: 'updates',
      component: UpdatesPage,
      meta: {
        title: 'Updates & Announcements | Rengoni TV',
        description:
          'Official announcements, new season launches, and Rengoni Music Awards (RGMA) bulletins from Rengoni TV.',
      },
    },
    {
      path: '/gallery',
      name: 'gallery',
      component: GalleryPage,
      meta: {
        title: 'Studio & Event Gallery | Rengoni TV',
        description:
          'Highlights from Rengoni TV sets, cultural broadcasts, reality stages, and production units across Assam.',
      },
    },
    {
      path: '/documents',
      name: 'documents',
      component: DocumentsPage,
      meta: {
        title: 'Documents & RMA 2025/26 Forms | Rengoni TV',
        description:
          'Download official Rengoni Music Awards (RGMA) 2025/26 registration forms and corporate broadcaster documents.',
      },
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactPage,
      meta: {
        title: 'Contact & Partnerships | Rengoni TV (Guwahati)',
        description:
          'Connect with A M Television Pvt. Ltd. (Ulubari, Guwahati) for advertising, programme sponsorships, and corporate inquiries.',
      },
    },
    {
      path: '/admin/login',
      name: 'admin-login',
      component: AdminLoginPage,
      meta: {
        title: 'Admin Sign In | Rengoni TV CMS',
        description: 'Sign in to the Rengoni TV Corporate Broadcaster CMS.',
      },
    },
    {
      path: '/admin',
      name: 'admin-dashboard',
      component: AdminDashboardPage,
      meta: {
        requiresAuth: true,
        title: 'Admin Dashboard | Rengoni TV CMS',
        description: 'Manage Rengoni TV programmes, announcements, gallery, documents, and corporate settings.',
      },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const { isAuthenticated } = useBroadcasterStore()
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    return { name: 'admin-login' }
  }
  if (to.name === 'admin-login' && isAuthenticated.value) {
    return { name: 'admin-dashboard' }
  }
})

function setMetaTag(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector)
  if (el) el.setAttribute('content', content)
}

router.afterEach((to) => {
  let title = (to.meta.title as string) || DEFAULT_TITLE
  let description = (to.meta.description as string) || DEFAULT_DESC
  let image = `${SITE_ORIGIN}/images/rengoni-logo.png`

  if (to.name === 'programme-detail' && typeof to.params.slug === 'string') {
    const prog = programmes.find((p) => p.slug === to.params.slug)
    if (prog) {
      title = `${prog.title} (${prog.sectionLabel}) | Rengoni TV`
      description = prog.synopsis
      image = prog.posterUrl || image
    }
  }

  const canonicalUrl = `${SITE_ORIGIN}${to.path === '/' ? '/' : to.path}`

  document.title = title
  setMetaTag('meta[name="description"]', description)
  setMetaTag('meta[property="og:title"]', title)
  setMetaTag('meta[property="og:description"]', description)
  setMetaTag('meta[property="og:url"]', canonicalUrl)
  setMetaTag('meta[property="og:image"]', image)
  setMetaTag('meta[name="twitter:title"]', title)
  setMetaTag('meta[name="twitter:description"]', description)
  setMetaTag('meta[name="twitter:image"]', image)

  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (canonical) canonical.setAttribute('href', canonicalUrl)
})

export default router
