import { Gamepad2 } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Games() {
  return <div className="container">
    <div className="page-head">
      <h1>Jogos e experiências</h1>
      <p>Atividades digitais para explorar conceitos, praticar habilidades e descobrir outras formas de aprender.</p>
    </div>
    <div className="empty-state">
      <Gamepad2 size={34}/>
      <h2>Novas atividades em preparação</h2>
      <p>Cada jogo será publicado aqui somente depois de pensado, testado e aprovado com cuidado.</p>
      <Link className="button button-primary" to="/sobre">Conhecer a professora</Link>
    </div>
  </div>
}
