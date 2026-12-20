import { FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase, hasSupabase } from '../lib/supabase'
import { LockKeyhole, LogOut, PlusCircle } from 'lucide-react'

export default function Admin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [session, setSession] = useState(false)
  const [message, setMessage] = useState('')

  async function login(e: FormEvent) {
    e.preventDefault()
    if (!supabase) { setMessage('Configure as variáveis do Supabase no arquivo .env antes de entrar.'); return }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setMessage(error.message); return }
    setSession(true)
    setMessage('Login realizado.')
  }
  async function logout() { await supabase?.auth.signOut(); setSession(false) }

  return <div className="container admin-page">
    <div className="page-head">
      <h1>Painel da professora</h1>
      <p>Gerencie publicações, materiais e jogos do Educação em Movimento.</p>
    </div>
    {!session
      ? <form className="admin-login" onSubmit={login}>
          <LockKeyhole size={28}/>
          <h2>Acesso administrativo</h2>
          <label>E-mail<input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username"/></label>
          <label>Senha<input type="password" value={password} onChange={e => setPassword(e.target.value)} required autoComplete="current-password"/></label>
          <button className="button button-primary">Entrar</button>
          {message && <p role="status" className="admin-message">{message}</p>}
          {!hasSupabase && <small>O login será liberado quando o Supabase for configurado.</small>}
        </form>
      : <div className="admin-dashboard">
          <div className="admin-welcome"><h2>Bem-vinda ao painel.</h2><button className="button button-outline" onClick={logout}><LogOut size={16}/> Sair</button></div>
          <div className="admin-actions">
            <div><PlusCircle/><h3>Publicações</h3><p>O módulo de edição de posts será conectado à tabela posts.</p></div>
            <div><PlusCircle/><h3>Materiais</h3><p>Cadastro de arquivos, prévias, valores e links de pagamento.</p></div>
            <div><PlusCircle/><h3>Jogos</h3><p>Organização e publicação de experiências educacionais.</p></div>
          </div>
        </div>}
    <Link to="/" className="text-link">Voltar ao site</Link>
  </div>
}
