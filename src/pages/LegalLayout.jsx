import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function LegalLayout({ title, description, path, children }) {
  return (
    <article className="container-page max-w-3xl py-16">
      <Seo title={title} description={description} path={path} />
      <p className="text-sm text-slate-500">
        <Link to="/" className="text-action hover:underline">
          Início
        </Link>{' '}
        / {title}
      </p>
      <h1 className="mt-4 text-3xl font-bold text-navy">{title}</h1>
      <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950">
        Texto-base para revisão jurídica. Campos marcados como [PREENCHER] precisam ser completados
        antes da publicação definitiva. Este conteúdo não substitui parecer de advogado.
      </p>
      {children}
    </article>
  )
}

export function LegalSection({ title, children }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-navy">{title}</h2>
      <div className="mt-3 space-y-3 text-slate-600 leading-relaxed">{children}</div>
    </section>
  )
}
