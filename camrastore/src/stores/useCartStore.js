// src/stores/useCartStore.js
import { defineStore } from 'pinia'

const STORAGE_KEY = 'pixel-gallery-cart'

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    carrito: loadFromStorage(),
    drawerOpen: false,
    promoCode: '',
    promoApplied: false,
  }),

  getters: {
    cantidadTotal: (state) =>
      state.carrito.reduce((sum, item) => sum + item.cantidad, 0),

    subtotal: (state) =>
      state.carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0),

    shipping: (state) => (state.carrito.length > 0 ? 45 : 0),

    descuento: (state) =>
      state.promoApplied
        ? state.carrito.reduce(
            (sum, item) => sum + item.precio * item.cantidad,
            0,
          ) * 0.1
        : 0,

    taxes: (state) => {
      const base = state.carrito.reduce(
        (sum, item) => sum + item.precio * item.cantidad,
        0,
      )
      return base * 0.08
    },

    grandTotal: (state) => {
      const base = state.carrito.reduce(
        (sum, item) => sum + item.precio * item.cantidad,
        0,
      )
      const desc = state.promoApplied ? base * 0.1 : 0
      const ship = state.carrito.length > 0 ? 45 : 0
      return base - desc + ship + base * 0.08
    },

    estaEnCarrito: (state) => (id) =>
      state.carrito.some((item) => item.id === id),
  },

  actions: {
    addToCart(product) {
      const existing = this.carrito.find((item) => item.id === product.id)
      if (existing) {
        existing.cantidad++
      } else {
        this.carrito.push({
          id: product.id,
          nombre: product.nombre,
          marca: product.marca,
          precio: product.precio,
          imagen: product.imagen,
          cantidad: 1,
        })
      }
      this._persist()
      this.drawerOpen = true
    },

    removeFromCart(id) {
      this.carrito = this.carrito.filter((item) => item.id !== id)
      this._persist()
    },

    updateQuantity(id, cantidad) {
      const item = this.carrito.find((i) => i.id === id)
      if (!item) return
      if (cantidad <= 0) {
        this.removeFromCart(id)
      } else {
        item.cantidad = cantidad
        this._persist()
      }
    },

    increment(id) {
      const item = this.carrito.find((i) => i.id === id)
      if (item) {
        item.cantidad++
        this._persist()
      }
    },

    decrement(id) {
      const item = this.carrito.find((i) => i.id === id)
      if (!item) return
      if (item.cantidad <= 1) {
        this.removeFromCart(id)
      } else {
        item.cantidad--
        this._persist()
      }
    },

    clearCart() {
      this.carrito = []
      this.promoApplied = false
      this.promoCode = ''
      this._persist()
    },

    applyPromo(code) {
      if (code.toUpperCase() === 'LENS10') {
        this.promoApplied = true
        this.promoCode = code
        return true
      }
      return false
    },

    _persist() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.carrito))
      } catch {
        // silent fail
      }
    },
  },
})
