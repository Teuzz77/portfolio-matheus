import { Link } from 'react-router-dom'

// Botão reutilizável (Tailwind). Vira link interno se receber "to", link se receber "href", ou botão comum.
// "contorno" = botão só com borda (usado nos filtros). "ativo" deixa o botão dourado.
// O "!" no final da classe força a cor do texto (senão o CSS de links sobrescreve).
// "cor" muda a cor do botão (whatsapp ou github) e "icone" coloca um ícone antes do texto.
function Button({ children, to, href, onClick, contorno = false, ativo = false, cor, icone }) {
  // border-solid é necessário porque o Tailwind está sem o preflight
  const base =
    'botao-ui inline-block cursor-pointer rounded-lg border border-solid no-underline transition hover:-translate-y-0.5 '

  const tamanho = contorno ? 'px-4 py-2 ' : 'px-5 py-2.5 font-semibold '

  // dourado com texto escuro (nos dois temas)
  const dourado = 'border-[var(--ouro)] bg-[var(--ouro)] text-[#121212]! hover:shadow-lg'
  // só borda fina
  const borda = 'border-[var(--borda)] bg-transparent text-[var(--texto)]! hover:border-[var(--ouro)]'

  // cores das redes (sem dourado)
  const whatsapp = 'border-[#25D366] bg-[#25D366] text-[#121212]! hover:brightness-110 hover:shadow-lg'
  const github = 'border-white/40 bg-[#24292f] text-white! hover:brightness-125 hover:shadow-lg'

  let cores = contorno && !ativo ? borda : dourado
  if (cor === 'whatsapp') cores = whatsapp
  if (cor === 'github') cores = github

  // com ícone, o ícone e o texto ficam lado a lado
  const estilo = base + tamanho + cores + (icone ? ' inline-flex items-center gap-2' : '')
  const conteudo = (
    <>
      {icone}
      {children}
    </>
  )

  if (to) {
    return <Link to={to} className={estilo}>{conteudo}</Link>
  }
  if (href) {
    // links que começam com # são da própria página (não abrem nova aba)
    const externo = href.startsWith('http')
    return (
      <a href={href} className={estilo} target={externo ? '_blank' : undefined} rel="noreferrer">
        {conteudo}
      </a>
    )
  }
  return <button onClick={onClick} className={estilo}>{conteudo}</button>
}

export default Button
