import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function Games() {
  return <div className="container page-shell"><div className="page-intro"><span className="eyebrow">02 — JOGOS E EXPERIÊNCIAS</span><h1>Aprender também<br/>é <em>experimentar.</em></h1><p>Atividades digitais para explorar conceitos, praticar habilidades e descobrir outras formas de aprender.</p></div>
    <div className="listing-row"><div className="listing-number">01</div><div className="listing-main"><span className="eyebrow">MATEMÁTICA · ADIÇÃO</span><h2>Jardim das Adições</h2><p>Uma atividade baseada na folha pedagógica enviada: resolver operações e relacionar os resultados às cores indicadas na legenda.</p><Link to="/jogos/jardim-das-adicoes" className="text-link">Abrir atividade <ArrowRight size={16}/></Link></div><div className="listing-aside"><span>DISPONÍVEL</span><strong>01</strong></div></div>
    <div className="future-note"><span>EM DESENVOLVIMENTO</span><h3>Novas experiências serão adicionadas.</h3><p>Jogos de vocabulário em Libras, leitura, escrita e outros conteúdos serão publicados conforme a validação pedagógica da professora.</p></div>
  </div>
}
