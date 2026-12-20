import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUpRight, Contrast, Instagram, Menu, MessageCircle, Type, X } from 'lucide-react'
import { profile } from './content'
import Home from './pages/Home'
import About from './pages/About'
import Games from './pages/Games'
import Materials from './pages/Materials'
import Journal from './pages/Journal'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import GardenGame from './pages/GardenGame'

const nav = [
  ['Sobre', '/sobre'], ['Jogos', '/jogos'], ['Materiais', '/materiais'], ['Caderno', '/novidades'], ['Contato', '/contato']
]

const SITE = 'Educação em Movimento'
const titles: Record<string, string> = {
  '/': `${SITE} | Ana Claudia Furtado Rocha`,
  '/sobre': `Sobre a professora | ${SITE}`,
  '/jogos': `Jogos e experiências | ${SITE}`,
  '/jogos/jardim-das-adicoes': `Jardim das Adições | ${SITE}`,
  '/materiais': `Materiais pedagógicos | ${SITE}`,
  '/novidades': `Caderno de novidades | ${SITE}`,
  '/contato': `Contato | ${SITE}`,
  '/admin': `Área restrita | ${SITE}`
}

function readPref(key: string) {
  try { return localStorage.getItem(key) === '1' } catch { return false }
}
function savePref(key: string, value: boolean) {
  try { localStorage.setItem(key, value ? '1' : '0') } catch { /* ignora */ }
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <Link to="/" className={footer ? 'brand brand-footer' : 'brand'} aria-label="Educação em Movimento, página inicial">
    <span className="brand-mark" aria-hidden="true"/>
    <span className="brand-text"><strong>Educação em Movimento</strong><small>Ana Claudia Furtado Rocha</small></span>
  </Link>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [largeText, setLargeText] = useState(() => readPref('em-large-text'))
  const [contrast, setContrast] = useState(() => readPref('em-contrast'))
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setMenuOpen(false)
    document.title = titles[location.pathname] ?? `Página não encontrada | ${SITE}`
  }, [location.pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText)
    document.documentElement.classList.toggle('high-contrast', contrast)
  }, [largeText, contrast])

  function toggleLargeText() {
    const next = !largeText
    setLargeText(next)
    savePref('em-large-text', next)
  }
  function toggleContrast() {
    const next = !contrast
    setContrast(next)
    savePref('em-contrast', next)
  }

  const phone = profile.whatsapp.replace(/\D/g, '')
  const showCta = !['/admin', '/contato', '/jogos/jardim-das-adicoes'].includes(location.pathname)

  return <div className="app">
    <a className="skip-link" href="#main">Pular para o conteúdo</a>
    <header className="site-header">
      <div className="header-inner">
        <Brand/>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X/> : <Menu/>}
        </button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Navegação principal">
          {nav.map(([label, path]) => <NavLink key={path} to={path} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
          <Link to="/contato" className="button button-primary nav-cta">Fale comigo</Link>
        </nav>
      </div>
    </header>

    <main id="main">
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/sobre" element={<About/>}/>
        <Route path="/jogos" element={<Games/>}/>
        <Route path="/jogos/jardim-das-adicoes" element={<GardenGame/>}/>
        <Route path="/materiais" element={<Materials/>}/>
        <Route path="/novidades" element={<Journal/>}/>
        <Route path="/contato" element={<Contact/>}/>
        <Route path="/admin" element={<Admin/>}/>
        <Route path="*" element={
          <div className="container page-head not-found">
            <h1>Esta página não foi encontrada.</h1>
            <p>O endereço pode ter mudado ou não existe mais. Volte ao início para continuar navegando.</p>
            <Link className="button button-primary" to="/">Voltar ao início</Link>
          </div>
        }/>
      </Routes>

      {showCta && <section className="container cta-wrap" aria-labelledby="cta-title">
        <div className="cta-band">
          <h2 id="cta-title">Quer conversar sobre materiais, projetos ou formação?</h2>
          <div className="cta-actions">
            <a className="button button-dark" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Chamar no WhatsApp</a>
            <a className="button button-ghost" href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Ver o Instagram</a>
          </div>
        </div>
      </section>}
    </main>

    <footer className="footer">
      <div className="tile-strip" aria-hidden="true"/>
      <div className="container footer-top">
        <div className="footer-about">
          <Brand footer/>
          <p>Educação inclusiva, Libras e aprendizagem para todos, em São Luís, Maranhão.</p>
        </div>
        <div className="footer-links"><h3>Navegar</h3>{nav.map(([l, p]) => <Link key={p} to={p}>{l}</Link>)}</div>
        <div className="footer-links"><h3>Acompanhe</h3><a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a><Link to="/contato">Fale com a professora</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Ana Claudia Furtado Rocha</span><Link to="/admin">Área administrativa</Link></div>
    </footer>

    <div className="access-tools" role="group" aria-label="Ferramentas de acessibilidade">
      <button className="tool-button" onClick={toggleLargeText} aria-pressed={largeText} aria-label="Aumentar o tamanho do texto" title="Aumentar o texto"><Type size={20}/></button>
      <button className="tool-button" onClick={toggleContrast} aria-pressed={contrast} aria-label="Ativar alto contraste" title="Alto contraste"><Contrast size={20}/></button>
    </div>
    <a className="whatsapp-float" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp"><MessageCircle size={22}/><span>Vamos conversar</span></a>
  </div>
}
