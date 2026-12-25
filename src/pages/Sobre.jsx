import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { INSTITUTIONAL, WHATSAPP_DISPLAY, whatsappUrl } from '../config'

export default function Sobre() {
  return (
    <article className="container-page max-w-3xl py-16">
      <Seo
        title="Sobre o MelhoraAi"
        description="Sobre o MelhoraAi: plataforma de zeladoria e gestão urbana, gratuita para prefeituras e financiada por patrocinadores."
        path="/sobre"
      />
      <p className="text-sm text-slate-500">
        <Link to="/" className="text-action hover:underline">
          Início
        </Link>{' '}
        / Sobre
      </p>
      <h1 className="mt-4 text-3xl font-bold text-navy">Sobre o MelhoraAi</h1>
      <p className="mt-6 leading-relaxed text-slate-600">
        O MelhoraAi é uma plataforma de gestão urbana. O cidadão registra ocorrências de zeladoria
        pelo celular, com foto e localização, e a prefeitura acompanha o atendimento em painel com
        mapa e indicadores.
      </p>
      <p className="mt-4 leading-relaxed text-slate-600">
        No modelo atual, a licença do software é gratuita para o município, conforme escopo e
        formalização. A operação é viabilizada por patrocinadores e apoiadores. O patrocinador não
        decide prioridades de atendimento e não acessa dados pessoais de cidadãos.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-navy">Empresa e equipe</h2>
      <ul className="mt-3 space-y-2 text-slate-600">
        <li>Razão social: {INSTITUTIONAL.razaoSocial}</li>
        <li>CNPJ: {INSTITUTIONAL.cnpj}</li>
        <li>Cidade/UF: {INSTITUTIONAL.cidadeUf}</li>
        <li>E-mail: {INSTITUTIONAL.email}</li>
        <li>Equipe: [PREENCHER]</li>
        <li>Redes sociais: {INSTITUTIONAL.redes}</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-navy">Canais oficiais</h2>
      <p className="mt-3 leading-relaxed text-slate-600">
        WhatsApp{' '}
        <a
          className="font-medium text-action hover:underline"
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          {WHATSAPP_DISPLAY}
        </a>
        . Documentos:{' '}
        <Link to="/termos" className="font-medium text-action hover:underline">
          Termos de Uso
        </Link>{' '}
        e{' '}
        <Link to="/privacidade" className="font-medium text-action hover:underline">
          Política de Privacidade
        </Link>
        .
      </p>
      <p className="mt-4 text-sm leading-relaxed text-slate-500">
        Não publicamos cases, logos de clientes ou depoimentos enquanto não houver autorização de
        município real. Demonstrações usam dados ilustrativos.
      </p>
    </article>
  )
}
