<template>
  <v-app-bar
    :elevation="scrolled ? 2 : 0"
    color="primary"
    height="68"
    class="pg-navbar"
  >
    <!-- Mobile menu toggle -->
    <template #prepend>
      <v-btn
        icon
        variant="text"
        color="white"
        class="d-flex d-md-none"
        @click="mobileDrawer = !mobileDrawer"
      >
        <v-icon>mdi-menu</v-icon>
      </v-btn>
    </template>
 
    <!-- Brand -->
    <RouterLink to="/" class="brand-link text-decoration-none d-flex align-center ml-2">
      <img src="/logo.png" alt="Logo" class="navbar-logo" />
    </RouterLink>
 
    <!-- Desktop nav links -->
    <div class="d-none d-md-flex align-center ml-8 gap-1">
      <v-btn
        v-for="link in navLinks"
        :key="link.to"
        :to="link.to"
        variant="text"
        color="white"
        class="nav-btn text-uppercase"
        size="small"
      >
        {{ link.label }}
      </v-btn>
    </div>
 
    <v-spacer />
 
    <!-- Desktop search -->
    <div class="d-none d-md-flex align-center mr-2" style="width: 260px">
      <SearchBar @search="onSearch" />
    </div>
 
    <!-- Mobile search toggle -->
    <v-btn
      icon
      variant="text"
      color="white"
      class="d-flex d-md-none"
      @click="mobileSearch = !mobileSearch"
    >
      <v-icon>mdi-magnify</v-icon>
    </v-btn>
 
    <!-- Cart button -->
    <v-btn
      icon
      variant="text"
      color="white"
      class="mr-2"
      @click="cartStore.drawerOpen = true"
    >
      <v-badge
        :content="cartStore.cantidadTotal"
        :model-value="cartStore.cantidadTotal > 0"
        color="accent"
        floating
      >
        <v-icon>mdi-shopping-outline</v-icon>
      </v-badge>
    </v-btn>
  </v-app-bar>
 
  <!-- Mobile search bar -->
  <v-expand-transition>
    <div v-if="mobileSearch" class="mobile-search-bar pa-2">
      <SearchBar @search="onSearch" autofocus />
    </div>
  </v-expand-transition>
 
  <!-- Mobile nav drawer -->
  <v-navigation-drawer v-model="mobileDrawer" temporary color="primary">
    <div class="pa-6">
      <div class="d-flex align-center gap-2 mb-8">
        <img src="/logo.png" alt="Logo" style="width:32px;height:32px;object-fit:contain;border-radius:6px" />
        <span class="font-display text-white" style="font-size: 1.2rem; font-weight: 600">PIXEL GALLERY</span>
      </div>
      <v-list nav bg-color="primary">
        <v-list-item
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          :prepend-icon="link.icon"
          :title="link.label"
          color="accent"
          class="text-white mb-1"
          rounded="lg"
          @click="mobileDrawer = false"
        />
      </v-list>
    </div>
  </v-navigation-drawer>
</template>
 
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/useCartStore'
import SearchBar from '@/components/SearchBar.vue'
 
const cartStore = useCartStore()
const router = useRouter()
const scrolled = ref(false)
const mobileDrawer = ref(false)
const mobileSearch = ref(false)
 
const navLinks = [
  { to: '/', label: 'Inicio', icon: 'mdi-home-outline' },
  { to: '/catalog', label: 'Catálogo', icon: 'mdi-camera-outline' },
  { to: '/cart', label: 'Carrito', icon: 'mdi-shopping-outline' },
]
 
function onScroll() {
  scrolled.value = window.scrollY > 8
}
 
function onSearch(query) {
  router.push({ name: 'catalog', query: { q: query } })
  mobileSearch.value = false
}
 
onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>
 
<style scoped>
.pg-navbar { transition: box-shadow 0.3s ease; }
 
.brand-name {
  font-size: 1.15rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}
 
.nav-btn {
  font-size: 0.7rem !important;
  letter-spacing: 0.12em !important;
  font-weight: 500;
  opacity: 0.85;
  transition: opacity 0.2s;
}
 
.nav-btn:hover,
.nav-btn.v-btn--active { opacity: 1; }
 
.mobile-search-bar {
  background: var(--v-theme-primary);
  border-bottom: 1px solid rgba(255,255,255,0.1);
}
 
.navbar-logo {
  width: 34px;
  height: 34px;
  object-fit: contain;
  border-radius: 8px;
  transition: transform 0.3s ease;
}
 
.brand-link:hover .navbar-logo {
  transform: rotate(15deg) scale(1.08);
}
</style>