import { ArrowDown, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../content'

export default function Home() {
  return <>
    <section className="hero container">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line"/> EDUCAÇÃO · LIBRAS · INCLUSÃO</p>
        <h1>Aprender é abrir<br/>caminhos <em>para todos.</em></h1>
        <p className="hero-intro">Um espaço de troca, pesquisa e experiências de aprendizagem construído a partir da educação inclusiva e da educação de surdos.</p>
        <div className="hero-actions"><Link to="/sobre" className="button button-dark">Conheça a professora <ArrowRight size={17}/></Link><Link to="/jogos" className="button button-text">Explorar experiências <ArrowDown size={16}/></Link></div>
        <div className="hero-note"><span className="note-dot"/> UM ESPAÇO DE ANA CLAUDIA FURTADO ROCHA</div>
      </div>
      <div className="hero-visual">
        <div className="portrait-frame">
          <img src="/images/ana-claudia.jpg" alt="Retrato profissional de Ana Claudia Furtado Rocha" onError={e => { (e.currentTarget as HTMLImageElement).style.display='none' }}/>
          <div className="portrait-placeholder"><span>AC</span><small>Retrato da professora</small><small>Adicionar imagem em public/images/ana-claudia.jpg</small></div>
        </div>
        <div className="portrait-caption"><span>01 / 06</span><span>Ensino que acolhe<br/>e transforma.</span></div>
        <div className="vertical-note">EDUCAÇÃO EM MOVIMENTO · SÃO LUÍS, MA</div>
      </div>
      <a href="#manifesto" className="scroll-cue"><span>ROLE PARA DESCOBRIR</span><ArrowDown size={15}/></a>
    </section>

    <section id="manifesto" className="manifesto-section">
      <div className="container manifesto-grid">
        <div className="manifesto-label">UMA IDEIA QUE NOS MOVE <span>01</span></div>
        <p>O conhecimento ganha força quando encontra <em>diferentes formas</em> de ser vivido, compreendido e compartilhado.</p>
      </div>
    </section>

    <section className="section container">
      <SectionHeading index="02" kicker="O ESPAÇO" title="Educação que se compartilha." description="Aqui, a experiência da sala de aula encontra a pesquisa, os recursos digitais e novas possibilidades de aprender."/>
      <div className="feature-grid">
        <Link to="/jogos" className="feature feature-large"><span className="feature-number">01 / EXPERIÊNCIAS</span><div><span className="feature-icon">↗</span><h3>Jogos e<br/>aprendizagens</h3><p>Atividades interativas pensadas para explorar, experimentar e aprender.</p></div><span className="feature-bottom">EXPLORAR JOGOS <ArrowRight size={15}/></span></Link>
        <Link to="/materiais" className="feature feature-light"><span className="feature-number">02 / RECURSOS</span><div><span className="feature-icon">＋</span><h3>Materiais<br/>pedagógicos</h3><p>Propostas e recursos para apoiar o cotidiano de quem ensina e aprende.</p></div><span className="feature-bottom">VER MATERIAIS <ArrowRight size={15}/></span></Link>
        <Link to="/novidades" className="feature feature-paper"><span className="feature-number">03 / CADERNO</span><div><span className="feature-icon">✳</span><h3>Ideias em<br/>movimento</h3><p>Reflexões, projetos, experiências e novidades da professora.</p></div><span className="feature-bottom">LER CADERNO <ArrowRight size={15}/></span></Link>
      </div>
    </section>

    <section className="quote-section">
      <div className="container quote-grid"><span className="eyebrow">A PROFESSORA</span><blockquote>“Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem.”</blockquote><Link to="/sobre" className="text-link">Leia sobre minha trajetória <ArrowRight size={16}/></Link></div>
    </section>

    <section className="section container">
      <SectionHeading index="04" kicker="PRIMEIRA EXPERIÊNCIA" title="Um jardim de possibilidades." description="A atividade de adição enviada pela professora ganha uma versão digital, com desafios, orientação e retorno visual." link="/jogos/jardim-das-adicoes" linkLabel="Experimentar o jogo"/>
      <div className="game-teaser"><div className="game-art"><div className="sun-shape"/><div className="flower-shape">✿</div><span>MATEMÁTICA · ADIÇÃO</span></div><div className="game-teaser-copy"><span className="eyebrow">JOGO 001</span><h3>Jardim das<br/><em>Adições</em></h3><p>Resolva as operações e descubra a cor correspondente a cada resultado. Uma atividade inspirada no material pedagógico original.</p><Link className="button button-dark" to="/jogos/jardim-das-adicoes">Começar atividade <ArrowRight size={16}/></Link></div></div>
    </section>
  </>
}
