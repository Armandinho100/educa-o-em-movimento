export const profile = {
  name: 'Ana Claudia',
  role: 'Professora · Pesquisadora · Mestre em Educação Inclusiva',
  shortBio: 'Mestre em Educação Inclusiva, dedicada a criar pontes entre a Matemática, a Libras e a sala de aula.',
  bioHeadline: 'Professora, pesquisadora e mestre em Educação Inclusiva.',
  bioLead: 'Sou mestre em Educação Inclusiva, dedicada a criar pontes entre a Matemática, a Língua Brasileira de Sinais (Libras) e a sala de aula.',
  bioParagraphs: [
    'Com atuação focada na educação de surdos e no ensino acessível, pesquiso e desenvolvo práticas pedagógicas que tornam os conceitos matemáticos visíveis, interativos e compreensíveis para todos os estudantes.',
    'Acredito que aprender matemática é um direito de todos. Neste espaço, compartilho metodologias, jogos e materiais pensados para transformar a prática docente e abrir novos caminhos na aprendizagem inclusiva.'
  ],
  bioQuote: 'Acredito que ensinar é transformar vidas e que cada atividade pode abrir novos caminhos para a aprendizagem.',
  research: 'O ensino de Matemática: Libras e tecnologias digitais na educação de surdos em São Luís – MA.',
  instagram: import.meta.env.VITE_INSTAGRAM || 'https://www.instagram.com/matematica_movimento/',
  instagramHandle: '@matematica_movimento'
}

// Formação: exibe apenas o mestrado, dentro da aba recolhida "Formação", na página Sobre.
export const formacao = [
  { title: 'Mestrado Profissional em Educação Inclusiva', where: 'UEMA', year: '2025–2026' }
]

export const initialMaterials: { title: string; description: string; category: string; free: boolean }[] = []
