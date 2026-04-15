<template>
  <v-navigation-drawer
    v-model="cartStore.drawerOpen"
    location="right"
    temporary
    :width="400"
    color="surface"
    class="pg-cart-drawer"
  >
    <!-- Header -->
    <div class="drawer-header">
      <div class="d-flex align-center gap-2">
        <v-icon color="primary">mdi-shopping-outline</v-icon>
        <h2 class="drawer-title font-display">Tu Carrito</h2>
        <v-chip
          v-if="cartStore.cantidadTotal > 0"
          color="accent"
          size="x-small"
          class="ml-1"
        >
          {{ cartStore.cantidadTotal }}
        </v-chip>
      </div>
      <v-btn icon variant="text" @click="cartStore.drawerOpen = false">
        <v-icon>mdi-close</v-icon>
      </v-btn>
    </div>

    <v-divider />

    <!-- Empty cart -->
    <div v-if="cartStore.carrito.length === 0" class="empty-cart">
      <v-icon size="56" color="border" class="mb-4">mdi-cart-outline</v-icon>
      <h3 class="font-display mb-2" style="font-size: 1.3rem">Tu carrito está vacío</h3>
      <p class="text-medium-emphasis mb-6" style="font-size: 0.88rem">
        Explora nuestro catálogo y añade los equipos que necesitas.
      </p>
      <v-btn
        color="primary"
        variant="flat"
        to="/catalog"
        @click="cartStore.drawerOpen = false"
      >
        <v-icon start>mdi-camera-outline</v-icon>
        Ver catálogo
      </v-btn>
    </div>

    <!-- Cart items list -->
    <div v-else class="drawer-body">
      <div class="items-list">
        <TransitionGroup name="cart-item" tag="div">
          <CartItem
            v-for="item in cartStore.carrito"
            :key="item.id"
            :item="item"
          />
        </TransitionGroup>
      </div>
    </div>

    <!-- Footer with summary -->
    <template v-if="cartStore.carrito.length > 0" #append>
      <div class="drawer-footer">
        <div class="footer-lines">
          <div class="footer-line">
            <span>Subtotal</span>
            <span>${{ cartStore.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
          </div>
          <div class="footer-line">
            <span>Envío estimado</span>
            <span>$45.00</span>
          </div>
        </div>

        <v-divider class="my-3" />

        <div class="d-flex justify-space-between align-center mb-4">
          <span style="font-size: 0.75rem; font-weight: 700; letter-spacing: 0.1em">TOTAL ESTIMADO</span>
          <span class="font-display" style="font-size: 1.5rem; font-weight: 700">
            ${{ (cartStore.subtotal + 45).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
          </span>
        </div>

        <v-btn
          color="primary"
          variant="flat"
          block
          size="large"
          class="checkout-btn mb-2"
          to="/cart"
          @click="cartStore.drawerOpen = false"
        >
          VER CARRITO COMPLETO
          <v-icon end>mdi-arrow-right</v-icon>
        </v-btn>

        <v-btn
          variant="outlined"
          block
          size="small"
          color="primary"
          class="continue-btn"
          to="/catalog"
          @click="cartStore.drawerOpen = false"
        >
          Seguir comprando
        </v-btn>
      </div>
    </template>
  </v-navigation-drawer>
</template>

<script setup>
import { useCartStore } from '@/stores/useCartStore'
import CartItem from '@/components/CartItem.vue'

const cartStore = useCartStore()
</script>

<style scoped>
.pg-cart-drawer { display: flex; flex-direction: column; }

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 20px 16px;
}

.drawer-title {
  font-size: 1.3rem;
  font-weight: 500;
  color: var(--pg-text);
}

.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 60px 32px;
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
}

.items-list { padding: 0 20px; }

.drawer-footer {
  padding: 20px;
  border-top: 1px solid var(--pg-border);
  background: var(--pg-surface);
}

.footer-lines { display: flex; flex-direction: column; gap: 8px; margin-bottom: 4px; }
.footer-line {
  display: flex;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--pg-text);
}
.footer-line span:first-child { color: var(--pg-muted); }

.checkout-btn {
  letter-spacing: 0.09em !important;
  font-size: 0.72rem !important;
  border-radius: 8px !important;
}
.continue-btn {
  font-size: 0.72rem !important;
  letter-spacing: 0.06em !important;
  border-radius: 8px !important;
  border-color: var(--pg-border) !important;
}

/* Item transitions */
.cart-item-enter-active, .cart-item-leave-active {
  transition: all 0.3s ease;
}
.cart-item-enter-from { opacity: 0; transform: translateX(20px); }
.cart-item-leave-to   { opacity: 0; transform: translateX(-20px); }
</style>
