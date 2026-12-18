import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

export default defineConfig({
  integrations: [react()],
  server: { host: true, port: 5173 },
  i18n: {
    locales: ['ko', 'en', 'ja'],
    defaultLocale: 'ko',
    routing: { prefixDefaultLocale: false },
  },
})
