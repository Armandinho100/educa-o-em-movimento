export const profile = {
  name: 'Ana Claudia Furtado Rocha',
  role: 'Professora · Educação Inclusiva · Libras',
  shortBio: 'Pedagoga, licenciada em Letras/Libras e Matemática, mestre em Educação Inclusiva e apaixonada pelo universo da educação.',
  bio: `Sou pedagoga, licenciada em Letras-Libras e Matemática, mestre em Educação Inclusiva e apaixonada pelo universo da educação. Ao longo da minha trajetória, venho construindo experiências no ensino, na educação de surdos e na inclusão. Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem. Neste espaço, compartilho um pouco da minha história, dos meus conhecimentos e dos materiais que desenvolvo com dedicação e amor pela educação.`,
  research: 'O ensino de Matemática: Libras e tecnologias digitais na educação de surdos em São Luís – MA.',
  instagram: import.meta.env.VITE_INSTAGRAM || 'https://www.instagram.com/ana.claudiarocha/',
  whatsapp: import.meta.env.VITE_WHATSAPP || '5598987898237'
}

export const education = [
  { year: '2025–2026', title: 'Mestrado Profissional em Educação Inclusiva', institution: 'Universidade Estadual do Maranhão — UEMA' },
  { year: '2024', title: 'Licenciatura em Matemática', institution: 'Centro Universitário Leonardo da Vinci — UNIASSELVI' },
  { year: '2015–2019', title: 'Licenciatura em Letras/Libras', institution: 'Universidade Federal do Maranhão — UFMA' },
  { year: '2003–2006', title: 'Pedagogia', institution: 'Universidade Estadual Vale do Acaraú — UVA' }
]

export const facts = [
  { number: '06', label: 'especializações registradas no Lattes' },
  { number: '03', label: 'graduações concluídas' },
  { number: '01', label: 'mestrado profissional' },
  { number: '02', label: 'artigos completos em periódicos' }
]

export const initialMaterials = [
  { title: 'Jardim das Adições', description: 'Atividade interativa de Matemática baseada na folha pedagógica enviada.', category: 'Matemática', free: true }
]
