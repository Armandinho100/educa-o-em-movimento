import { BookOpen, Instagram } from 'lucide-react'
import { profile } from '../content'

export default function Journal() {
  return <div className="container">
    <div className="page-head">
      <h1>Caderno de novidades</h1>
      <p>Um espaço para registrar experiências, projetos, reflexões e notícias da educação inclusiva.</p>
    </div>
    <div className="empty-state">
      <BookOpen size={34}/>
      <h2>A primeira publicação está a caminho</h2>
      <p>Enquanto isso, acompanhe o trabalho da professora pelo Instagram.</p>
      <a className="button button-primary" href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Abrir o Instagram</a>
    </div>
  </div>
}
