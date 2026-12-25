import Button from '../components/Button'
import VideoPlayer from '../components/VideoPlayer'
import { DEMO_CTA_LABEL, useDemoAccess } from '../contexts/DemoAccessContext'
import { track } from '../lib/analytics'

export default function Hero({ onOpenLead }) {
  const { openDemoAccess } = useDemoAccess()
  return (
    <section className="relative overflow-hidden bg-navy pb-24 text-white lg:pb-0">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-action/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-3 inline-flex rounded-full border border-emerald-300/40 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            100% gratuito para prefeituras
          </p>
          <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-300">
            SaaS GovTech para municípios
          </p>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            Transforme a gestão urbana da sua cidade com inteligência e transparência.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            O cidadão registra ocorrências de zeladoria pelo celular, a prefeitura acompanha tudo em
            mapa de calor e indicadores — sem custo de licença do software para o município. O
            projeto é viabilizado por patrocinadores que apoiam cidades mais bem cuidadas.
          </p>
          <div className="mt-8 flex flex-col gap-3 pr-16 sm:flex-row sm:flex-wrap sm:pr-0">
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
            <Button
              href="/#patrocinio"
              variant="ghost"
              size="lg"
              onClick={() => track('cta_patrocinador', { origem: 'hero' })}
            >
              Seja patrocinador
            </Button>
            <Button type="button" variant="ghost" size="lg" onClick={openDemoAccess}>
              {DEMO_CTA_LABEL}
            </Button>
          </div>
        </div>

        <VideoPlayer />
      </div>
    </section>
  )
}
