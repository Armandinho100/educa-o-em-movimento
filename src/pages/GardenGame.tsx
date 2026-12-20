import { useMemo, useState } from 'react'
import { ArrowLeft, CheckCircle2, RotateCcw, Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'

const expressions = ['250 + 350', '250 + 250', '149 + 351', '350 + 350', '420 + 180', '274 + 326', '89 + 411', '488 + 112', '170 + 180', '530 + 70', '340 + 140', '123 + 307', '478 + 122', '250 + 240', '255 + 345']
const problems = expressions.map((expression, i) => {
  const [a, b] = expression.split(' + ').map(Number)
  return { id: i + 1, expression, answer: a + b }
})
const categories = [
  { id: 'brown', label: 'Menor que 500', short: '< 500', color: '#8b5a35', test: (n: number) => n < 500 },
  { id: 'red', label: 'Igual a 500', short: '= 500', color: '#c94743', test: (n: number) => n === 500 },
  { id: 'wine', label: 'Igual a 600', short: '= 600', color: '#743b42', test: (n: number) => n === 600 },
  { id: 'orange', label: 'Maior que 600', short: '> 600', color: '#e58a35', test: (n: number) => n > 600 }
]
function categoryFor(n: number) { return categories.find(c => c.test(n))?.id ?? 'undefined' }

export default function GardenGame() {
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [checked, setChecked] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [showSteps, setShowSteps] = useState<number | null>(null)
  const items = useMemo(() => problems, [])
  const complete = items.every(p => answers[p.id])
  const correct = items.filter(p => answers[p.id] === categoryFor(p.answer)).length

  return <div className="container game-page">
    <Link to="/jogos" className="back-link"><ArrowLeft size={18}/> Todos os jogos</Link>
    <div className="page-head game-head">
      <span className="tag">Matemática · adição</span>
      <h1>Jardim das Adições</h1>
      <p>Resolva cada operação e escolha a categoria de cor que representa o resultado. Use a dica sempre que precisar.</p>
    </div>

    <div className="game-instructions">
      <p><strong>Como jogar:</strong> leia a operação, calcule a soma, escolha a categoria correspondente e confira suas respostas no final.</p>
      <button className="button button-outline" onClick={() => setShowHint(!showHint)} aria-expanded={showHint}><Lightbulb size={18}/> {showHint ? 'Ocultar dica' : 'Ver dica'}</button>
    </div>
    {showHint && <div className="hint-box" role="note">Some os dois números primeiro. Depois compare o resultado com a legenda. A cor ajuda a lembrar, mas leia sempre o nome da categoria.</div>}

    <ul className="legend">
      {categories.map(c => <li className="legend-item" key={c.id}><span className="legend-dot" style={{ background: c.color }}/><span><strong>{c.label}</strong></span></li>)}
    </ul>

    <div className="game-toolbar">
      <strong>{Object.keys(answers).length} de {items.length} respondidas</strong>
      <button className="button button-text" onClick={() => { setAnswers({}); setChecked(false); setShowSteps(null) }}><RotateCcw size={16}/> Reiniciar</button>
    </div>

    <div className="problem-grid">
      {items.map(p => {
        const isRight = answers[p.id] === categoryFor(p.answer)
        return <article className={`problem-card${checked ? (isRight ? ' is-correct' : ' is-wrong') : ''}`} key={p.id}>
          <div className="problem-top">
            <span>Operação {p.id}</span>
            {checked && (isRight ? <CheckCircle2 className="correct-icon" aria-label="Resposta correta"/> : <span className="wrong-icon" aria-label="Resposta para revisar">!</span>)}
          </div>
          <strong className="equation">{p.expression}</strong>
          <div className="color-options" role="group" aria-label={`Categoria para ${p.expression}`}>
            {categories.map(c => <button key={c.id} aria-pressed={answers[p.id] === c.id} aria-label={c.label} title={c.label} className={`color-choice${answers[p.id] === c.id ? ' selected' : ''}`} style={{ '--choice': c.color } as React.CSSProperties} onClick={() => { setAnswers(a => ({ ...a, [p.id]: c.id })); setChecked(false) }}>
              <span className="dot"/><span className="short">{c.short}</span>
            </button>)}
          </div>
          <div className="problem-bottom">
            <span>{answers[p.id] ? categories.find(c => c.id === answers[p.id])?.label : 'Escolha uma categoria'}</span>
            <button onClick={() => setShowSteps(showSteps === p.id ? null : p.id)}>{showSteps === p.id ? 'Fechar' : 'Ver cálculo'}</button>
          </div>
          {showSteps === p.id && <div className="calculation">{p.expression} = <strong>{p.answer}</strong></div>}
          {checked && !isRight && <p className="feedback">Revise a soma e compare com a legenda. Você consegue!</p>}
        </article>
      })}
    </div>

    <div className="game-submit">
      <p>{complete ? 'Todas as operações foram respondidas. Confira seu resultado.' : 'Responda a todas as operações para conferir seu resultado.'}</p>
      <button className="button button-primary" disabled={!complete} onClick={() => setChecked(true)}><CheckCircle2 size={18}/> Conferir respostas</button>
    </div>

    {checked && <div className="result-panel" role="status">
      <strong>{correct} de {items.length}</strong>
      <p>{correct === items.length ? 'Muito bem! Você concluiu todas as operações corretamente.' : 'Você concluiu a atividade. Revise as operações marcadas e tente novamente.'}</p>
    </div>}

    <p className="source-note">Atividade adaptada de material pedagógico da professora Ana Claudia Furtado Rocha.</p>
  </div>
}
