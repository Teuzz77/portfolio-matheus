import { Link } from 'react-router-dom'

// Botão reutilizável (Tailwind). Vira link interno se receber "to", link se receber "href", ou botão comum.
// "contorno" = botão só com borda (usado nos filtros). "ativo" deixa o botão dourado.
// O "!" no final da classe força a cor do texto (senão o CSS de links sobrescreve).
function Button({ children, to, href, onClick, contorno = false, ativo = false }) {
  // border-solid é necessário porque o Tailwind está sem o preflight
  const base =
    'inline-block cursor-pointer rounded-lg border border-solid no-underline transition hover:-translate-y-0.5 '

  const tamanho = contorno ? 'px-4 py-2 ' : 'px-5 py-2.5 font-semibold '

  // dourado com texto escuro (nos dois temas)
  const dourado = 'border-[var(--ouro)] bg-[var(--ouro)] text-[#121212]! hover:shadow-lg'
  // só borda fina
  const borda = 'border-[var(--borda)] bg-transparent text-[var(--texto)]! hover:border-[var(--ouro)]'

  const estilo = base + tamanho + (contorno && !ativo ? borda : dourado)

  if (to) {
    return <Link to={to} className={estilo}>{children}</Link>
  }
  if (href) {
    // links que começam com # são da própria página (não abrem nova aba)
    const externo = href.startsWith('http')
    return (
      <a href={href} className={estilo} target={externo ? '_blank' : undefined} rel="noreferrer">
        {children}
      </a>
    )
  }
  return <button onClick={onClick} className={estilo}>{children}</button>
}

export default Button
