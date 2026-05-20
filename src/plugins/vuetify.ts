// plugins/vuetify.ts
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'dark',
    themes: {
      dark: {
        colors: {
          primary: '#c0392b',
          secondary: '#8b0000',
          background: '#080808',
          surface: '#1a1a1a',
          error: '#c0392b',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FFC107',
          'off-white': '#f0ede6',
          'gray-dark': '#1a1a1a',
          'gray-medium': '#666666',
          'gray-light': '#cccccc'
        }
      }
    }
  },
  defaults: {
    VBtn: {
      style: 'text-transform: none; letter-spacing: normal;'
    },
    VCard: {
      elevation: 0
    }
  }
})
