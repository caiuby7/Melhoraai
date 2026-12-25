const STEPS = [
  {
    title: 'A prefeitura adere sem pagar licença',
    text: 'No modelo atual, o município não paga licença do software, conforme escopo e formalização definidos com a prefeitura. Implantação, integrações ou serviços adicionais, se houver, são combinados antes do início.',
  },
  {
    title: 'Patrocinadores viabilizam a operação',
    text: 'Empresas e apoiadores financiam a disponibilidade e a expansão do projeto em cidades ou regiões de interesse. Valores e cotas ainda não estão publicados: o caminho é conversar sobre formatos de apoio.',
  },
  {
    title: 'A prefeitura mantém a gestão',
    text: 'A administração municipal continua responsável pelos serviços e pelos dados. O patrocinador não decide prioridades de atendimento e não acessa dados pessoais de cidadãos.',
  },
  {
    title: 'Transparência com dados agregados',
    text: 'Resultados e indicadores agregados podem ser reportados com transparência, respeitando a LGPD e as regras do município.',
  },
]

export default function Funding() {
  return (
    <section id="financiamento" className="section-anchor bg-white py-20">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-action">Modelo do projeto</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">Como funciona o financiamento</h2>
          <p className="mt-3 text-slate-600">
            Gratuito para a prefeitura. Financiado por patrocinadores que apoiam a zeladoria da
            cidade — sem acesso a dados de cidadãos e sem influência nas decisões públicas.
          </p>
        </div>

        <ol className="mt-12 grid gap-6 md:grid-cols-2">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-slate-200 bg-canvas p-6 shadow-card">
              <span className="text-sm font-semibold text-action">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-semibold text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
