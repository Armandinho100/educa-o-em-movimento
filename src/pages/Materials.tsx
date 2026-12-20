import { ArrowUpRight, LockKeyhole } from 'lucide-react'
import { Link } from 'react-router-dom'
import { initialMaterials } from '../content'

export default function Materials() {
  return <div className="container page-shell">
    <div className="page-intro">
      <span className="eyebrow">03 — MATERIAIS PEDAGÓGICOS</span>
      <h1>Recursos para<br/><em>compartilhar.</em></h1>
      <p>Materiais criados para apoiar práticas de ensino e aprendizagem, com versões gratuitas e, no futuro, materiais completos.</p>
    </div>
    <div className="materials-toolbar"><span>CATÁLOGO INICIAL</span><span>GRATUITOS E PAGOS</span></div>
    {initialMaterials.map((m, i) => <article className="material-row" key={m.title}>
      <span className="material-no">0{i + 1}</span>
      <div>
        <span className="eyebrow">{m.category} · {m.free ? 'ACESSO GRATUITO' : 'MATERIAL PAGO'}</span>
        <h2>{m.title}</h2>
        <p>{m.description}</p>
      </div>
      <Link className="material-action" to="/jogos/jardim-das-adicoes" aria-label={`Abrir ${m.title}`}><ArrowUpRight size={18}/></Link>
    </article>)}
    <div className="future-note">
      <LockKeyhole size={20}/>
      <div>
        <h3>Novos materiais em preparação</h3>
        <p>Novas atividades e materiais completos serão publicados aqui em breve.</p>
      </div>
    </div>
  </div>
}