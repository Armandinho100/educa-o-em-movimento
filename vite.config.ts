import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

declare const process: { env: Record<string, string | undefined>; cwd(): string }

// Troca __SITE_URL__ pelo endereço público do site (necessário para a imagem de compartilhamento).
// Ordem: VITE_SITE_URL > domínio de produção da Vercel > vazio (caminho relativo).
function siteUrl(): Plugin {
  return {
    name: 'site-url',
    transformIndexHtml(html) {
      const env = loadEnv('production', process.cwd(), 'VITE_')
      const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
      const raw = env.VITE_SITE_URL || process.env.VITE_SITE_URL || (vercel ? `https://${vercel}` : '')
      return html.replace(/__SITE_URL__/g, raw.replace(/\/$/, ''))
    }
  }
}

export default defineConfig({ plugins: [react(), siteUrl()] })
