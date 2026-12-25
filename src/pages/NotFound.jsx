import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <section className="container-page py-24 text-center">
      <Seo
        title="Página não encontrada"
        description="A página solicitada não existe no site do MelhoraAi."
        path="/404"
        noIndex
      />
      <p className="text-sm font-semibold uppercase tracking-wider text-action">Erro 404</p>
      <h1 className="mt-3 text-3xl font-bold text-navy">Página não encontrada</h1>
      <p className="mx-auto mt-4 max-w-lg text-slate-600">
        O endereço pode ter mudado ou não existir. Volte para a página inicial do MelhoraAi.
      </p>
      <div className="mt-8 flex justify-center">
        <Button to="/">Voltar ao início</Button>
      </div>
      <p className="mt-6 text-sm text-slate-500">
        <Link to="/termos" className="text-action hover:underline">
          Termos de Uso
        </Link>
        {' · '}
        <Link to="/privacidade" className="text-action hover:underline">
          Privacidade
        </Link>
      </p>
    </section>
  )
}
