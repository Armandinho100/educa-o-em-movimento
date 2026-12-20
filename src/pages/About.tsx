import { ArrowUpRight } from 'lucide-react'
import { profile, education, facts } from '../content'

export default function About() {
  return <div className="container">
    <header className="about-hero">
      <span className="eyebrow">Sobre</span>
      <h1>Uma trajetória feita de aprendizagem</h1>
      <p>Educação, experiência e compromisso com diferentes caminhos para ensinar e aprender.</p>
    </header>

    <section className="about-lead" aria-labelledby="about-greeting">
      <div className="about-visual">
        <div className="about-tiles" aria-hidden="true"/>
        <div className="about-photo">
          <span className="photo-fallback" aria-hidden="true">AC</span>
          <img src="/images/ana-claudia.jpg" alt="Retrato de Ana Claudia" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}/>
        </div>
      </div>
      <div className="about-text">
        <h2 id="about-greeting" className="about-greeting">Olá, sou Ana Claudia.</h2>
        <p className="about-lede">{profile.bioLead}</p>
        <div className="about-blocks">
          {profile.bioParagraphs.map(p => <p className="about-block" key={p}>{p}</p>)}
        </div>
        <blockquote className="about-quote">{profile.bioQuote}</blockquote>
      </div>
    </section>

    <section className="section-tight">
      <div className="section-heading">
        <h2>Formação acadêmica</h2>
        <p>Registrada no Currículo Lattes, atualizado em 19 de dezembro de 2026.</p>
      </div>
      <ol className="timeline">
        {education.map(item => <li className="timeline-item" key={item.title}>
          <span className="timeline-year">{item.year}</span>
          <h3>{item.title}</h3>
          <p>{item.institution}</p>
        </li>)}
      </ol>
    </section>

    <section className="section-tight">
      <div className="section-heading">
        <h2>Percurso em números</h2>
        <p>Indicadores extraídos dos registros do Currículo Lattes. Não representam avaliação de qualidade.</p>
      </div>
      <dl className="facts">
        {facts.map(f => <div className="fact" key={f.label}><dt>{f.label}</dt><dd>{f.number}</dd></div>)}
      </dl>
    </section>

    <section className="research">
      <h2>Matemática, Libras e tecnologias digitais na educação de surdos</h2>
      <p>O tema conecta a formação da professora a uma questão presente em sua atuação: ampliar as possibilidades de aprendizagem por meio de recursos, linguagens e estratégias inclusivas.</p>
      <a className="button button-saffron" href="https://lattes.cnpq.br/5842005512482286" target="_blank" rel="noreferrer">Consultar o Currículo Lattes <ArrowUpRight size={18}/></a>
    </section>
  </div>
}
