// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import CatalogView from '@/views/CatalogView.vue'
import CartView from '@/views/CartView.vue'
import ProductDetailView from '@/views/ProductDetailView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Pixel Gallery — Home' },
  },
  {
    path: '/catalog',
    name: 'catalog',
    component: CatalogView,
    meta: { title: 'Pixel Gallery — Catálogo' },
  },
  {
    path: '/product/:id',
    name: 'product',
    component: ProductDetailView,
    props: true,
    meta: { title: 'Pixel Gallery — Producto' },
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartView,
    meta: { title: 'Pixel Gallery — Carrito' },
  },
  // Catch-all → redirect home
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  },
})

router.afterEach((to) => {
  document.title = to.meta?.title ?? 'Pixel Gallery'
})

export default router
