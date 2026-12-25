const ITEMS = [
  {
    q: 'A prefeitura paga quanto?',
    a: 'No modelo atual, a licença do software é gratuita para o município elegível, conforme o instrumento formalizado. Implantação, integrações ou serviços adicionais, se houver, são definidos antes do início. A gratuidade da licença não significa que toda a operação da prefeitura fique sem custo.',
  },
  {
    q: 'Precisa de licitação?',
    a: 'Como não há compra de licença pela prefeitura neste modelo, a formalização tende a ser mais simples, mas cada município deve validar com sua procuradoria o instrumento adequado — por exemplo, termo de cooperação ou adesão — conforme suas normas. Não há dispensa automática de formalidades.',
  },
  {
    q: 'Quem paga a operação?',
    a: 'Patrocinadores e apoiadores privados que financiam a disponibilidade do projeto.',
  },
  {
    q: 'O patrocinador recebe dados dos cidadãos?',
    a: 'Não. Dados pessoais são tratados conforme a LGPD e a finalidade do serviço público. Relatórios para patrocinadores devem ser agregados e sem identificação de pessoas.',
  },
  {
    q: 'Como começa?',
    a: 'Conversa de apresentação, definição de escopo ou piloto, formalização com o município, configuração das secretarias e categorias, treinamento e divulgação para a população.',
  },
  {
    q: 'Como funciona o suporte?',
    a: 'Canais e prazos de suporte devem constar no instrumento de adesão ou piloto. [PREENCHER: SLA]',
  },
  {
    q: 'Como uma empresa pode patrocinar?',
    a: 'Pelo formulário de patrocínio ou pelo WhatsApp, para conversar sobre formatos de apoio. Valores e cotas ainda não estão definidos e não são exibidos neste site.',
  },
  {
    q: 'O cidadão já pode usar na minha cidade?',
    a: 'O uso acontece nos municípios participantes. Onde ainda não há implantação, o cidadão pode indicar a prefeitura; isso não libera o serviço automaticamente.',
  },
]

export default function Faq() {
  return (
    <section id="faq" className="section-anchor bg-white py-20">
      <div className="container-page max-w-3xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-action">Dúvidas frequentes</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">Perguntas de prefeituras e patrocinadores</h2>
        </div>
        <div className="mt-10 space-y-3">
          {ITEMS.map((item) => (
            <details key={item.q} className="rounded-2xl border border-slate-200 bg-canvas px-5 py-4">
              <summary className="cursor-pointer text-base font-semibold text-navy">{item.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
