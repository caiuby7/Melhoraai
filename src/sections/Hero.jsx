import Button from '../components/Button'
import VideoPlayer from '../components/VideoPlayer'
import { track } from '../lib/analytics'

export default function Hero({ onOpenLead }) {
  return (
    <section className="relative overflow-hidden bg-navy pb-24 text-white lg:pb-0">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-action/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            100% gratuito para prefeituras
          </p>
          <p className="mb-4 max-w-xl text-sm leading-relaxed text-emerald-100/90">
            Sem custo de licença do software, para municípios elegíveis e conforme o instrumento
            formalizado. Implantação, integrações ou serviços adicionais, se houver, são definidos
            antes do início. Isso não significa gratuidade de toda a operação da prefeitura.
          </p>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-300">
            SaaS GovTech para municípios
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            A prefeitura acompanha as ocorrências de zeladoria em um só painel.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            O cidadão registra a ocorrência pelo celular, com foto e localização. A prefeitura vê
            mapa e indicadores para organizar o atendimento. No modelo atual, a licença do software
            não tem custo para o município elegível. A operação do projeto é viabilizada por
            patrocinadores.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Button
              type="button"
              size="lg"
              onClick={() => {
                track('cta_prefeitura', { origem: 'hero' })
                onOpenLead()
              }}
            >
              Quero na minha cidade
            </Button>
            <a
              href="/#patrocinio"
              className="text-sm font-semibold text-emerald-200 underline-offset-4 hover:underline"
              onClick={() => track('cta_patrocinador', { origem: 'hero' })}
            >
              Empresa ou apoiador? Falar sobre patrocínio
            </a>
          </div>
        </div>

        <VideoPlayer />
      </div>
    </section>
  )
}
