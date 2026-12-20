import { useMemo, useState } from 'react'
import { ArrowLeft, CheckCircle2, RotateCcw, Lightbulb } from 'lucide-react'
import { Link } from 'react-router-dom'

const problems = [250+350,250+250,149+351,350+350,420+180,274+326,89+411,488+112,170+180,530+70,340+140,123+307,478+122,250+240,255+345].map((answer,i)=>{
  const expressions = ['250 + 350','250 + 250','149 + 351','350 + 350','420 + 180','274 + 326','89 + 411','488 + 112','170 + 180','530 + 70','340 + 140','123 + 307','478 + 122','250 + 240','255 + 345']
  return {id:i+1, expression:expressions[i], answer}
})
const categories = [
  {id:'brown',label:'Menor que 500',color:'#8b5a35',test:(n:number)=>n<500},
  {id:'red',label:'Igual a 500',color:'#c94743',test:(n:number)=>n===500},
  {id:'wine',label:'Igual a 600',color:'#743b42',test:(n:number)=>n===600},
  {id:'orange',label:'Maior que 600',color:'#e58a35',test:(n:number)=>n>600}
]
function categoryFor(n:number){return categories.find(c=>c.test(n))?.id ?? 'undefined'}
export default function GardenGame(){
 const [answers,setAnswers]=useState<Record<number,string>>({})
 const [checked,setChecked]=useState(false)
 const [showHint,setShowHint]=useState(false)
 const [showSteps,setShowSteps]=useState<number|null>(null)
 const [name,setName]=useState('')
 const items=useMemo(()=>problems,[ ])
 const complete=items.every(p=>answers[p.id])
 const correct=items.filter(p=>answers[p.id]===categoryFor(p.answer)).length
 return <div className="container page-shell game-page">
  <Link to="/jogos" className="back-link"><ArrowLeft size={16}/> Todos os jogos</Link>
  <div className="page-intro game-intro"><span className="eyebrow">JOGO 001 · MATEMÁTICA</span><h1>Jardim das<br/><em>Adições.</em></h1><p>Resolva cada operação e escolha a cor que representa o resultado. Você pode conferir uma dica sempre que precisar.</p></div>
  <div className="game-instructions"><div><span className="eyebrow">COMO JOGAR</span><p>1. Leia a operação. 2. Calcule a soma. 3. Selecione a categoria de cor correspondente. 4. Confira suas respostas.</p></div><button className="button button-outline" onClick={()=>setShowHint(!showHint)}><Lightbulb size={16}/> {showHint?'Ocultar dica':'Ver dica'}</button></div>
  {showHint && <div className="hint-box">Some os dois números primeiro. Depois compare o resultado com a legenda. A cor é uma forma de representar a categoria — leia sempre também o nome da categoria.</div>}
  <div className="legend-grid">{categories.map(c=><div className="legend-item" key={c.id}><span style={{background:c.color}}/><div><strong>{c.label}</strong><small>{c.id==='brown'?'Resultado abaixo de 500':c.id==='red'?'Resultado exatamente 500':c.id==='wine'?'Resultado exatamente 600':'Resultado acima de 600'}</small></div></div>)}</div>
  <div className="game-toolbar"><div><span className="eyebrow">SUAS OPERAÇÕES</span><strong>{Object.keys(answers).length} / {items.length} respondidas</strong></div><button className="button button-text" onClick={()=>{setAnswers({});setChecked(false);setShowSteps(null)}}><RotateCcw size={15}/> Reiniciar</button></div>
  <div className="problem-grid">{items.map(p=><article className={`problem-card ${checked?'checked':''}`} key={p.id}><div className="problem-top"><span>OPERAÇÃO {String(p.id).padStart(2,'0')}</span>{checked && (answers[p.id]===categoryFor(p.answer)?<CheckCircle2 className="correct-icon"/>:<span className="wrong-icon">!</span>)}</div><strong className="equation">{p.expression}</strong><div className="color-options">{categories.map(c=><button key={c.id} aria-label={c.label} title={c.label} className={`color-choice ${answers[p.id]===c.id?'selected':''}`} style={{'--choice':c.color} as React.CSSProperties} onClick={()=>{setAnswers(a=>({...a,[p.id]:c.id}));setChecked(false)}}><span/></button>)}</div><div className="problem-bottom"><span>{answers[p.id]?categories.find(c=>c.id===answers[p.id])?.label:'Escolha uma categoria'}</span><button onClick={()=>setShowSteps(showSteps===p.id?null:p.id)}>{showSteps===p.id?'Fechar':'Ver cálculo'}</button></div>{showSteps===p.id&&<div className="calculation">{p.expression} = <strong>{p.answer}</strong></div>}{checked&&answers[p.id]!==categoryFor(p.answer)&&<p className="feedback">Revise a soma e compare com a legenda. Você consegue!</p>}</article>)}</div>
  <div className="game-submit"><div><span className="eyebrow">FINALIZAR ATIVIDADE</span><p>{complete?'Todas as operações foram respondidas. Confira seu resultado.':'Responda às operações para conferir seu resultado.'}</p></div><button className="button button-dark" disabled={!complete} onClick={()=>setChecked(true)}>Conferir respostas <CheckCircle2 size={16}/></button></div>
  {checked&&<div className="result-panel"><span className="eyebrow">RESULTADO DA ATIVIDADE</span><strong>{correct} de {items.length}</strong><p>{correct===items.length?'Muito bem! Você concluiu todas as operações corretamente.':'Você concluiu a atividade. Revise as questões indicadas e tente novamente.'}</p></div>}
  <p className="source-note">Atividade adaptada do documento pedagógico “Atividade de Matemática” enviado pela professora. A folha original não define uma cor para resultados entre 500 e 600; por isso, a atividade preserva a legenda e sinaliza essa lacuna para revisão pedagógica.</p>
 </div>
}
