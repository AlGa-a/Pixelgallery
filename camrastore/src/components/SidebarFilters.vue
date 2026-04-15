<template>
  <aside class="pg-filters">
    <p class="filter-label">MARCA</p>
    <div class="brand-list">
      <button
        v-for="brand in brands"
        :key="brand.name"
        class="brand-btn"
        :class="{ active: modelValue.marca === brand.name }"
        :style="modelValue.marca === brand.name ? `--brand-color: ${brand.color}` : ''"
        @click="setBrand(brand.name)"
      >
        <v-icon
          :color="modelValue.marca === brand.name ? 'white' : brand.color"
          size="18"
        >
          {{ brand.icon }}
        </v-icon>
        <span>{{ brand.name }}</span>
      </button>
    </div>
  </aside>
</template>
 
<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ marca: 'Todas' }),
  },
})
 
const emit = defineEmits(['update:modelValue'])
 
const brands = [
  { name: 'Todas',    icon: 'mdi-camera-outline',       color: '#888898' },
  { name: 'Sony',     icon: 'mdi-record-circle-outline', color: '#111111' },
  { name: 'Canon',    icon: 'mdi-circle-outline',        color: '#CC0000' },
  { name: 'Fujifilm', icon: 'mdi-film',                  color: '#26A65B' },
  { name: 'Kodak',    icon: 'mdi-camera-flip-outline',   color: '#E8A020' },
]
 
function setBrand(name) {
  emit('update:modelValue', { ...props.modelValue, marca: name })
}
</script>
 
<style scoped>
.pg-filters {
  padding: 24px 20px;
  background: var(--pg-surface);
  border-radius: var(--pg-radius);
  border: 1px solid var(--pg-border);
  position: sticky;
  top: 88px;
}
 
.filter-label {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--pg-muted);
  margin-bottom: 12px;
}
 
.brand-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
 
.brand-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 14px;
  border-radius: 8px;
  border: 1px solid var(--pg-border);
  background: transparent;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--pg-text);
  transition: all 0.2s ease;
  text-align: left;
  width: 100%;
  font-family: var(--pg-font-body);
}
 
.brand-btn:hover {
  border-color: var(--pg-primary);
  background: var(--pg-bg);
}
 
.brand-btn.active {
  background: var(--brand-color, var(--pg-primary));
  border-color: var(--brand-color, var(--pg-primary));
  color: white;
}
</style>
