import { ArrowUpRight, BookOpen, FileText, Gamepad2, GraduationCap, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'

const swatches: [string, string][] = [
  ['#8b5a35', 'Menor que 500'],
  ['#c94743', 'Igual a 500'],
  ['#743b42', 'Igual a 600'],
  ['#e58a35', 'Maior que 600']
]

export default function Home() {
  return <>
    <section className="container hero">
      <div className="hero-copy">
        <h1>Aprender é abrir caminhos para todos.</h1>
        <p className="hero-intro">Jogos, materiais e reflexões sobre educação inclusiva, Libras e educação de surdos, criados pela professora Ana Claudia Furtado Rocha.</p>
        <div className="hero-actions">
          <Link to="/sobre" className="button button-primary">Conhecer a professora</Link>
          <Link to="/jogos/jardim-das-adicoes" className="button button-outline">Jogar o Jardim das Adições</Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-tiles" aria-hidden="true"/>
        <div className="hero-photo">
          <span className="photo-fallback" aria-hidden="true">AC</span>
          <img src="/images/ana-claudia.jpg" alt="Retrato de Ana Claudia Furtado Rocha, professora" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}/>
        </div>
        <div className="hero-chip hero-chip-a"><GraduationCap size={18}/> Mestre em Educação Inclusiva</div>
        <div className="hero-chip hero-chip-b"><MapPin size={18}/> São Luís, Maranhão</div>
      </div>
    </section>

    <div className="tile-strip" aria-hidden="true"/>

    <section className="section container">
      <SectionHeading title="Um espaço para ensinar e aprender de outras formas" description="A experiência da sala de aula se encontra com a pesquisa e com os recursos digitais."/>
      <div className="bento">
        <Link to="/jogos" className="bento-card bento-games">
          <Gamepad2 size={32}/>
          <div>
            <h3>Jogos e atividades interativas</h3>
            <p>Atividades digitais para praticar matemática e outros conteúdos, com dicas e retorno na hora.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={22}/></span>
          <span className="card-label">Ver os jogos</span>
        </Link>
        <Link to="/materiais" className="bento-card bento-materials">
          <FileText size={28}/>
          <div>
            <h3>Materiais pedagógicos</h3>
            <p>Recursos para apoiar quem ensina e quem aprende, com versões gratuitas.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={20}/></span>
          <span className="card-label">Ver os materiais</span>
        </Link>
        <Link to="/novidades" className="bento-card bento-journal">
          <BookOpen size={28}/>
          <div>
            <h3>Caderno de novidades</h3>
            <p>Reflexões, projetos e experiências da sala de aula.</p>
          </div>
          <span className="card-go" aria-hidden="true"><ArrowUpRight size={20}/></span>
          <span className="card-label">Ler o caderno</span>
        </Link>
      </div>
    </section>

    <section className="quote-band">
      <div className="container quote-inner">
        <blockquote>“Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem.”</blockquote>
        <div className="quote-foot">
          <p><strong>Ana Claudia Furtado Rocha</strong><br/>Pedagoga, licenciada em Letras-Libras e Matemática</p>
          <Link to="/sobre" className="button button-saffron">Ler a trajetória</Link>
        </div>
      </div>
    </section>

    <section className="section container teaser">
      <div className="teaser-copy">
        <h2>Comece pelo Jardim das Adições</h2>
        <p>Resolva cada soma e escolha a categoria de cor que corresponde ao resultado. A atividade funciona no celular e no computador, e cada operação tem uma dica.</p>
        <Link className="button button-primary" to="/jogos/jardim-das-adicoes">Jogar agora</Link>
      </div>
      <div className="teaser-card" aria-hidden="true">
        <div className="teaser-equation">250 + 350</div>
        <div className="swatch-grid">
          {swatches.map(([color, label]) => <div className="swatch" key={label}><i style={{ background: color }}/>{label}</div>)}
        </div>
      </div>
    </section>
  </>
}
