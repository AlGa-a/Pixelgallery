<template>
  <div class="pg-cart-item">
    <!-- Image -->
    <v-img
      :src="item.imagen"
      :alt="item.nombre"
      width="80"
      height="70"
      cover
      class="cart-item-img flex-shrink-0"
    >
      <template #placeholder>
        <div class="d-flex align-center justify-center fill-height bg-surface-variant">
          <v-icon size="24" color="border">mdi-camera-outline</v-icon>
        </div>
      </template>
    </v-img>

    <!-- Info -->
    <div class="cart-item-info flex-grow-1">
      <div class="d-flex justify-space-between align-start">
        <div>
          <p class="item-brand">{{ item.marca.toUpperCase() }}</p>
          <p class="item-name">{{ item.nombre }}</p>
        </div>
        <v-btn
          icon
          size="x-small"
          variant="text"
          color="muted"
          @click="cartStore.removeFromCart(item.id)"
        >
          <v-icon size="16">mdi-close</v-icon>
        </v-btn>
      </div>

      <div class="d-flex align-center justify-space-between mt-2">
        <!-- Quantity controls -->
        <div class="qty-row">
          <button class="qty-btn" @click="cartStore.decrement(item.id)">−</button>
          <span class="qty-num">{{ item.cantidad }}</span>
          <button class="qty-btn" @click="cartStore.increment(item.id)">+</button>
        </div>

        <!-- Line total -->
        <span class="line-total">
          ${{ (item.precio * item.cantidad).toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '@/stores/useCartStore'

defineProps({
  item: { type: Object, required: true },
})

const cartStore = useCartStore()
</script>

<style scoped>
.pg-cart-item {
  display: flex;
  gap: 14px;
  padding: 16px 0;
  border-bottom: 1px solid var(--pg-border);
}

.cart-item-img {
  border-radius: 8px;
  background: #F7F5F1;
  flex-shrink: 0;
}

.cart-item-info { min-width: 0; }

.item-brand {
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--pg-accent);
  margin-bottom: 2px;
}

.item-name {
  font-size: 0.88rem;
  font-weight: 500;
  color: var(--pg-text);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 160px;
}

/* Qty */
.qty-row {
  display: flex;
  align-items: center;
  border: 1px solid var(--pg-border);
  border-radius: 6px;
  overflow: hidden;
  height: 30px;
}

.qty-btn {
  width: 28px;
  height: 100%;
  background: var(--pg-bg);
  border: none;
  cursor: pointer;
  font-size: 1rem;
  line-height: 1;
  color: var(--pg-text);
  transition: background 0.15s;
}
.qty-btn:hover { background: var(--pg-border); }

.qty-num {
  width: 32px;
  text-align: center;
  font-size: 0.82rem;
  font-weight: 600;
  border-left: 1px solid var(--pg-border);
  border-right: 1px solid var(--pg-border);
  line-height: 30px;
}

.line-total {
  font-family: var(--pg-font-display);
  font-size: 1rem;
  font-weight: 600;
  color: var(--pg-text);
}
</style>
