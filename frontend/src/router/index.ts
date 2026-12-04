import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import AboutPage from '@/pages/AboutPage.vue'
import ProgrammesPage from '@/pages/ProgrammesPage.vue'
import ProgrammeDetailPage from '@/pages/ProgrammeDetailPage.vue'
import UpdatesPage from '@/pages/UpdatesPage.vue'
import GalleryPage from '@/pages/GalleryPage.vue'
import DocumentsPage from '@/pages/DocumentsPage.vue'
import ContactPage from '@/pages/ContactPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/about', name: 'about', component: AboutPage },
    { path: '/programmes', name: 'programmes', component: ProgrammesPage },
    { path: '/programmes/:slug', name: 'programme-detail', component: ProgrammeDetailPage },
    { path: '/updates', name: 'updates', component: UpdatesPage },
    { path: '/gallery', name: 'gallery', component: GalleryPage },
    { path: '/documents', name: 'documents', component: DocumentsPage },
    { path: '/contact', name: 'contact', component: ContactPage },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
