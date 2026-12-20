import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react'
import { profile } from '../content'

export default function Contact() {
  const phone = profile.whatsapp.replace(/\D/g, '')
  return <div className="container">
    <div className="page-head">
      <h1>Vamos conversar</h1>
      <p>Para falar sobre materiais, experiências pedagógicas, projetos e possibilidades de formação.</p>
    </div>
    <div className="contact-grid">
      <a className="contact-card contact-whatsapp" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">
        <MessageCircle size={32}/>
        <h2>WhatsApp</h2>
        <p>Envie uma mensagem e a professora responde assim que possível.</p>
        <span className="contact-go">Iniciar conversa <ArrowUpRight size={18}/></span>
      </a>
      <a className="contact-card contact-instagram" href={profile.instagram} target="_blank" rel="noreferrer">
        <Instagram size={32}/>
        <h2>Instagram</h2>
        <p>Acompanhe atividades, bastidores e novidades do trabalho.</p>
        <span className="contact-go">@ana.claudiarocha <ArrowUpRight size={18}/></span>
      </a>
    </div>
  </div>
}
