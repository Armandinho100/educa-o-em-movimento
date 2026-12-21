import { Eye, Hand, Instagram, Pencil, Puzzle, School, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile, formacao } from '../content'

const beliefs = [
  { icon: Hand, title: 'Libras é uma língua', text: 'Não é um apoio para o português. É a primeira língua de muitos alunos surdos, e o ensino começa por ela.' },
  { icon: Eye, title: 'A Matemática é visual', text: 'Formas, padrões e quantidades se mostram antes de se explicar. Isso aproxima quem aprende pelo olhar.' },
  { icon: Pencil, title: 'Bom material nasce na sala de aula', text: 'Cada atividade é pensada para ser usada, testada e melhorada, não só para ser bonita.' }
]

const work = [
  { icon: School, title: 'Na sala de aula', text: 'Ensino, educação de surdos e inclusão: é da prática do dia a dia que vêm as perguntas e as ideias.' },
  { icon: Puzzle, title: 'Nos materiais', text: 'Jogos e atividades que unem Matemática e Libras, pensados para professores e alunos.' },
  { icon: Search, title: 'Na pesquisa', text: 'Estudo como a Libras e as tecnologias digitais podem apoiar o ensino de Matemática para alunos surdos, em São Luís.' }
]

const audiences = [
  { title: 'Professores', text: 'Ideias e materiais para levar à sala de aula.', to: '/atividades', cta: 'Ver as atividades' },
  { title: 'Famílias', text: 'Jogos e atividades para explorar a Matemática junto com as crianças.', to: '/atividades', cta: 'Ver as atividades' },
  { title: 'Escolas', text: 'Conversa e parcerias para tornar o ensino mais acessível.', to: '/contato', cta: 'Falar com a professora' }
]

export default function About() {
  return <div className="container">
    <section className="about-lead about-lead-top" aria-labelledby="about-headline">
      <div className="about-visual-col">
        <div className="about-visual">
          <div className="about-tiles" aria-hidden="true"/>
          <div className="about-photo">
            <span className="photo-fallback" aria-hidden="true">AC</span>
            <img src="/images/ana-claudia.jpg" alt="Retrato de Ana Claudia" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}/>
          </div>
        </div>
        <a className="about-ig-pill" href={profile.instagram} target="_blank" rel="noreferrer">
          <Instagram size={16} aria-hidden="true"/>
          <span>instagram.com/matematica_movimento</span>
        </a>
      </div>

      <div className="about-text">
        <span className="eyebrow">Sobre</span>
        <h1 id="about-headline" className="about-headline">{profile.bioHeadline}</h1>
        <p className="about-lede">{profile.bioLead}</p>
        <div className="about-blocks">
          {profile.bioParagraphs.map(p => <p className="about-block" key={p}>{p}</p>)}
        </div>
        <div className="about-cta-row">
          <a className="button button-outline about-ig-btn" href={profile.instagram} target="_blank" rel="noreferrer">
            <Instagram size={18} aria-hidden="true"/> Acompanhe no Instagram {profile.instagramHandle}
          </a>
        </div>
      </div>
    </section>

    <section className="about-section" aria-labelledby="beliefs-title">
      <div className="section-heading"><h2 id="beliefs-title">Em que eu acredito</h2></div>
      <div className="about-cards">
        {beliefs.map((b, i) => <article className={`about-card about-card-${i + 1}`} key={b.title}>
          <span className="about-ico" aria-hidden="true"><b.icon size={24}/></span>
          <h3>{b.title}</h3>
          <p>{b.text}</p>
        </article>)}
      </div>
    </section>

    <section className="about-section" aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">Como eu trabalho</h2></div>
      <div className="about-cards">
        {work.map(w => <article className="about-card about-card-plain" key={w.title}>
          <span className="about-ico" aria-hidden="true"><w.icon size={24}/></span>
          <h3>{w.title}</h3>
          <p>{w.text}</p>
        </article>)}
      </div>
    </section>

    <section className="about-azulejo" aria-labelledby="tiles-title">
      <div className="about-swatch" aria-hidden="true"/>
      <div className="about-azulejo-text">
        <h2 id="tiles-title">Por que azulejos?</h2>
        <p>Os azulejos de São Luís cobrem fachadas inteiras com simetria, repetição e rotação. É Matemática que já mora na cidade, e a marca deste espaço existe para lembrar isso.</p>
      </div>
    </section>

    <section className="about-section" aria-labelledby="who-title">
      <div className="section-heading"><h2 id="who-title">Para quem é este espaço</h2></div>
      <div className="audience-list">
        {audiences.map(a => <div className="audience" key={a.title}>
          <h3>{a.title}</h3>
          <p>{a.text}</p>
          <Link className="text-link" to={a.to}>{a.cta}</Link>
        </div>)}
      </div>
    </section>

    <section className="about-section about-section-last">
      <details className="formacao">
        <summary>
          <span className="formacao-label">Formação</span>
          <span className="formacao-toggle">
            <span className="f-hint f-show">Ver</span><span className="f-hint f-hide">Ocultar</span>
            <span className="f-dots" aria-hidden="true"><i/><i/><i/></span>
          </span>
        </summary>
        <ul className="formacao-list">
          {formacao.map(f => <li key={f.title}>
            <span className="f-title">{f.title}<small>{f.where}</small></span>
            <span className="f-leader" aria-hidden="true"/>
            <span className="f-year">{f.year}</span>
          </li>)}
        </ul>
      </details>
    </section>
  </div>
}
