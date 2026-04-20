// src/plugins/vuetify.js
// Requires: npm install vuetify @mdi/font
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

const pixelGallery = {
  dark: false,
  colors: {
    background: '#EEEAE3',
    surface: '#FFFFFF',
    'surface-bright': '#F9F7F4',
    'surface-variant': '#F0ECE4',
    primary: '#111118',
    'primary-darken-1': '#000000',
    secondary: '#3D3B50',
    'secondary-darken-1': '#2B2940',
    accent: '#C9A84C',
    'accent-darken-1': '#A8883A',
    error: '#D44F5E',
    warning: '#F0A030',
    info: '#4A82D4',
    success: '#3DAF7A',
    'on-background': '#1A1A22',
    'on-surface': '#1A1A22',
    'on-primary': '#FFFFFF',
    'on-accent': '#FFFFFF',
    muted: '#888898',
    border: '#DDD8CE',
    // Brand colors
    sony: '#111111',
    canon: '#CC0000',
    fujifilm: '#26A65B',
    kodak: '#E8A020',
  },
}

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: { mdi },
  },
  theme: {
    defaultTheme: 'pixelGallery',
    themes: { pixelGallery },
  },
  defaults: {
    VBtn: {
      style: 'letter-spacing: 0.08em; font-weight: 500;',
    },
    VCard: {
      rounded: 'lg',
    },
    VTextField: {
      density: 'comfortable',
      variant: 'outlined',
    },
  },
})
