import { ArrowUpRight } from 'lucide-react'
import { profile, education, facts } from '../content'

export default function About() {
  return <div className="container page-shell">
    <div className="page-intro"><span className="eyebrow">01 — SOBRE A PROFESSORA</span><h1>Uma trajetória feita<br/>de <em>aprendizagem.</em></h1><p>Educação, experiência e compromisso com diferentes caminhos para ensinar e aprender.</p></div>
    <div className="about-lead"><div className="about-photo"><img src="/images/ana-claudia.jpg" alt="Ana Claudia Furtado Rocha" onError={e => {(e.currentTarget as HTMLImageElement).style.display='none'}}/><span>Adicionar retrato autorizado</span></div><div className="about-text"><span className="eyebrow">UM POUCO SOBRE MIM</span><h2>Olá, sou Ana Claudia.</h2><p>{profile.bio}</p><p className="about-signature">Ana Claudia Furtado Rocha</p></div></div>
    <section className="section">
      <div className="section-heading"><div className="section-index">02 — FORMAÇÃO</div><div className="section-heading-main"><h2>Conhecimento em construção.</h2><p>Formação acadêmica registrada no Currículo Lattes, atualizado em 19 de dezembro de 2026.</p></div></div>
      <div className="timeline">{education.map((item,i)=><div className="timeline-item" key={item.title}><span>{item.year}</span><div><h3>{item.title}</h3><p>{item.institution}</p></div><span className="timeline-no">0{i+1}</span></div>)}</div>
    </section>
    <section className="facts-band"><div className="eyebrow">PERCURSO ACADÊMICO</div><div className="facts-grid">{facts.map(f=><div key={f.label}><strong>{f.number}</strong><span>{f.label}</span></div>)}</div><small>Indicadores extraídos dos registros do Currículo Lattes. Não representam avaliação de qualidade.</small></section>
    <section className="section research-block"><span className="eyebrow">PESQUISA</span><h2>Matemática, Libras e tecnologias digitais na educação de surdos.</h2><p>{profile.research}</p><p>O tema conecta a formação acadêmica da professora a uma questão presente em sua atuação educacional: ampliar possibilidades de aprendizagem por meio de recursos, linguagens e estratégias inclusivas.</p><a className="text-link" href="https://lattes.cnpq.br/5842005512482286" target="_blank" rel="noreferrer">Consultar Currículo Lattes <ArrowUpRight size={16}/></a></section>
  </div>
}
