import { ArrowUpRight, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { initialMaterials } from '../content'

export default function Materials() {
  return <div className="container">
    <div className="page-head">
      <h1>Materiais pedagógicos</h1>
      <p>Recursos criados para apoiar práticas de ensino e aprendizagem, com versões gratuitas e, no futuro, materiais completos.</p>
    </div>

    <div className="material-list">
      {initialMaterials.map(m => <article className="material-row" key={m.title}>
        <span className="material-icon" aria-hidden="true"><FileText size={26}/></span>
        <div className="material-body">
          <span className="tag">{m.category} · {m.free ? 'Gratuito' : 'Pago'}</span>
          <h2>{m.title}</h2>
          <p>{m.description}</p>
        </div>
        <Link className="material-action" to="/jogos/jardim-das-adicoes" aria-label={`Abrir ${m.title}`}><ArrowUpRight size={22}/></Link>
      </article>)}
    </div>

    <div className="soon-note">
      <h3>Novos materiais em preparação</h3>
      <p>Novas atividades e materiais completos serão publicados aqui em breve.</p>
    </div>
  </div>
}
