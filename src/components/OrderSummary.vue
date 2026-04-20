<template>
  <div class="pg-order-summary">
    <h2 class="summary-title">ORDER SUMMARY</h2>

    <!-- Promo code -->
    <div class="promo-row mb-4">
      <p class="promo-label">APPLY PROMO CODE</p>
      <div class="d-flex gap-2">
        <v-text-field
          v-model="promoInput"
          placeholder="e.g. LENS10"
          variant="outlined"
          density="compact"
          hide-details
          :error="promoError"
          class="promo-field"
          @keyup.enter="applyPromo"
        />
        <v-btn
          color="primary"
          variant="flat"
          size="small"
          class="apply-btn"
          @click="applyPromo"
        >
          APPLY
        </v-btn>
      </div>
      <p v-if="promoError" class="promo-error">Código inválido. Prueba: LENS10</p>
      <p v-if="cartStore.promoApplied" class="promo-success">
        ✓ Descuento 10% aplicado ({{ cartStore.promoCode.toUpperCase() }})
      </p>
    </div>

    <v-divider class="mb-4" />

    <!-- Line items -->
    <div class="summary-lines">
      <div class="summary-line">
        <span>Subtotal</span>
        <span>${{ cartStore.subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
      </div>

      <div v-if="cartStore.promoApplied" class="summary-line text-success">
        <span>Descuento (10%)</span>
        <span>−${{ cartStore.descuento.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
      </div>

      <div class="summary-line">
        <span>Envío (Express)</span>
        <span>${{ cartStore.shipping.toFixed(2) }}</span>
      </div>

      <div class="summary-line">
        <span>Estimated Taxes</span>
        <span>${{ cartStore.taxes.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
      </div>
    </div>

    <v-divider class="my-4" />

    <!-- Grand total -->
    <div class="grand-total-row">
      <span>GRAND TOTAL</span>
      <span class="grand-total-amount">
        ${{ cartStore.grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
      </span>
    </div>

    <!-- Checkout -->
    <v-btn
      color="primary"
      variant="flat"
      block
      size="large"
      class="checkout-btn mt-5"
      :disabled="cartStore.carrito.length === 0"
    >
      PROCEED TO CHECKOUT
      <v-icon end>mdi-arrow-right</v-icon>
    </v-btn>

    <!-- Security note -->
    <div class="security-note mt-3">
      <v-icon size="12" color="muted">mdi-lock-outline</v-icon>
      <span>SECURED BY 256-BIT TECHNICAL ENCRYPTION</span>
    </div>

    <!-- Clear cart -->
    <v-btn
      v-if="cartStore.carrito.length > 0"
      variant="text"
      color="error"
      size="small"
      block
      class="mt-2"
      @click="cartStore.clearCart()"
    >
      Vaciar carrito
    </v-btn>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '@/stores/useCartStore'

const cartStore = useCartStore()
const promoInput = ref(cartStore.promoCode || '')
const promoError = ref(false)

function applyPromo() {
  if (!promoInput.value.trim()) return
  const ok = cartStore.applyPromo(promoInput.value.trim())
  promoError.value = !ok
}
</script>

<style scoped>
.pg-order-summary {
  background: var(--pg-surface);
  border: 1px solid var(--pg-border);
  border-radius: var(--pg-radius);
  padding: 28px 24px;
}

.summary-title {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--pg-text);
  margin-bottom: 20px;
}

.promo-label {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--pg-muted);
  margin-bottom: 8px;
}

.promo-field :deep(.v-field) { border-radius: 6px; font-size: 0.85rem; }

.apply-btn {
  font-size: 0.68rem !important;
  letter-spacing: 0.1em !important;
  border-radius: 6px !important;
  height: 40px !important;
  min-width: 72px !important;
}

.promo-error  { font-size: 0.75rem; color: rgb(var(--v-theme-error)); margin-top: 6px; }
.promo-success { font-size: 0.75rem; color: rgb(var(--v-theme-success)); margin-top: 6px; }

.summary-lines { display: flex; flex-direction: column; gap: 12px; }

.summary-line {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  color: var(--pg-text);
}

.summary-line span:first-child { color: var(--pg-muted); }

.grand-total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.grand-total-row span:first-child {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--pg-text);
}

.grand-total-amount {
  font-family: var(--pg-font-display);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--pg-text);
}

.checkout-btn {
  letter-spacing: 0.1em !important;
  font-size: 0.75rem !important;
  border-radius: 8px !important;
}

.security-note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: var(--pg-muted);
  font-size: 0.58rem;
  letter-spacing: 0.1em;
  font-weight: 600;
}
</style>
