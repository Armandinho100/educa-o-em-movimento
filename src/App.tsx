import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUp, BookOpen, Instagram, Menu, MessageCircle, X, Accessibility, Type, Contrast } from 'lucide-react'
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

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [largeText, setLargeText] = useState(false)
  const [contrast, setContrast] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setMenuOpen(false)
  }, [location.pathname])

  const phone = profile.whatsapp.replace(/\D/g, '')
  return <div className={`${largeText ? 'large-text ' : ''}${contrast ? 'high-contrast' : ''}`}>
    <a className="skip-link" href="#main">Pular para o conteúdo</a>
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Educação em Movimento — início">
        <span className="brand-mark">em.</span><span className="brand-name">educação<br/><i>em movimento</i></span>
      </Link>
      <button className="mobile-toggle icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}>
        {menuOpen ? <X/> : <Menu/>}
      </button>
      <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Navegação principal">
        {nav.map(([label, path]) => <NavLink key={path} to={path} className={({isActive}) => isActive ? 'active' : ''}>{label}</NavLink>)}
        <Link to="/materiais" className="nav-cta">Explorar materiais <ArrowUp size={14}/></Link>
      </nav>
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
        <Route path="*" element={<div className="container section"><p>Esta página não foi encontrada.</p><Link className="text-link" to="/">Voltar ao início <ArrowRight size={16}/></Link></div>}/>
      </Routes>
    </main>

    <footer className="footer">
      <div className="footer-top">
        <div><div className="brand footer-brand"><span className="brand-mark">em.</span><span className="brand-name">educação<br/><i>em movimento</i></span></div><p>Aprendizagem, Libras e inclusão em movimento.</p></div>
        <div className="footer-links"><span className="eyebrow">NAVEGAR</span>{nav.map(([l,p])=><Link key={p} to={p}>{l}</Link>)}</div>
        <div className="footer-links"><span className="eyebrow">ACOMPANHE</span><a href={profile.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUp size={13}/></a><Link to="/contato">Fale com a professora</Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Ana Claudia Furtado Rocha</span><span>Educação, acessibilidade e partilha.</span><Link to="/admin">Área administrativa</Link></div>
    </footer>

    <div className="access-tools" aria-label="Ferramentas de acessibilidade">
      <button className="tool-button" onClick={() => setLargeText(!largeText)} aria-pressed={largeText} title="Aumentar texto"><Type size={18}/></button>
      <button className="tool-button" onClick={() => setContrast(!contrast)} aria-pressed={contrast} title="Alto contraste"><Contrast size={18}/></button>
      <a className="tool-button" href="#main" title="Ir para o conteúdo"><Accessibility size={18}/></a>
    </div>
    <a className="whatsapp-float" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer" aria-label="Conversar pelo WhatsApp"><MessageCircle size={20}/><span>Vamos conversar</span></a>
  </div>
}
