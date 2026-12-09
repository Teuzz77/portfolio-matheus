// Busca os repositórios do GitHub na API pública
export async function buscarRepositorios() {
  const resposta = await fetch('https://api.github.com/users/Teuzz77/repos?sort=updated&per_page=6')

  // Se a resposta não for ok (ex.: erro 404 ou 403), lança um erro
  if (!resposta.ok) {
    throw new Error('Não foi possível buscar os repositórios')
  }

  return resposta.json()
}
