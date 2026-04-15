<template>
  <div class="pg-detail" v-if="product">
    <v-container class="py-8">
      <!-- Breadcrumb -->
      <v-breadcrumbs :items="breadcrumbs" class="pa-0 mb-6" density="compact">
        <template #divider><v-icon size="14">mdi-chevron-right</v-icon></template>
      </v-breadcrumbs>

      <v-row :gutter="32">
        <!-- Left: image -->
        <v-col cols="12" md="6">
          <div class="detail-img-wrap">
            <span class="detail-badge" :class="product.enStock ? 'badge-stock' : 'badge-oos'">
              {{ product.enStock ? 'EN STOCK' : 'AGOTADO' }}
            </span>
            <v-img
              :src="product.imagen"
              :alt="product.nombre"
              aspect-ratio="4/3"
              cover
              class="detail-img"
            >
              <template #placeholder>
                <div class="d-flex align-center justify-center fill-height">
                  <v-icon size="72" color="border">mdi-camera-outline</v-icon>
                </div>
              </template>
            </v-img>
          </div>
        </v-col>

        <!-- Right: info -->
        <v-col cols="12" md="6">
          <div class="detail-info">
            <!-- Brand -->
            <p
              class="detail-brand"
              :style="`color: var(--brand-${product.marca.toLowerCase()}, var(--pg-accent))`"
            >
              {{ product.marca.toUpperCase() }}
            </p>

            <!-- Name -->
            <h1 class="detail-name font-display">{{ product.nombre }}</h1>

            <!-- Rating -->
            <div class="d-flex align-center gap-2 mb-4">
              <v-rating
                :model-value="product.rating"
                color="accent"
                empty-icon="mdi-star-outline"
                half-increments
                readonly
                density="compact"
                size="16"
              />
              <span style="font-size: 0.82rem; color: var(--pg-muted)">
                {{ product.rating }} ({{ product.reviewCount }} reseñas)
              </span>
            </div>

            <!-- Price -->
            <div class="detail-price mb-6">
              ${{ product.precio.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
              <span class="detail-category-chip">{{ product.subcategoria }}</span>
            </div>

            <!-- Description -->
            <p class="detail-desc mb-6">{{ product.descripcion }}</p>

            <!-- Quantity + add to cart -->
            <div class="d-flex align-center gap-3 mb-4">
              <div class="qty-control">
                <button class="qty-btn" :disabled="qty <= 1" @click="qty > 1 && qty--">−</button>
                <span class="qty-value">{{ qty }}</span>
                <button class="qty-btn" @click="qty++">+</button>
              </div>

              <v-btn
                color="primary"
                variant="flat"
                size="large"
                class="add-btn flex-grow-1"
                :disabled="!product.enStock"
                @click="addToCart"
              >
                <v-icon start>mdi-cart-plus</v-icon>
                {{ product.enStock ? 'Añadir al carrito' : 'No disponible' }}
              </v-btn>
            </div>

            <!-- Added feedback -->
            <Transition name="slide-down">
              <v-alert
                v-if="addedFeedback"
                type="success"
                variant="tonal"
                density="compact"
                class="mb-4"
                closable
              >
                ¡Añadido al carrito correctamente!
              </v-alert>
            </Transition>

            <!-- Specs table -->
            <v-divider class="mb-5" />
            <p class="specs-title">ESPECIFICACIONES</p>
            <div class="specs-grid">
              <div
                v-for="(value, key) in product.especificaciones"
                :key="key"
                class="spec-row"
              >
                <span class="spec-key">{{ key }}</span>
                <span class="spec-val">{{ value }}</span>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>

      <!-- Related products -->
      <div v-if="related.length > 0" class="mt-12">
        <h2 class="font-display related-title mb-6">También te puede interesar</h2>
        <div class="related-grid">
          <ProductCard v-for="p in related" :key="p.id" :product="p" />
        </div>
      </div>
    </v-container>
  </div>

  <!-- Not found -->
  <div v-else class="d-flex flex-column align-center justify-center pa-16">
    <v-icon size="72" color="border" class="mb-4">mdi-camera-off-outline</v-icon>
    <h2 class="font-display mb-2">Producto no encontrado</h2>
    <v-btn to="/catalog" color="primary" variant="flat" class="mt-4">Volver al catálogo</v-btn>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/useProductStore'
import { useCartStore } from '@/stores/useCartStore'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const productStore = useProductStore()
const cartStore = useCartStore()

const qty = ref(1)
const addedFeedback = ref(false)

const product = computed(() =>
  productStore.getProductById(route.params.id),
)

const related = computed(() => {
  if (!product.value) return []
  return productStore.productos
    .filter(
      (p) =>
        p.id !== product.value.id &&
        (p.marca === product.value.marca || p.categoria === product.value.categoria),
    )
    .slice(0, 4)
})

const breadcrumbs = computed(() => [
  { title: 'Inicio', to: '/', disabled: false },
  { title: 'Catálogo', to: '/catalog', disabled: false },
  { title: product.value?.nombre ?? '...', disabled: true },
])

function addToCart() {
  if (!product.value?.enStock) return
  for (let i = 0; i < qty.value; i++) {
    cartStore.addToCart(product.value)
  }
  addedFeedback.value = true
  setTimeout(() => (addedFeedback.value = false), 2500)
}

watch(() => route.params.id, () => { qty.value = 1 })
</script>

<style scoped>
.pg-detail { min-height: 60vh; }

.detail-img-wrap {
  position: relative;
  border-radius: var(--pg-radius);
  overflow: hidden;
  background: #F7F5F1;
  border: 1px solid var(--pg-border);
}

.detail-img { border-radius: var(--pg-radius); }

.detail-badge {
  position: absolute;
  top: 14px; left: 14px;
  z-index: 2;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 4px 10px;
  border-radius: 5px;
}
.badge-stock { background: #1A7FCC; color: white; }
.badge-oos   { background: #888898; color: white; }

.detail-brand {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  margin-bottom: 6px;
  --brand-sony: #111111;
  --brand-canon: #CC0000;
  --brand-fujifilm: #26A65B;
  --brand-kodak: #E8A020;
}

.detail-name {
  font-size: 2.2rem;
  font-weight: 500;
  line-height: 1.15;
  margin-bottom: 12px;
  color: var(--pg-text);
}

.detail-price {
  font-family: var(--pg-font-display);
  font-size: 2rem;
  font-weight: 600;
  color: var(--pg-text);
  display: flex;
  align-items: center;
  gap: 12px;
}

.detail-category-chip {
  font-size: 0.7rem;
  font-family: var(--pg-font-body);
  font-weight: 500;
  background: rgba(201,168,76,0.12);
  color: var(--pg-accent);
  padding: 4px 10px;
  border-radius: 20px;
  letter-spacing: 0.06em;
}

.detail-desc {
  font-size: 0.9rem;
  line-height: 1.7;
  color: #4A4A5A;
}

/* Qty control */
.qty-control {
  display: flex;
  align-items: center;
  border: 1px solid var(--pg-border);
  border-radius: 8px;
  overflow: hidden;
  height: 44px;
}

.qty-btn {
  width: 38px;
  height: 100%;
  background: var(--pg-bg);
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
  color: var(--pg-text);
  transition: background 0.15s;
}
.qty-btn:hover:not(:disabled) { background: var(--pg-border); }
.qty-btn:disabled { opacity: 0.35; cursor: not-allowed; }

.qty-value {
  width: 40px;
  text-align: center;
  font-weight: 600;
  font-size: 0.95rem;
  border-left: 1px solid var(--pg-border);
  border-right: 1px solid var(--pg-border);
  line-height: 44px;
}

.add-btn { border-radius: 8px !important; letter-spacing: 0.06em !important; }

/* Specs */
.specs-title {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--pg-muted);
  margin-bottom: 12px;
}

.specs-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.spec-row {
  display: flex;
  justify-content: space-between;
  padding: 9px 0;
  border-bottom: 1px solid var(--pg-border);
  font-size: 0.85rem;
}

.spec-key { color: var(--pg-muted); font-weight: 500; }
.spec-val { color: var(--pg-text); font-weight: 500; text-align: right; max-width: 60%; }

/* Related */
.related-title { font-size: 1.6rem; }
.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

/* Transitions */
.slide-down-enter-active, .slide-down-leave-active {
  transition: all 0.3s ease;
}
.slide-down-enter-from, .slide-down-leave-to {
  opacity: 0; transform: translateY(-8px);
}
</style>
