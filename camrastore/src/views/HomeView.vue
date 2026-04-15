<template>
  <div class="pg-home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg" />
      <v-container class="hero-content">
        <div class="hero-text">
          <p class="hero-eyebrow">La tienda de fotógrafos</p>
          <h1 class="hero-title font-display">
            Equipa tu<br />visión creativa
          </h1>
          <p class="hero-subtitle">
            Sony, Canon, Fujifilm y Kodak — las mejores cámaras del mundo,<br />
            curadas para fotógrafos que no aceptan compromisos.
          </p>
          <div class="d-flex flex-wrap gap-3 mt-8">
            <v-btn
              color="accent"
              variant="flat"
              size="large"
              to="/catalog"
              class="hero-cta"
            >
              <v-icon start>mdi-camera-outline</v-icon>
              Explorar catálogo
            </v-btn>
            <v-btn
              variant="outlined"
              size="large"
              to="/catalog"
              class="hero-cta-secondary"
            >
              Ver ofertas
            </v-btn>
          </div>
        </div>

        <!-- Stats -->
        <div class="hero-stats">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <span class="stat-number font-display">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>
      </v-container>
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

const stats = [
  { value: '24+', label: 'Cámaras disponibles' },
  { value: '4',   label: 'Marcas premium' },
  { value: '★4.7', label: 'Valoración media' },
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

/* ── Hero ────────────────────────────── */
.hero {
  position: relative;
  min-height: 520px;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--pg-primary);
}

.hero-bg {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 60% at 80% 50%, rgba(201,168,76,0.08) 0%, transparent 70%),
    radial-gradient(ellipse 50% 80% at 20% 80%, rgba(74,68,96,0.3) 0%, transparent 70%);
}

.hero-content {
  position: relative;
  z-index: 1;
  padding-top: 60px;
  padding-bottom: 60px;
}

.hero-eyebrow {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.2em;
  color: var(--pg-accent);
  margin-bottom: 16px;
  text-transform: uppercase;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 300;
  line-height: 1.1;
  color: white;
  margin-bottom: 20px;
}

.hero-subtitle {
  font-size: 0.95rem;
  line-height: 1.7;
  color: rgba(255,255,255,0.55);
  max-width: 480px;
}

.hero-cta {
  font-size: 0.78rem !important;
  letter-spacing: 0.1em !important;
  border-radius: 8px !important;
  color: var(--pg-primary) !important;
}

.hero-cta-secondary {
  font-size: 0.78rem !important;
  letter-spacing: 0.1em !important;
  border-radius: 8px !important;
  color: rgba(255,255,255,0.7) !important;
  border-color: rgba(255,255,255,0.2) !important;
}

.hero-stats {
  display: flex;
  gap: 40px;
  margin-top: 52px;
  padding-top: 32px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.stat-item { display: flex; flex-direction: column; gap: 4px; }

.stat-number {
  font-size: 2rem;
  font-weight: 500;
  color: white;
  line-height: 1;
}

.stat-label {
  font-size: 0.68rem;
  letter-spacing: 0.08em;
  color: rgba(255,255,255,0.4);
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
