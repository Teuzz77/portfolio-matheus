import { Link } from 'react-router-dom'

// Botão reutilizável (Tailwind). Vira link se receber "to" (página) ou "href" (site externo).
// "contorno" = botão só com borda (usado nos filtros). "ativo" deixa o botão dourado.
function Button({ children, to, href, onClick, contorno = false, ativo = false }) {
  const base =
    'inline-block cursor-pointer rounded-lg border px-5 py-2.5 font-semibold no-underline transition hover:-translate-y-0.5'

  const dourado = 'border-[var(--ouro)] bg-[var(--ouro)] text-[#121212] hover:shadow-lg'
  const borda = 'border-[var(--borda)] bg-transparent text-[var(--texto)] hover:border-[var(--ouro)]'

  const estilo = base + ' ' + (contorno && !ativo ? borda : dourado)

  if (to) {
    return <Link to={to} className={estilo}>{children}</Link>
  }
  if (href) {
    return <a href={href} target="_blank" rel="noreferrer" className={estilo}>{children}</a>
  }
  return <button onClick={onClick} className={estilo}>{children}</button>
}

export default Button
