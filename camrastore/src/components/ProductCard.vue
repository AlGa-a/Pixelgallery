<template>
  <v-card
    class="pg-product-card"
    :elevation="0"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
  >
    <!-- Image area -->
    <div class="card-image-wrap">
      <!-- Badges -->
      <div class="card-badges">
        <span v-if="product.enStock" class="badge badge-stock">EN STOCK</span>
        <span v-else class="badge badge-oos">AGOTADO</span>
        <span v-if="product.destacado" class="badge badge-featured">DESTACADO</span>
      </div>

      <!-- Image -->
      <v-img
        :src="product.imagen"
        :alt="product.nombre"
        height="210"
        cover
        class="card-img"
        :class="{ zoomed: hovered }"
      >
        <template #placeholder>
          <div class="d-flex align-center justify-center fill-height bg-surface-variant">
            <v-icon size="48" color="border">mdi-camera-outline</v-icon>
          </div>
        </template>
      </v-img>

      <!-- Quick-add overlay -->
      <Transition name="fade">
        <div v-if="hovered" class="card-overlay">
          <v-btn
            color="white"
            variant="flat"
            size="small"
            class="quick-add-btn"
            :disabled="!product.enStock"
            @click.stop="addToCart"
          >
            <v-icon start size="16">mdi-cart-plus</v-icon>
            Añadir al carrito
          </v-btn>
          <v-btn
            icon
            size="small"
            color="white"
            variant="flat"
            class="ml-2"
            @click.stop="$router.push({ name: 'product', params: { id: product.id } })"
          >
            <v-icon size="16">mdi-eye-outline</v-icon>
          </v-btn>
        </div>
      </Transition>
    </div>

    <!-- Content -->
    <div class="card-body" @click="$router.push({ name: 'product', params: { id: product.id } })">
      <p class="brand-label" :style="`color: var(--brand-${product.marca.toLowerCase()})`">
        {{ product.marca.toUpperCase() }}
      </p>

      <h3 class="product-name">{{ product.nombre }}</h3>

      <!-- Rating -->
      <div class="d-flex align-center gap-1 mb-3">
        <v-rating
          :model-value="product.rating"
          color="accent"
          empty-icon="mdi-star-outline"
          half-increments
          readonly
          density="compact"
          size="14"
        />
        <span class="review-count">({{ product.reviewCount }})</span>
      </div>

      <!-- Price + action -->
      <div class="d-flex align-center justify-space-between">
        <div>
          <span class="price">${{ product.precio.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
        </div>
        <v-btn
          size="small"
          color="primary"
          variant="flat"
          class="details-btn"
          :to="{ name: 'product', params: { id: product.id } }"
          @click.stop
        >
          DETALLES
        </v-btn>
      </div>
    </div>

    <!-- Cart feedback -->
    <Transition name="fade">
      <div v-if="addedFeedback" class="added-feedback">
        <v-icon color="success" size="16">mdi-check-circle</v-icon>
        Añadido
      </div>
    </Transition>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/useCartStore'

const props = defineProps({
  product: { type: Object, required: true },
})

const cartStore = useCartStore()
const hovered = ref(false)
const addedFeedback = ref(false)

function addToCart() {
  if (!props.product.enStock) return
  cartStore.addToCart(props.product)
  addedFeedback.value = true
  setTimeout(() => (addedFeedback.value = false), 1800)
}
</script>

<style scoped>
.pg-product-card {
  background: var(--pg-surface);
  border: 1px solid var(--pg-border);
  cursor: pointer;
  transition: box-shadow 0.25s ease, transform 0.25s ease;
  overflow: hidden;
  position: relative;
}

.pg-product-card:hover {
  box-shadow: var(--pg-shadow-hover) !important;
  transform: translateY(-3px);
}

/* Image */
.card-image-wrap {
  position: relative;
  overflow: hidden;
  background: #F7F5F1;
}

.card-img { transition: transform 0.4s ease; }
.card-img.zoomed { transform: scale(1.04); }

/* Badges */
.card-badges {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.badge {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  padding: 3px 8px;
  border-radius: 4px;
}

.badge-stock   { background: #1A7FCC; color: white; }
.badge-oos     { background: #888898; color: white; }
.badge-featured { background: var(--pg-accent); color: white; }

/* Overlay */
.card-overlay {
  position: absolute;
  bottom: 0; left: 0; right: 0;
  padding: 16px;
  background: linear-gradient(transparent, rgba(0,0,0,0.6));
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.quick-add-btn {
  font-size: 0.7rem !important;
  letter-spacing: 0.06em !important;
  color: var(--pg-primary) !important;
}

/* Body */
.card-body {
  padding: 16px 16px 18px;
}

.brand-label {
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  margin-bottom: 4px;
  /* fallbacks for each brand */
  --brand-sony: #111111;
  --brand-canon: #CC0000;
  --brand-fujifilm: #26A65B;
  --brand-kodak: #E8A020;
}

.product-name {
  font-family: var(--pg-font-display);
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--pg-text);
  margin-bottom: 8px;
  line-height: 1.3;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.review-count {
  font-size: 0.75rem;
  color: var(--pg-muted);
}

.price {
  font-family: var(--pg-font-display);
  font-size: 1.35rem;
  font-weight: 600;
  color: var(--pg-text);
  letter-spacing: 0.01em;
}

.details-btn {
  font-size: 0.65rem !important;
  letter-spacing: 0.1em !important;
  border-radius: 6px !important;
}

/* Added feedback */
.added-feedback {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(255,255,255,0.95);
  border: 1px solid var(--pg-border);
  border-radius: 20px;
  padding: 4px 10px;
  font-size: 0.72rem;
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--pg-text);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  pointer-events: none;
  z-index: 10;
}

/* Transitions */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
