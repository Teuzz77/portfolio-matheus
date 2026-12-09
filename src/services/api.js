// Só estes repositórios aparecem na lista
const permitidos = ['portfolio-matheus', 'campusnav', 'app-cicd', 'devops-lab']

// Busca os repositórios do GitHub na API pública
export async function buscarRepositorios() {
  const resposta = await fetch('https://api.github.com/users/Teuzz77/repos?sort=updated&per_page=30')

  // Se a resposta não for ok (ex.: erro 404 ou 403), lança um erro
  if (!resposta.ok) {
    throw new Error('Não foi possível buscar os repositórios')
  }

  const repos = await resposta.json()

  // filter: fica só com os repositórios cujo nome está na lista "permitidos"
  return repos.filter((repo) => permitidos.includes(repo.name.toLowerCase()))
}
