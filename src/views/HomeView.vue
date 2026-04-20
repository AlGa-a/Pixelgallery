<template>
  <div class="pg-home">
    <!-- Hero Banner -->
    <section class="hero">
      <div class="hero-bg" />
      <div class="hero-content">
        <img src="/logo.png" alt="Pixel Gallery" class="hero-logo" />
        <h1 class="hero-title font-display">PIXEL GALLERY</h1>
        <p class="hero-sub">Sony &nbsp;·&nbsp; Canon &nbsp;·&nbsp; Fujifilm &nbsp;·&nbsp; Kodak</p>
      </div>
    </section>

    <!-- Brand filter bar -->
    <section class="brand-bar">
      <v-container>
        <div class="brand-tabs">
          <button
            v-for="brand in brandTabs"
            :key="brand.name"
            class="brand-tab"
            :class="{ active: activeBrand === brand.name }"
            @click="activeBrand = brand.name"
          >
            <v-icon :color="activeBrand === brand.name ? 'white' : 'muted'" size="18">
              {{ brand.icon }}
            </v-icon>
            <span>{{ brand.name }}</span>
          </button>
        </div>
      </v-container>
    </section>

    <!-- Featured products -->
    <section class="featured-section">
      <v-container>
        <div class="section-header">
          <div>
            <p class="section-eyebrow">SELECCIÓN CURADA</p>
            <h2 class="section-title font-display">
              {{ activeBrand === 'Todas' ? 'Productos Destacados' : `Lo mejor de ${activeBrand}` }}
            </h2>
          </div>
          <v-btn variant="text" color="primary" to="/catalog" class="see-all-btn">
            Ver todos <v-icon end size="16">mdi-arrow-right</v-icon>
          </v-btn>
        </div>

        <div class="featured-grid">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
      </v-container>
    </section>

    <!-- Value propositions -->
    <section class="value-section">
      <v-container>
        <v-row>
          <v-col v-for="prop in valueProps" :key="prop.title" cols="12" sm="6" md="3">
            <div class="value-card">
              <v-icon :color="prop.color" size="32" class="mb-4">{{ prop.icon }}</v-icon>
              <h3 class="value-title">{{ prop.title }}</h3>
              <p class="value-desc">{{ prop.desc }}</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProductStore } from '@/stores/useProductStore'
import ProductCard from '@/components/ProductCard.vue'

const productStore = useProductStore()
const activeBrand = ref('Todas')

const brandTabs = [
  { name: 'Todas',    icon: 'mdi-camera-outline' },
  { name: 'Sony',     icon: 'mdi-record-circle-outline' },
  { name: 'Canon',    icon: 'mdi-circle-outline' },
  { name: 'Fujifilm', icon: 'mdi-film' },
  { name: 'Kodak',    icon: 'mdi-camera-flip-outline' },
]

const valueProps = [
  { icon: 'mdi-truck-fast-outline', title: 'Envío Express', desc: 'Entrega en 24-48h a todo el país con seguro incluido.', color: 'info' },
  { icon: 'mdi-shield-check-outline', title: 'Garantía Oficial', desc: 'Todos nuestros equipos tienen garantía oficial del fabricante.', color: 'success' },
  { icon: 'mdi-refresh', title: 'Devoluciones fáciles', desc: '30 días para devolver tu equipo sin preguntas.', color: 'accent' },
  { icon: 'mdi-headset', title: 'Soporte experto', desc: 'Asesoría de fotógrafos profesionales antes y después de tu compra.', color: 'secondary' },
]

const featuredProducts = computed(() => {
  const list =
    activeBrand.value === 'Todas'
      ? productStore.getDestacados
      : productStore.productos.filter(
          (p) => p.marca === activeBrand.value && p.destacado,
        )
  return list.slice(0, 8)
})
</script>

<style scoped>
.pg-home { overflow-x: hidden; }

/* ── Hero Banner ─────────────────────── */
.hero {
  position: relative;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--pg-primary);
}

.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 60% 80% at 50% 50%, rgba(201,168,76,0.07) 0%, transparent 70%),
    radial-gradient(ellipse 80% 60% at 20% 80%, rgba(120,90,160,0.18) 0%, transparent 65%),
    radial-gradient(ellipse 60% 40% at 80% 20%, rgba(90,60,130,0.12) 0%, transparent 60%);
}

.hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 56px 24px 60px;
  gap: 0;
}

.hero-logo {
  width: 110px;
  height: 110px;
  object-fit: contain;
  margin-bottom: 28px;
  filter: drop-shadow(0 0 28px rgba(180,130,200,0.35));
  animation: logo-float 5s ease-in-out infinite;
}

@keyframes logo-float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-7px); }
}

.hero-title {
  font-size: clamp(2.8rem, 6vw, 5.5rem);
  font-weight: 400;
  letter-spacing: 0.22em;
  line-height: 1;
  color: white;
  margin-bottom: 18px;
  text-transform: uppercase;
}

.hero-sub {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.28em;
  color: rgba(255,255,255,0.35);
  text-transform: uppercase;
}

/* ── Brand bar ───────────────────────── */
.brand-bar {
  background: var(--pg-surface);
  border-bottom: 1px solid var(--pg-border);
  padding: 0;
}

.brand-tabs {
  display: flex;
  gap: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.brand-tabs::-webkit-scrollbar { display: none; }

.brand-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 18px 24px;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--pg-muted);
  font-family: var(--pg-font-body);
  letter-spacing: 0.04em;
  border-bottom: 2px solid transparent;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.brand-tab:hover { color: var(--pg-text); }

.brand-tab.active {
  color: var(--pg-primary);
  border-bottom-color: var(--pg-primary);
  font-weight: 600;
}

/* ── Featured ────────────────────────── */
.featured-section { padding: 60px 0; }

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 32px;
}

.section-eyebrow {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--pg-accent);
  margin-bottom: 6px;
}

.section-title {
  font-size: 2rem;
  font-weight: 400;
  color: var(--pg-text);
  line-height: 1.1;
}

.see-all-btn {
  font-size: 0.75rem !important;
  letter-spacing: 0.08em !important;
  white-space: nowrap;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

@media (max-width: 600px) {
  .featured-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}

/* ── Value props ─────────────────────── */
.value-section {
  background: var(--pg-surface);
  border-top: 1px solid var(--pg-border);
  padding: 56px 0;
}

.value-card {
  padding: 24px;
  text-align: center;
  border-radius: var(--pg-radius);
  transition: background 0.2s;
}

.value-card:hover { background: var(--pg-bg); }

.value-title {
  font-family: var(--pg-font-display);
  font-size: 1.15rem;
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--pg-text);
}

.value-desc {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--pg-muted);
}
</style>
 