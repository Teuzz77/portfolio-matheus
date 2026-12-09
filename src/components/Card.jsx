// Card reutilizável (Tailwind). "semPadding" tira o espaço interno (usado no card de projeto, por causa da imagem).
function Card({ children, semPadding = false }) {
  return (
    <article
      className={
        'card overflow-hidden rounded-xl border border-solid border-[var(--borda)] bg-[var(--card)] transition hover:-translate-y-1 hover:border-[var(--ouro)] hover:shadow-xl ' +
        (semPadding ? '' : 'p-5')
      }
    >
      {children}
    </article>
  )
}

export default Card
