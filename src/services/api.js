// Repositórios que começam com este texto não aparecem na lista
const PREFIXO_ESCONDIDO = 'entregavel'

// Busca os repositórios do GitHub na API pública
export async function buscarRepositorios() {
  const resposta = await fetch('https://api.github.com/users/Teuzz77/repos?sort=updated&per_page=30')

  // Se a resposta não for ok (ex.: erro 404 ou 403), lança um erro
  if (!resposta.ok) {
    throw new Error('Não foi possível buscar os repositórios')
  }

  const repos = await resposta.json()

  // filter: fica só com os repositórios que NÃO são fork e cujo nome NÃO começa com "entregavel"
  const filtrados = repos.filter(
    (repo) => !repo.fork && !repo.name.toLowerCase().startsWith(PREFIXO_ESCONDIDO)
  )

  // slice: pega só os 6 primeiros
  return filtrados.slice(0, 6)
}
