import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, BookOpen, Contrast, House, Instagram, Menu, MessageCircle, Puzzle, Type, UserRound, X } from 'lucide-react'
import { profile } from './content'
import Home from './pages/Home'
import About from './pages/About'
import Activities from './pages/Activities'
import Journal from './pages/Journal'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import VLibras from './components/VLibras'

const nav = [
  ['Sobre', '/sobre'], ['Atividades', '/atividades'], ['Caderno', '/novidades'], ['Contato', '/contato']
]

const SITE = 'Matemática em Movimento'
const titles: Record<string, string> = {
  '/': `${SITE} | Ana Claudia`,
  '/sobre': `Sobre a professora | ${SITE}`,
  '/atividades': `Atividades e materiais | ${SITE}`,
  '/novidades': `Caderno de novidades | ${SITE}`,
  '/contato': `Contato | ${SITE}`,
  '/admin': `Área restrita | ${SITE}`
}

const descriptions: Record<string, string> = {
  '/': 'Jogos, materiais e reflexões sobre Matemática, Libras e educação de surdos, por Ana Claudia.',
  '/sobre': 'Professora, pesquisadora e mestre em Educação Inclusiva. Conheça a trajetória de Ana Claudia.',
  '/atividades': 'Jogos e materiais pedagógicos para apoiar quem ensina e quem aprende.',
  '/novidades': 'Experiências, projetos e reflexões sobre educação inclusiva.',
  '/contato': 'Fale com Ana Claudia sobre materiais, projetos e formação pelo Instagram.'
}

function setMeta(selector: string, content: string) {
  document.head.querySelector(selector)?.setAttribute('content', content)
}

// Cria o elemento no <head> se ele ainda não existir (og:url e canonical).
function upsertHead(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector(selector) as HTMLElement | null
  if (!el) { el = create(); document.head.appendChild(el) }
  el.setAttribute(attr, value)
}

function readPref(key: string) {
  try { return localStorage.getItem(key) === '1' } catch { return false }
}
function savePref(key: string, value: boolean) {
  try { localStorage.setItem(key, value ? '1' : '0') } catch { /* ignora */ }
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <Link to="/" className={footer ? 'brand brand-footer' : 'brand'} aria-label="Matemática em Movimento, página inicial">
    <span className="brand-mark" aria-hidden="true"/>
    <span className="brand-text"><strong>Matemática em Movimento</strong><small>Ana Claudia</small></span>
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
    const title = titles[location.pathname] ?? `Página não encontrada | ${SITE}`
    const description = descriptions[location.pathname] ?? descriptions['/']
    document.title = title
    setMeta('meta[name="description"]', description)
    setMeta('meta[property="og:title"]', title)
    setMeta('meta[property="og:description"]', description)
    const url = `${window.location.origin}${location.pathname}`
    upsertHead('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' }), 'href', url)
    upsertHead('meta[property="og:url"]', () => { const m = document.createElement('meta'); m.setAttribute('property', 'og:url'); return m }, 'content', url)
  }, [location.pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText)
    document.documentElement.classList.toggle('high-contrast', contrast)
  }, [largeText, contrast])

  // Revelações discretas ao entrar na área visível; respeita a preferência por menos movimento.
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach(node => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })
    nodes.forEach(node => observer.observe(node))
    return () => observer.disconnect()
  }, [location.pathname])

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

  const showCta = !['/admin', '/contato'].includes(location.pathname)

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
        <Route path="/atividades" element={<Activities/>}/>
        <Route path="/jogos" element={<Navigate to="/atividades" replace/>}/>
        <Route path="/materiais" element={<Navigate to="/atividades" replace/>}/>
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
            <a className="button button-dark" href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Acompanhar no Instagram</a>
          </div>
        </div>
      </section>}
    </main>

    <footer className="footer">
      <div className="footer-accent" aria-hidden="true"/>
      <div className="container footer-top">
        <div className="footer-about">
          <Brand footer/>
          <p>Matemática, Libras e aprendizagem para todos, em São Luís, Maranhão.</p>
        </div>
        <div className="footer-links"><h3>Navegar</h3>{nav.map(([l, p]) => <Link key={p} to={p}>{l}</Link>)}</div>
        <div className="footer-links"><h3>Acompanhe</h3><a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={14}/></a><Link to="/contato">Fale com a professora</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Ana Claudia</span><Link to="/admin">Área administrativa</Link></div>
    </footer>

    {location.pathname !== '/admin' && <>
      <nav className="app-dock" aria-label="Atalhos rápidos">
        <NavLink to="/" aria-label="Início" title="Início" className={({isActive}) => isActive ? 'dock-link active' : 'dock-link'}><House size={19}/><span>Início</span></NavLink>
        <NavLink to="/sobre" aria-label="Sobre" title="Sobre" className={({isActive}) => isActive ? 'dock-link active' : 'dock-link'}><UserRound size={19}/><span>Sobre</span></NavLink>
        <NavLink to="/atividades" aria-label="Atividades" title="Atividades" className={({isActive}) => isActive ? 'dock-link active' : 'dock-link'}><Puzzle size={19}/><span>Atividades</span></NavLink>
        <NavLink to="/novidades" aria-label="Caderno" title="Caderno" className={({isActive}) => isActive ? 'dock-link active' : 'dock-link'}><BookOpen size={19}/><span>Caderno</span></NavLink>
        <NavLink to="/contato" aria-label="Contato" title="Contato" className={({isActive}) => isActive ? 'dock-link active' : 'dock-link'}><MessageCircle size={19}/><span>Contato</span></NavLink>
      </nav>
      <button className="back-to-top" type="button" aria-label="Voltar ao topo" title="Voltar ao topo" onClick={() => window.scrollTo({top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'})}><ArrowUp size={19}/></button>
    </>}

    <div className="access-tools" role="group" aria-label="Ferramentas de acessibilidade">
      <button className="tool-button" onClick={toggleLargeText} aria-pressed={largeText} aria-label="Aumentar o tamanho do texto" title="Aumentar o texto"><Type size={20}/></button>
      <button className="tool-button" onClick={toggleContrast} aria-pressed={contrast} aria-label="Ativar alto contraste" title="Alto contraste"><Contrast size={20}/></button>
    </div>
    <VLibras/>
  </div>
}