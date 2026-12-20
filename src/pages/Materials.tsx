import { Download, LockKeyhole } from 'lucide-react'
import { initialMaterials } from '../content'
export default function Materials(){
 return <div className="container page-shell"><div className="page-intro"><span className="eyebrow">03 — MATERIAIS PEDAGÓGICOS</span><h1>Recursos para<br/><em>compartilhar.</em></h1><p>Materiais criados para apoiar práticas de ensino e aprendizagem. Conteúdos serão publicados após organização e aprovação da professora.</p></div>
 <div className="materials-toolbar"><span>CATÁLOGO INICIAL</span><span>GRATUITOS E PAGOS</span></div>
 {initialMaterials.map((m,i)=><article className="material-row" key={m.title}><span className="material-no">0{i+1}</span><div><span className="eyebrow">{m.category} · {m.free?'ACESSO GRATUITO':'MATERIAL PAGO'}</span><h2>{m.title}</h2><p>{m.description}</p></div><span className="material-action"><Download size={18}/></span></article>)}
 <div className="future-note"><LockKeyhole size={20}/><div><h3>Novos materiais em preparação</h3><p>Amostras, arquivos completos, valores e formas de pagamento serão exibidos quando a professora definir o catálogo comercial.</p></div></div>
 </div>
}
