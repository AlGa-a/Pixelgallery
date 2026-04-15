<template>
  <v-text-field
    v-model="query"
    :autofocus="autofocus"
    placeholder="Buscar cámara, marca..."
    variant="outlined"
    density="compact"
    hide-details
    clearable
    bg-color="rgba(255,255,255,0.1)"
    class="pg-search"
    @keyup.enter="emit('search', query)"
    @click:clear="onClear"
    @update:model-value="onInput"
  >
    <template #prepend-inner>
      <v-icon size="18" color="rgba(255,255,255,0.6)">mdi-magnify</v-icon>
    </template>
  </v-text-field>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  autofocus: { type: Boolean, default: false },
})

const emit = defineEmits(['search', 'update:modelValue'])

const query = ref(props.modelValue)

let debounceTimer = null

function onInput(val) {
  emit('update:modelValue', val)
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => emit('search', val ?? ''), 350)
}

function onClear() {
  query.value = ''
  emit('search', '')
}

watch(
  () => props.modelValue,
  (v) => { query.value = v },
)
</script>

<style scoped>
.pg-search :deep(.v-field__outline) {
  --v-field-border-color: rgba(255, 255, 255, 0.2) !important;
  border-radius: 8px !important;
}
.pg-search :deep(.v-field) { border-radius: 8px !important; }
.pg-search :deep(input) {
  color: white !important;
  font-size: 0.85rem;
}
.pg-search :deep(input::placeholder) { color: rgba(255,255,255,0.5) !important; }
.pg-search :deep(.v-icon) { color: rgba(255,255,255,0.6) !important; }
</style>
