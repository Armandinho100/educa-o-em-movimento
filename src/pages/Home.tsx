import { ArrowUpRight, BookOpen, GraduationCap, Instagram, MapPin, Puzzle } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../content'

export default function Home() {
  return <>
    <section className="container hero">
      <div className="hero-copy">
        <h1>Aprender é abrir caminhos para todos.</h1>
        <p className="hero-intro">Jogos, materiais e reflexões sobre Matemática, Libras e educação de surdos, criados pela professora Ana Claudia.</p>
        <div className="hero-actions">
          <Link to="/sobre" className="button button-primary">Conhecer a professora</Link>
          <Link to="/atividades" className="button button-outline">Ver as atividades</Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-tiles" aria-hidden="true"/>
        <div className="hero-photo">
          <span className="photo-fallback" aria-hidden="true">AC</span>
          <img src="/images/ana-claudia.jpg" alt="Retrato de Ana Claudia, professora" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}/>
        </div>
        <div className="hero-chip hero-chip-a"><GraduationCap size={18}/> Mestre em Educação Inclusiva</div>
        <div className="hero-chip hero-chip-b"><MapPin size={18}/> São Luís, Maranhão</div>
      </div>
    </section>

    <div className="tile-strip" aria-hidden="true"/>

    <section className="section container">
      <SectionHeading title="Um espaço para ensinar e aprender de outras formas" description="A experiência da sala de aula se encontra com a pesquisa e com os recursos digitais."/>
      <div className="bento">
        <Link to="/atividades" className="bento-card bento-games">
          <Puzzle size={32}/>
          <div>
            <h3>Atividades e materiais</h3>
            <p>Jogos e recursos para apoiar quem ensina e quem aprende. As primeiras atividades estão em preparação.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={22}/></span>
          <span className="card-label">Ver as atividades</span>
        </Link>
        <Link to="/novidades" className="bento-card bento-materials">
          <BookOpen size={28}/>
          <div>
            <h3>Caderno de novidades</h3>
            <p>Reflexões, projetos e experiências da sala de aula.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={20}/></span>
          <span className="card-label">Ler o caderno</span>
        </Link>
        <a href={profile.instagram} target="_blank" rel="noreferrer" className="bento-card bento-journal">
          <Instagram size={28}/>
          <div>
            <h3>Acompanhe no Instagram</h3>
            <p>Bastidores e novidades do trabalho no dia a dia.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={20}/></span>
          <span className="card-label">@ana.claudiarocha</span>
        </a>
      </div>
    </section>

    <section className="quote-band">
      <div className="container quote-inner">
        <blockquote>“Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem.”</blockquote>
        <div className="quote-foot">
          <p><strong>Ana Claudia</strong><br/>Pedagoga, licenciada em Letras-Libras e Matemática</p>
          <Link to="/sobre" className="button button-saffron">Ler a trajetória</Link>
        </div>
      </div>
    </section>
  </>
}
