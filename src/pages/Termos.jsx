// Texto jurídico-base anexado em 22/12/2026. Revisar com assessoria antes da publicação definitiva.
import LegalLayout, { LegalSection } from './LegalLayout'

export default function Termos() {
  return (
    <LegalLayout
      title="Termos de Uso"
      description="Termos de Uso do MelhoraAi: plataforma gratuita para prefeituras, financiada por patrocinadores, sem acesso do patrocinador a dados pessoais."
      path="/termos"
    >
      <p className="mt-6 text-slate-600 leading-relaxed">Última atualização: [PREENCHER: data]</p>
      <p className="mt-4 text-slate-600 leading-relaxed">
        Estes Termos regulam o uso da plataforma MelhoraAi, operada por [PREENCHER: razão social],
        CNPJ [PREENCHER], com contato em [PREENCHER: e-mail]. Ao usar a plataforma, você concorda
        com estes Termos e com a Política de Privacidade.
      </p>

      <LegalSection title="1. O que é o MelhoraAi">
        <p>
          O MelhoraAi é uma plataforma de gestão urbana que permite ao cidadão registrar ocorrências
          de zeladoria (como iluminação, limpeza, pavimentação e sinalização) com foto e localização
          pelo celular, e à prefeitura acompanhar, triar e responder essas ocorrências por painel de
          gestão, com mapa, prioridades e indicadores.
        </p>
      </LegalSection>

      <LegalSection title="2. Modelo de acesso">
        <p>
          O uso da plataforma é gratuito para as prefeituras participantes. A operação é financiada
          por patrocinadores e apoiadores privados. O patrocínio não compra decisão pública, não
          altera prioridades de atendimento e não dá ao patrocinador acesso a dados pessoais de
          cidadãos. As decisões sobre as ocorrências são sempre da administração municipal.
        </p>
      </LegalSection>

      <LegalSection title="3. Quem usa e responsabilidades">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Cidadão:</strong> registra ocorrências verdadeiras, com foto e localização do
            problema, e acompanha o andamento. Não deve enviar conteúdo ofensivo, ilegal, de
            terceiros sem autorização ou que exponha dados pessoais de outras pessoas.
          </li>
          <li>
            <strong>Prefeitura e seus servidores:</strong> usam o painel para triagem,
            encaminhamento e resposta às ocorrências, mantendo sigilo das credenciais de acesso e
            usando os dados apenas para a gestão pública municipal.
          </li>
          <li>
            <strong>Patrocinador/apoiador:</strong> apoia financeiramente a operação e pode receber
            relatórios agregados e anonimizados de impacto, sem dados pessoais de cidadãos.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Conteúdo enviado pelo cidadão">
        <p>
          Ao registrar uma ocorrência, o cidadão autoriza o uso da foto, da descrição e da
          localização para fins de gestão urbana pela prefeitura e pela operação da plataforma,
          inclusive exibição em painel interno e em relatórios agregados. O cidadão declara ser
          autor do conteúdo ou ter autorização para enviá-lo.
        </p>
      </LegalSection>

      <LegalSection title="5. Uso indevido">
        <p>
          É proibido tentar acessar áreas restritas sem autorização, interferir no funcionamento da
          plataforma, registrar ocorrências falsas de forma reiterada ou usar a plataforma para
          finalidade diversa da gestão urbana. Contas que descumprirem estes Termos podem ser
          suspensas.
        </p>
      </LegalSection>

      <LegalSection title="6. Disponibilidade e limites">
        <p>
          A plataforma é fornecida em evolução contínua e pode passar por manutenções e
          atualizações. O MelhoraAi não substitui canais oficiais de emergência: situações de risco
          imediato devem ser comunicadas aos serviços de emergência (190, 192, 193). Os prazos de
          atendimento das ocorrências são definidos pela prefeitura responsável.
        </p>
      </LegalSection>

      <LegalSection title="7. Alterações">
        <p>
          Estes Termos podem ser atualizados; a versão vigente estará sempre nesta página, com a
          data de atualização. Mudanças relevantes serão comunicadas pelos canais da plataforma.
        </p>
      </LegalSection>

      <LegalSection title="8. Lei aplicável">
        <p>
          Estes Termos são regidos pela legislação brasileira. Fica eleito o foro de [PREENCHER:
          cidade/UF] para dirimir controvérsias, salvo disposição legal em contrário.
        </p>
      </LegalSection>
    </LegalLayout>
  )
}
