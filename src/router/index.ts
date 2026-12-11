import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProjectView from '../views/ProjectView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import { resolveLegacyHash } from './legacyHash'

if (typeof window !== 'undefined') {
  const legacyPath = resolveLegacyHash(window.location.hash, import.meta.env.BASE_URL)
  if (legacyPath) {
    window.history.replaceState(null, '', legacyPath)
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/projects/:slug', name: 'project', component: ProjectView, props: true },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
