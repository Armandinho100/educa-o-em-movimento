import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react'
import { profile } from '../content'

export default function Contact() {
  const phone = profile.whatsapp.replace(/\D/g, '')
  return <div className="container page-shell">
    <div className="page-intro">
      <span className="eyebrow">05 — CONTATO</span>
      <h1>Vamos manter<br/><em>a conversa.</em></h1>
      <p>Para conversar sobre materiais, experiências pedagógicas, projetos e possibilidades de formação.</p>
    </div>
    <div className="contact-grid">
      <a href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">
        <MessageCircle/>
        <span className="eyebrow">WHATSAPP</span>
        <h2>Fale diretamente.</h2>
        <span className="text-link">Iniciar conversa <ArrowUpRight size={16}/></span>
      </a>
      <a href={profile.instagram} target="_blank" rel="noreferrer">
        <Instagram/>
        <span className="eyebrow">INSTAGRAM</span>
        <h2>Acompanhe o trabalho.</h2>
        <span className="text-link">@ana.claudiarocha <ArrowUpRight size={16}/></span>
      </a>
    </div>
  </div>
}