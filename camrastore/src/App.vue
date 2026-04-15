<template>
  <v-app theme="pixelGallery" class="pg-app">
    <Navbar />
    <CartDrawer />

    <v-main class="pg-main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </v-main>

    <AppFooter />
  </v-app>
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import CartDrawer from '@/components/CartDrawer.vue'
import AppFooter from '@/components/Footer.vue'
import { useProductStore } from '@/stores/useProductStore'
import { onMounted } from 'vue'

const store = useProductStore()
onMounted(() => store.cargarProductos())
</script>

<style>
/* ── Google Fonts ─────────────────────────────────────────────── */
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

/* ── Global reset / tokens ───────────────────────────────────── */
:root {
  --pg-font-display: 'Cormorant Garamond', Georgia, serif;
  --pg-font-body: 'DM Sans', system-ui, sans-serif;
  --pg-bg: #EEEAE3;
  --pg-surface: #FFFFFF;
  --pg-primary: #111118;
  --pg-accent: #C9A84C;
  --pg-text: #1A1A22;
  --pg-muted: #888898;
  --pg-border: #DDD8CE;
  --pg-radius: 12px;
  --pg-shadow: 0 2px 16px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04);
  --pg-shadow-hover: 0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06);
}

*, *::before, *::after { box-sizing: border-box; }

body {
  font-family: var(--pg-font-body);
  background-color: var(--pg-bg) !important;
  color: var(--pg-text);
  -webkit-font-smoothing: antialiased;
}

.pg-app { background-color: var(--pg-bg) !important; }
.pg-main { background-color: var(--pg-bg) !important; }

/* ── Display font helpers ────────────────────────────────────── */
.font-display { font-family: var(--pg-font-display) !important; }
.text-display { font-family: var(--pg-font-display) !important; letter-spacing: 0.01em; }

/* ── Page transitions ────────────────────────────────────────── */
.page-enter-active,
.page-leave-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.page-enter-from  { opacity: 0; transform: translateY(8px); }
.page-leave-to    { opacity: 0; transform: translateY(-8px); }

/* ── Scrollbar ───────────────────────────────────────────────── */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--pg-bg); }
::-webkit-scrollbar-thumb { background: var(--pg-border); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--pg-muted); }

/* ── Vuetify overrides ───────────────────────────────────────── */
.v-application { background-color: var(--pg-bg) !important; }
.v-main { background-color: var(--pg-bg) !important; }
</style>
