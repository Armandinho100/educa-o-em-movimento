export const profile = {
  name: 'Ana Claudia',
  role: 'Professora · Educação Inclusiva · Libras',
  shortBio: 'Pedagoga, licenciada em Letras/Libras e Matemática, mestre em Educação Inclusiva e apaixonada pelo universo da educação.',
  bioLead: 'Sou pedagoga, licenciada em Letras-Libras e Matemática, mestre em Educação Inclusiva e apaixonada pelo universo da educação.',
  bioParagraphs: [
    'Ao longo da minha trajetória, venho construindo experiências no ensino, na educação de surdos e na inclusão.',
    'Neste espaço, compartilho um pouco da minha história, dos meus conhecimentos e dos materiais que desenvolvo com dedicação e amor pela educação.'
  ],
  bioQuote: 'Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem.',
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

// Dados do Currículo Lattes. Ao atualizar o Lattes, revise a data abaixo e os números de `facts`.
export const lattes = {
  url: 'https://lattes.cnpq.br/5842005512482286',
  updatedAt: '19 de dezembro de 2026'
}

export const facts = [
  { number: '06', label: 'especializações registradas no Lattes' },
  { number: '03', label: 'graduações concluídas' },
  { number: '01', label: 'mestrado profissional' },
  { number: '02', label: 'artigos completos em periódicos' }
]

export const initialMaterials: { title: string; description: string; category: string; free: boolean }[] = []
