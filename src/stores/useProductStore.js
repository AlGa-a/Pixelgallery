// src/stores/useProductStore.js
import { defineStore } from 'pinia'
import { products } from '@/data/products'
 
export const useProductStore = defineStore('products', {
  state: () => ({
    productos: [],
    loading: false,
    error: null,
  }),
 
  getters: {
    getProductById: (state) => (id) =>
      state.productos.find((p) => p.id === Number(id)),
 
    getMarcas: (state) => [...new Set(state.productos.map((p) => p.marca))],
 
    getCategorias: (state) => [
      ...new Set(state.productos.map((p) => p.categoria)),
    ],
 
    getDestacados: (state) => state.productos.filter((p) => p.destacado),
 
    getByMarca: (state) => (marca) =>
      marca === 'Todas'
        ? state.productos
        : state.productos.filter((p) => p.marca === marca),
  },
 
  actions: {
    cargarProductos() {
      this.loading = true
      try {
        this.productos = products
      } catch (e) {
        this.error = e.message
      } finally {
        this.loading = false
      }
    },
 
    filtrarProductos({ marca = 'Todas', categoria = 'Todas', query = '', precioMax = Infinity } = {}) {
      return this.productos.filter((p) => {
        const matchMarca = marca === 'Todas' || p.marca === marca
        const matchCat = categoria === 'Todas' || p.categoria === categoria
        const matchQuery =
          !query ||
          p.nombre.toLowerCase().includes(query.toLowerCase()) ||
          p.marca.toLowerCase().includes(query.toLowerCase()) ||
          p.descripcion.toLowerCase().includes(query.toLowerCase())
        const matchPrecio = p.precio <= precioMax
        return matchMarca && matchCat && matchQuery && matchPrecio
      })
    },
  },
})