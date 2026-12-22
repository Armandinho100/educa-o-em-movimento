import { ArrowUpRight, Instagram } from 'lucide-react'
import { profile } from '../content'

export default function Contact() {
  return <div className="container">
    <div className="page-head">
      <h1>Vamos conversar</h1>
      <p>Para falar sobre materiais, experiências pedagógicas, projetos e possibilidades de formação, envie uma mensagem pelo Instagram.</p>
    </div>
    <div className="contact-grid contact-grid-single">
      <a className="contact-card contact-instagram" href={profile.instagram} target="_blank" rel="noreferrer">
        <Instagram size={32}/>
        <h2>Instagram</h2>
        <p>Acompanhe atividades, bastidores e novidades do trabalho — ou envie uma mensagem direta por lá.</p>
        <span className="contact-go">{profile.instagramHandle} <ArrowUpRight size={18}/></span>
      </a>
    </div>
  </div>
}
