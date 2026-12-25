import SponsorForm from '../components/SponsorForm'
import Button from '../components/Button'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { WHATSAPP_DISPLAY, WHATSAPP_SPONSOR_TEXT, whatsappUrl } from '../config'
import { track } from '../lib/analytics'

const BLOCKS = [
  {
    title: 'Para quem é',
    text: 'Empresas com presença local ou regional, concessionárias, bancos, telecom, energia, saneamento, varejo, indústria, fundações e organizações que queiram associar a marca a cidades mais bem cuidadas.',
  },
  {
    title: 'Benefícios possíveis',
    text: 'Visibilidade institucional no projeto, associação a impacto urbano, relatórios de indicadores agregados, participação em lançamentos e presença em materiais do piloto — sempre conforme contrato e regras do município.',
  },
  {
    title: 'Contrapartidas',
    text: 'Definidas caso a caso. Não prometemos exposição dentro de canais oficiais da prefeitura sem autorização formal. Não há cotas ou valores publicados neste momento.',
  },
  {
    title: 'Governança e transparência',
    text: 'O patrocínio não compra prioridade de atendimento, não dá acesso a dados pessoais de cidadãos e não interfere em decisões administrativas. Relatórios, quando houver, são agregados.',
  },
]

export default function Sponsor() {
  return (
    <section id="patrocinio" className="section-anchor py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-action">Apoiadores</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">Seja patrocinador ou apoiador</h2>
          <p className="mt-3 text-slate-600">
            Como funciona o patrocínio: quem pode apoiar, o que o apoio financia, como a marca pode
            aparecer e quais limites protegem a gestão pública.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {BLOCKS.map((block) => (
            <article key={block.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
              <h3 className="text-lg font-semibold text-navy">{block.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{block.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-navy">Falar sobre patrocínio</h3>
            <p className="mt-3 text-slate-600">
              Conte o interesse da sua organização. A conversa define o formato de apoio. Este
              formulário é separado do contato de prefeitura.
            </p>
            <Button
              href={whatsappUrl(WHATSAPP_SPONSOR_TEXT)}
              variant="whatsapp"
              className="mt-6"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('cta_whatsapp', { origem: 'patrocinio' })}
            >
              <WhatsAppIcon className="h-5 w-5" />
              WhatsApp {WHATSAPP_DISPLAY}
            </Button>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
            <SponsorForm />
          </div>
        </div>
      </div>
    </section>
  )
}
