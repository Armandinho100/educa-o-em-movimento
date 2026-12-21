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

// Formação: aparece apenas dentro da aba recolhida "Formação", na página Sobre.
export const formacao = [
  { title: 'Mestrado Profissional em Educação Inclusiva', where: 'UEMA', year: '2025–2026' },
  { title: 'Licenciatura em Matemática', where: 'UNIASSELVI', year: '2024' },
  { title: 'Licenciatura em Letras/Libras', where: 'UFMA', year: '2015–2019' },
  { title: 'Pedagogia', where: 'UVA', year: '2003–2006' }
]

export const initialMaterials: { title: string; description: string; category: string; free: boolean }[] = []
