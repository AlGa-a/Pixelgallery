<template>
  <div class="pg-cart-view">
    <!-- Header -->
    <div class="cart-header">
      <v-container>
        <div class="d-flex align-center gap-3">
          <v-btn icon variant="text" @click="$router.back()">
            <v-icon>mdi-arrow-left</v-icon>
          </v-btn>
          <div>
            <p class="header-eyebrow">PIXEL GALLERY</p>
            <h1 class="header-title font-display">
              CART
              <span v-if="cartStore.cantidadTotal > 0" class="cart-count">
                ({{ cartStore.cantidadTotal }})
              </span>
            </h1>
          </div>
        </div>
      </v-container>
    </div>

    <v-container class="cart-body">
      <!-- Empty cart -->
      <div v-if="cartStore.carrito.length === 0" class="empty-cart-page">
        <v-icon size="80" color="border" class="mb-6">mdi-cart-outline</v-icon>
        <h2 class="font-display mb-3" style="font-size: 1.8rem">Tu carrito está vacío</h2>
        <p class="text-medium-emphasis mb-8" style="font-size: 0.95rem">
          Aún no has añadido ningún producto. Explora nuestro catálogo completo.
        </p>
        <v-btn color="primary" variant="flat" size="large" to="/catalog">
          <v-icon start>mdi-camera-outline</v-icon>
          Ir al catálogo
        </v-btn>
      </div>

      <!-- Cart with items -->
      <v-row v-else :gutter="32">
        <!-- Items column -->
        <v-col cols="12" md="7">
          <div class="items-header">
            <h2 class="font-display items-title">REVIEW EQUIPMENT</h2>
          </div>

          <div class="items-container">
            <TransitionGroup name="cart-remove" tag="div">
              <div
                v-for="item in cartStore.carrito"
                :key="item.id"
                class="cart-item-full"
              >
                <!-- Product image -->
                <v-img
                  :src="item.imagen"
                  :alt="item.nombre"
                  width="110"
                  height="90"
                  cover
                  class="item-img flex-shrink-0"
                />

                <!-- Info block -->
                <div class="item-body flex-grow-1">
                  <div class="d-flex justify-space-between align-start">
                    <div>
                      <p class="item-series">Professional Series</p>
                      <h3 class="item-name">{{ item.marca.toUpperCase() }} {{ item.nombre.toUpperCase() }}</h3>
                      <p class="item-advantage text-info">TECHNICAL ADVANTAGE AVAILABLE</p>
                    </div>
                    <v-btn
                      icon
                      size="small"
                      variant="text"
                      color="error"
                      @click="cartStore.removeFromCart(item.id)"
                    >
                      <v-icon size="18">mdi-close</v-icon>
                    </v-btn>
                  </div>

                  <div class="d-flex align-center justify-space-between mt-4">
                    <!-- Qty control -->
                    <div class="qty-ctrl">
                      <button class="q-btn" @click="cartStore.decrement(item.id)">−</button>
                      <span class="q-val">{{ item.cantidad }}</span>
                      <button class="q-btn" @click="cartStore.increment(item.id)">+</button>
                    </div>
                    <span class="item-price">
                      ${{ (item.precio * item.cantidad).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
                    </span>
                  </div>
                </div>
              </div>
            </TransitionGroup>
          </div>

          <!-- Continue shopping -->
          <div class="mt-6">
            <v-btn
              variant="text"
              color="primary"
              to="/catalog"
              class="continue-btn"
            >
              <v-icon start size="16">mdi-arrow-left</v-icon>
              Seguir comprando
            </v-btn>
          </div>
        </v-col>

        <!-- Order summary column -->
        <v-col cols="12" md="5">
          <OrderSummary />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/useCartStore'
import OrderSummary from '@/components/OrderSummary.vue'

const cartStore = useCartStore()
</script>

<style scoped>
.pg-cart-view { min-height: 80vh; }

.cart-header {
  background: var(--pg-surface);
  border-bottom: 1px solid var(--pg-border);
  padding: 28px 0 24px;
}

.header-eyebrow {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--pg-accent);
  margin-bottom: 2px;
}

.header-title {
  font-size: 1.8rem;
  font-weight: 600;
  color: var(--pg-text);
  letter-spacing: 0.06em;
}

.cart-count {
  font-family: var(--pg-font-body);
  font-size: 1rem;
  font-weight: 400;
  color: var(--pg-muted);
  margin-left: 8px;
}

.cart-body { padding-top: 32px; padding-bottom: 60px; }

/* Empty state */
.empty-cart-page {
  text-align: center;
  padding: 80px 0;
}

/* Items section */
.items-header { margin-bottom: 20px; }

.items-title {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--pg-text);
}

.items-container {
  display: flex;
  flex-direction: column;
  gap: 0;
}

/* Full cart item */
.cart-item-full {
  display: flex;
  gap: 20px;
  padding: 24px 0;
  border-bottom: 1px solid var(--pg-border);
}

.item-img {
  border-radius: 10px;
  background: #F7F5F1;
  border: 1px solid var(--pg-border);
}

.item-series {
  font-size: 0.72rem;
  color: var(--pg-muted);
  margin-bottom: 4px;
}

.item-name {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--pg-text);
  letter-spacing: 0.03em;
  margin-bottom: 2px;
}

.item-advantage {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

/* Qty */
.qty-ctrl {
  display: flex;
  align-items: center;
  border: 1px solid var(--pg-border);
  border-radius: 7px;
  overflow: hidden;
  height: 34px;
}

.q-btn {
  width: 32px;
  height: 100%;
  background: var(--pg-bg);
  border: none;
  cursor: pointer;
  font-size: 1.1rem;
  color: var(--pg-text);
  transition: background 0.15s;
}
.q-btn:hover { background: var(--pg-border); }

.q-val {
  width: 36px;
  text-align: center;
  font-weight: 600;
  font-size: 0.88rem;
  border-left: 1px solid var(--pg-border);
  border-right: 1px solid var(--pg-border);
  line-height: 34px;
}

.item-price {
  font-family: var(--pg-font-display);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--pg-text);
}

.continue-btn {
  font-size: 0.78rem !important;
  letter-spacing: 0.06em !important;
}

/* Transitions */
.cart-remove-enter-active { transition: all 0.35s ease; }
.cart-remove-leave-active { transition: all 0.25s ease; }
.cart-remove-enter-from { opacity: 0; transform: translateX(20px); }
.cart-remove-leave-to   { opacity: 0; transform: translateX(-20px); height: 0; padding: 0; overflow: hidden; }
</style>
