import { Link } from 'react-router-dom'

export default function Games() {
  return <div className="container">
    <div className="page-head">
      <h1>Jogos e experiências</h1>
      <p>Atividades digitais para explorar conceitos, praticar habilidades e descobrir outras formas de aprender.</p>
    </div>

    <Link to="/jogos/jardim-das-adicoes" className="game-row">
      <div className="game-row-art" aria-hidden="true"><span>250 + 350</span></div>
      <div className="game-row-body">
        <span className="tag">Matemática · adição</span>
        <h2>Jardim das Adições</h2>
        <p>Resolva as operações e relacione cada resultado à cor da legenda. Tem dica em cada passo e conferência no final.</p>
        <span className="button button-primary">Abrir a atividade</span>
      </div>
    </Link>

    <div className="soon-note">
      <h3>Mais atividades a caminho</h3>
      <p>Vocabulário em Libras, leitura e escrita entram aqui conforme a professora validar cada atividade.</p>
    </div>
  </div>
}
