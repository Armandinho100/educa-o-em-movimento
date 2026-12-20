import { useEffect } from 'react'

declare global {
  interface Window {
    VLibras?: { Widget: new (options: { rootPath: string; position?: string; opacity?: number } | string) => unknown }
    __vlibrasLoaded?: boolean
  }
}

const SCRIPT_SRC = 'https://vlibras.gov.br/app/vlibras-plugin.js'
const ROOT_PATH = 'https://vlibras.gov.br/app'

// Atributo "vw" sem hífen não é aceito pelo tipo de <div>, então entra por spread.
const vwRoot = { vw: '' } as Record<string, string>

/**
 * Widget oficial VLibras (governo federal): traduz o texto da página para Libras
 * com um avatar 3D. Carregado após o conteúdo principal para não atrasar a página.
 * Fica na lateral esquerda para não colidir com os botões flutuantes da direita.
 */
export default function VLibras() {
  useEffect(() => {
    if (window.__vlibrasLoaded) return
    window.__vlibrasLoaded = true

    const start = () => {
      const script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      script.onload = () => {
        try { new window.VLibras!.Widget({ rootPath: ROOT_PATH, position: 'L' }) } catch { /* serviço indisponível: o site segue funcionando */ }
      }
      script.onerror = () => { window.__vlibrasLoaded = false }
      document.body.appendChild(script)
    }

    if ('requestIdleCallback' in window) (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(start)
    else setTimeout(start, 800)
  }, [])

  return <div {...vwRoot} className="enabled">
    <div vw-access-button="" className="active"/>
    <div vw-plugin-wrapper="">
      <div className="vw-plugin-top-wrapper"/>
    </div>
  </div>
}
