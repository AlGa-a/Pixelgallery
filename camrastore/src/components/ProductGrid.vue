<template>
  <div class="pg-grid-wrap">
    <!-- Results header -->
    <div class="grid-header d-flex align-center justify-space-between mb-4">
      <p class="results-count">
        <strong>{{ filtered.length }}</strong> producto{{ filtered.length !== 1 ? 's' : '' }}
        <span v-if="hasActiveFilters" class="text-accent"> · filtros activos</span>
      </p>

      <!-- Sort -->
      <v-select
        v-model="sortBy"
        :items="sortOptions"
        item-title="label"
        item-value="value"
        variant="outlined"
        density="compact"
        hide-details
        style="max-width: 190px"
        class="sort-select"
      />
    </div>

    <!-- Grid -->
    <TransitionGroup
      v-if="filtered.length > 0"
      name="product-list"
      tag="div"
      class="product-grid"
    >
      <ProductCard
        v-for="product in sortedProducts"
        :key="product.id"
        :product="product"
      />
    </TransitionGroup>

    <!-- Empty state -->
    <div v-else class="empty-state">
      <v-icon size="64" color="border" class="mb-4">mdi-camera-off-outline</v-icon>
      <h3 class="font-display mb-2" style="font-size: 1.5rem">Sin resultados</h3>
      <p class="text-medium-emphasis mb-4">
        No encontramos productos con esos filtros.<br />
        Prueba ajustando tu búsqueda.
      </p>
      <v-btn color="primary" variant="flat" @click="$emit('clearFilters')">
        Limpiar filtros
      </v-btn>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import ProductCard from '@/components/ProductCard.vue'

const props = defineProps({
  filtered: { type: Array, default: () => [] },
  hasActiveFilters: { type: Boolean, default: false },
})

defineEmits(['clearFilters'])

const sortBy = ref('default')

const sortOptions = [
  { label: 'Relevancia', value: 'default' },
  { label: 'Precio: menor a mayor', value: 'price-asc' },
  { label: 'Precio: mayor a menor', value: 'price-desc' },
  { label: 'Mejor valorados', value: 'rating' },
  { label: 'Más reseñas', value: 'reviews' },
]

const sortedProducts = computed(() => {
  const list = [...props.filtered]
  switch (sortBy.value) {
    case 'price-asc':  return list.sort((a, b) => a.precio - b.precio)
    case 'price-desc': return list.sort((a, b) => b.precio - a.precio)
    case 'rating':     return list.sort((a, b) => b.rating - a.rating)
    case 'reviews':    return list.sort((a, b) => b.reviewCount - a.reviewCount)
    default:
      return list.sort((a, b) => (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0))
  }
})
</script>

<style scoped>
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

@media (max-width: 600px) {
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}

@media (max-width: 400px) {
  .product-grid { grid-template-columns: 1fr; }
}

.results-count {
  font-size: 0.82rem;
  color: var(--pg-muted);
}

.sort-select :deep(.v-field) {
  font-size: 0.8rem;
  border-radius: 8px;
}

/* Empty state */
.empty-state {
  text-align: center;
  padding: 80px 24px;
  color: var(--pg-muted);
}

/* TransitionGroup animations */
.product-list-enter-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.product-list-enter-from {
  opacity: 0;
  transform: translateY(12px);
}
.product-list-leave-active {
  transition: opacity 0.2s ease;
  position: absolute;
}
.product-list-leave-to { opacity: 0; }
.product-list-move { transition: transform 0.3s ease; }
</style>
