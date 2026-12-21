import { FileText, Instagram, Puzzle } from 'lucide-react'
import { initialMaterials, profile } from '../content'

export default function Activities() {
  return <div className="container">
    <div className="page-head">
      <h1>Atividades e materiais</h1>
      <p>Jogos e recursos para apoiar quem ensina e quem aprende, com versões gratuitas e, no futuro, materiais completos.</p>
    </div>

    {initialMaterials.length > 0 && <div className="material-list">
      {initialMaterials.map(m => <article className="material-row material-row-static" key={m.title}>
        <span className="material-icon" aria-hidden="true"><FileText size={26}/></span>
        <div className="material-body">
          <span className="tag">{m.category} · {m.free ? 'Gratuito' : 'Pago'}</span>
          <h2>{m.title}</h2>
          <p>{m.description}</p>
        </div>
      </article>)}
    </div>}

    <div className="empty-state">
      <Puzzle size={34}/>
      <h2>As primeiras atividades estão em preparação</h2>
      <p>Cada jogo e cada material será publicado aqui somente depois de pensado, testado e revisado com cuidado. Enquanto isso, acompanhe as novidades pelo Instagram.</p>
      <a className="button button-primary" href={profile.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Abrir o Instagram</a>
    </div>
  </div>
}
