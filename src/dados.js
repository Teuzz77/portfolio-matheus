export const conhecimentos = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Git e GitHub', 'Docker']

export const competencias = ['Trabalho em equipe', 'Vontade de aprender', 'Resolução de problemas']

export const formacao = [
  { curso: 'Análise e Desenvolvimento de Sistemas', local: 'Ceuma', status: 'Cursando' },
  { curso: 'Técnico em Informática', local: 'Curso técnico', status: 'Concluído' },
]

export const projetos = [
  {
    id: 1,
    titulo: 'UniFlow',
    tipo: 'Faculdade',
    descricao:
      'Sistema web com IA que monta o cronograma semanal do universitário. A pessoa informa compromissos, provas e preferências, a IA gera a semana e o calendário pode ser editado na mão ou por chat, inclusive por voz. Feito para o Sebrae, como projeto da faculdade.',
    tecnologias: ['Node.js', 'Express', 'JavaScript', 'IA Gemini'],
    imagem: '/projetos/uniflow.png',
  },
  {
    id: 2,
    titulo: 'CampusNav - Manual de Sobrevivência do Aluno',
    tipo: 'Faculdade',
    descricao:
      'Protótipo web que ajuda calouros e visitantes a se localizar no campus Renascença. Usa fotos reais dos setores e um mapa em formato de fluxograma. Fiz a prototipação do projeto.',
    tecnologias: ['GitHub Pages', 'Fotos reais', 'Mapa em fluxograma'],
    link: 'https://teuzz77.github.io/campusnav',
    imagem: '/projetos/manual.png',
    imagem2: '/projetos/manual2.jpeg',
  },
  {
    id: 3,
    titulo: 'DevOps Lab',
    tipo: 'Pessoal',
    descricao: 'Aplicação em Flask com testes, Docker e automação no GitHub Actions.',
    tecnologias: ['Python', 'Docker', 'GitHub Actions'],
  },
]
