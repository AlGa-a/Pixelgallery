<template>
  <div class="pg-catalog">
    <!-- Page header -->
    <div class="catalog-header">
      <v-container>
        <div class="d-flex align-center justify-space-between flex-wrap gap-3">
          <div>
            <p class="header-eyebrow">PIXEL GALLERY</p>
            <h1 class="header-title font-display">Catálogo Completo</h1>
          </div>
          <!-- Mobile filter toggle -->
          <v-btn
            class="d-flex d-md-none"
            variant="outlined"
            color="primary"
            @click="mobileFilters = true"
          >
            <v-icon start>mdi-filter-variant</v-icon>
            Filtros
            <v-badge
              v-if="hasActiveFilters"
              color="accent"
              dot
              inline
              class="ml-1"
            />
          </v-btn>
        </div>
      </v-container>
    </div>
 
    <v-container class="catalog-body">
      <v-row>
        <!-- Desktop sidebar -->
        <v-col cols="12" md="3" class="d-none d-md-flex">
          <SidebarFilters v-model="filters" class="w-100" />
        </v-col>
 
        <!-- Product grid -->
        <v-col cols="12" md="9">
          <!-- Active filter chips -->
          <div v-if="filters.marca !== 'Todas' || searchQuery" class="active-filters mb-4">
            <v-chip
              v-if="searchQuery"
              closable
              size="small"
              color="primary"
              variant="tonal"
              @click:close="searchQuery = ''"
            >
              Búsqueda: "{{ searchQuery }}"
            </v-chip>
            <v-chip
              v-if="filters.marca !== 'Todas'"
              closable
              size="small"
              color="primary"
              variant="tonal"
              @click:close="filters.marca = 'Todas'"
            >
              Marca: {{ filters.marca }}
            </v-chip>
          </div>
 
          <ProductGrid
            :filtered="filteredProducts"
            :has-active-filters="hasActiveFilters"
            @clear-filters="clearAll"
          />
        </v-col>
      </v-row>
    </v-container>
 
    <!-- Mobile filters drawer -->
    <v-navigation-drawer
      v-model="mobileFilters"
      location="left"
      temporary
      :width="300"
      color="surface"
    >
      <div class="pa-4">
        <div class="d-flex align-center justify-space-between mb-4">
          <h3 class="font-display" style="font-size: 1.2rem">Filtros</h3>
          <v-btn icon variant="text" size="small" @click="mobileFilters = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </div>
        <SidebarFilters v-model="filters" />
        <v-btn
          color="primary"
          variant="flat"
          block
          class="mt-4"
          @click="mobileFilters = false"
        >
          Aplicar ({{ filteredProducts.length }} productos)
        </v-btn>
      </div>
    </v-navigation-drawer>
  </div>
</template>
 
<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/useProductStore'
import SidebarFilters from '@/components/SidebarFilters.vue'
import ProductGrid from '@/components/ProductGrid.vue'
 
const route = useRoute()
const productStore = useProductStore()
const mobileFilters = ref(false)
const searchQuery = ref('')
 
const filters = ref({
  marca: 'Todas',
})
 
// Sync URL query params
onMounted(() => {
  if (route.query.q) searchQuery.value = String(route.query.q)
  if (route.query.marca) filters.value.marca = String(route.query.marca)
})
 
watch(() => route.query.q, (v) => { if (v) searchQuery.value = String(v) })
watch(() => route.query.marca, (v) => { if (v) filters.value.marca = String(v) })
 
const filteredProducts = computed(() => {
  return productStore.filtrarProductos({
    marca: filters.value.marca,
    query: searchQuery.value,
  })
})
 
const hasActiveFilters = computed(
  () => filters.value.marca !== 'Todas' || !!searchQuery.value,
)
 
function clearAll() {
  searchQuery.value = ''
  filters.value = { marca: 'Todas' }
}
</script>
 
<style scoped>
.pg-catalog { min-height: 80vh; }
 
.catalog-header {
  background: var(--pg-surface);
  border-bottom: 1px solid var(--pg-border);
  padding: 32px 0 28px;
}
 
.header-eyebrow {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  color: var(--pg-accent);
  margin-bottom: 4px;
}
 
.header-title {
  font-size: 2.2rem;
  font-weight: 400;
  color: var(--pg-text);
}
 
.catalog-body { padding-top: 32px; padding-bottom: 60px; }
 
.active-filters { display: flex; flex-wrap: wrap; gap: 8px; }
</style>
