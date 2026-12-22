import { ArrowUpRight, Hand, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { ChatIllustration, NotebookIllustration, PlusMark, ShapesIllustration } from '../components/Illustrations'
import { profile } from '../content'

export default function Home() {
  return <>
    <section className="hero-band">
      <PlusMark className="deco deco-plus-a"/>
      <PlusMark className="deco deco-plus-b"/>
      <span className="deco deco-dot deco-dot-a" aria-hidden="true"/>
      <span className="deco deco-dot deco-dot-b" aria-hidden="true"/>
      <div className="container hero">
        <div className="hero-copy">
          <h1>Recursos digitais para ensinar Matemática a estudantes surdos</h1>
          <p className="hero-intro">Jogos, materiais e reflexões que unem Matemática e Libras, criados pela professora Ana Claudia, em São Luís.</p>
          <div className="hero-actions">
            <Link to="/atividades" className="button button-saffron">Explorar materiais</Link>
            <Link to="/sobre" className="hero-link">Conhecer a professora <ArrowUpRight size={18} aria-hidden="true"/></Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo">
            <span className="photo-fallback" aria-hidden="true">AC</span>
            <img src="/images/ana-claudia.jpg" alt="Retrato de Ana Claudia, professora" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}/>
          </div>
          <div className="hero-chip hero-chip-a"><Hand size={18} aria-hidden="true"/> Matemática e Libras</div>
          <div className="hero-chip hero-chip-b"><MapPin size={18} aria-hidden="true"/> São Luís, Maranhão</div>
        </div>
      </div>
    </section>

    <section className="section container">
      <SectionHeading title="Um espaço para ensinar e aprender de outras formas" description="A experiência da sala de aula se encontra com a pesquisa e com os recursos digitais."/>
      <div className="bento">
        <Link to="/atividades" className="bento-card bento-games">
          <span className="card-art"><ShapesIllustration/></span>
          <div>
            <h3>Atividades e materiais</h3>
            <p>Jogos e recursos para apoiar quem ensina e quem aprende. As primeiras atividades estão em preparação.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={22}/></span>
          <span className="card-label">Ver as atividades</span>
        </Link>
        <Link to="/novidades" className="bento-card bento-materials">
          <span className="card-art"><NotebookIllustration/></span>
          <div>
            <h3>Caderno de novidades</h3>
            <p>Reflexões, projetos e experiências da sala de aula.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={20}/></span>
          <span className="card-label">Ler o caderno</span>
        </Link>
        <a href={profile.instagram} target="_blank" rel="noreferrer" className="bento-card bento-journal">
          <span className="card-art"><ChatIllustration/></span>
          <div>
            <h3>Acompanhe no Instagram</h3>
            <p>Bastidores e novidades do trabalho no dia a dia.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={20}/></span>
          <span className="card-label">{profile.instagramHandle}</span>
        </a>
      </div>
    </section>

    <div className="tile-strip" aria-hidden="true"/>

    <section className="quote-band">
      <PlusMark className="deco deco-plus-c"/>
      <span className="deco deco-dot deco-dot-c" aria-hidden="true"/>
      <span className="deco deco-dot deco-dot-d" aria-hidden="true"/>
      <div className="container quote-inner">
        <blockquote>“Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem.”</blockquote>
        <div className="quote-foot">
          <p><strong>Ana Claudia</strong><br/>Professora · Educação inclusiva</p>
          <Link to="/sobre" className="button button-primary">Ler a trajetória</Link>
        </div>
      </div>
    </section>
  </>
}
