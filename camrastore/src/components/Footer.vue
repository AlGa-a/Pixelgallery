<template>
  <footer class="pg-footer">
    <v-container>
      <div class="footer-top">
        <!-- Brand column -->
        <div class="footer-col">
          <div class="d-flex align-center gap-2 mb-3">
            <v-icon color="accent" size="20">mdi-aperture</v-icon>
            <span class="font-display footer-brand">PIXEL GALLERY</span>
          </div>
          <p class="footer-tagline">
            Equipo fotográfico de élite para<br />
            quienes ven el mundo a través del lente.
          </p>
        </div>

        <!-- Links -->
        <div class="footer-col">
          <p class="footer-col-title">TIENDA</p>
          <nav class="footer-nav">
            <RouterLink to="/catalog" class="footer-link">Catálogo</RouterLink>
            <RouterLink to="/catalog?marca=Sony" class="footer-link">Sony</RouterLink>
            <RouterLink to="/catalog?marca=Canon" class="footer-link">Canon</RouterLink>
            <RouterLink to="/catalog?marca=Fujifilm" class="footer-link">Fujifilm</RouterLink>
            <RouterLink to="/catalog?marca=Kodak" class="footer-link">Kodak</RouterLink>
          </nav>
        </div>

        <div class="footer-col">
          <p class="footer-col-title">SOPORTE</p>
          <nav class="footer-nav">
            <a href="#" class="footer-link">Guía de compra</a>
            <a href="#" class="footer-link">Política de devoluciones</a>
            <a href="#" class="footer-link">Envíos</a>
            <a href="#" class="footer-link">Contacto</a>
          </nav>
        </div>

        <!-- Brands strip -->
        <div class="footer-col">
          <p class="footer-col-title">MARCAS</p>
          <div class="brands-strip">
            <span v-for="b in brands" :key="b.name" class="brand-chip" :style="`color: ${b.color}`">
              {{ b.name }}
            </span>
          </div>
        </div>
      </div>

      <v-divider class="my-6" style="border-color: rgba(255,255,255,0.1)" />

      <div class="footer-bottom">
        <p>© {{ year }} Pixel Gallery. Todos los derechos reservados.</p>
        <div class="d-flex align-center gap-3">
          <v-icon size="18" color="rgba(255,255,255,0.4)">mdi-instagram</v-icon>
          <v-icon size="18" color="rgba(255,255,255,0.4)">mdi-twitter</v-icon>
          <v-icon size="18" color="rgba(255,255,255,0.4)">mdi-youtube</v-icon>
        </div>
      </div>
    </v-container>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
const brands = [
  { name: 'Sony', color: '#AAAAAA' },
  { name: 'Canon', color: '#DD3333' },
  { name: 'Fujifilm', color: '#3AB870' },
  { name: 'Kodak', color: '#EAAA30' },
]
</script>

<style scoped>
.pg-footer {
  background: var(--pg-primary);
  color: rgba(255, 255, 255, 0.6);
  margin-top: auto;
  padding: 56px 0 0;
}

.footer-top {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 40px;
}

@media (max-width: 900px) {
  .footer-top { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 600px) {
  .footer-top { grid-template-columns: 1fr; }
}

.footer-brand {
  font-size: 1.1rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: white;
}

.footer-tagline {
  font-size: 0.82rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.45);
}

.footer-col-title {
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  color: rgba(255, 255, 255, 0.35);
  margin-bottom: 14px;
}

.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.5);
  text-decoration: none;
  transition: color 0.2s;
}

.footer-link:hover { color: var(--pg-accent); }

.brands-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.brand-chip {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 0 24px;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.3);
}
</style>
