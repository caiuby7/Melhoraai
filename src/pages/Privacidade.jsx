// Texto jurídico-base anexado em 22/12/2026. Revisar com assessoria antes da publicação definitiva.
import LegalLayout, { LegalSection } from './LegalLayout'

export default function Privacidade() {
  return (
    <LegalLayout
      title="Política de Privacidade"
      description="Política de Privacidade do MelhoraAi: tratamento de dados conforme a LGPD, com prefeitura controladora nas ocorrências e sem envio de dados pessoais a patrocinadores."
      path="/privacidade"
    >
      <p className="mt-6 text-slate-600 leading-relaxed">Última atualização: [PREENCHER: data]</p>
      <p className="mt-4 text-slate-600 leading-relaxed">
        Esta Política explica como os dados pessoais são tratados no MelhoraAi, em conformidade com
        a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018). Operadora da plataforma:
        [PREENCHER: razão social], CNPJ [PREENCHER]. Encarregado pelo tratamento de dados (DPO):
        [PREENCHER: nome e e-mail de contato].
      </p>

      <LegalSection title="1. Papéis no tratamento">
        <p>
          Nas ocorrências registradas pelos cidadãos, a <strong>prefeitura do município</strong> é a
          controladora dos dados (decide sobre o atendimento) e o MelhoraAi atua como{' '}
          <strong>operador</strong> (trata os dados para viabilizar a plataforma, seguindo as
          instruções do município). Nos formulários deste site (demonstração, contato de prefeitura
          ou de patrocinador), o MelhoraAi é o controlador dos dados de contato enviados.
        </p>
      </LegalSection>

      <LegalSection title="2. Dados tratados">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Ocorrência do cidadão:</strong> nome e contato (quando informados), foto,
            descrição, localização geográfica do problema, data e hora, e histórico de andamento.
          </li>
          <li>
            <strong>Usuários da prefeitura:</strong> nome, e-mail institucional, cargo/setor e
            registros de acesso e ações no painel.
          </li>
          <li>
            <strong>Formulários do site:</strong> nome, cargo, município/empresa, WhatsApp e e-mail
            informados para agendamento de demonstração ou contato comercial.
          </li>
          <li>
            <strong>Dados técnicos:</strong> registros de acesso, endereço IP, tipo de dispositivo e
            cookies necessários ao funcionamento e à segurança.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Finalidades e bases legais">
        <p>
          Os dados são tratados para: registrar, triar e responder ocorrências de zeladoria
          (execução de políticas públicas e de contrato, LGPD art. 7º, III e V); operar e proteger a
          plataforma (legítimo interesse e cumprimento de obrigação legal, art. 7º, II e IX);
          responder contatos e agendar demonstrações (consentimento e procedimentos preliminares de
          contrato, art. 7º, I e V); e gerar indicadores agregados de gestão urbana, sem
          identificação de cidadãos.
        </p>
      </LegalSection>

      <LegalSection title="4. Compartilhamento">
        <p>
          Os dados das ocorrências são compartilhados com a prefeitura responsável pelo atendimento
          e com provedores de infraestrutura e tecnologia necessários à operação (hospedagem,
          armazenamento, envio de notificações), sob obrigações de confidencialidade e segurança.{' '}
          <strong>Patrocinadores e apoiadores não recebem dados pessoais de cidadãos</strong>;
          recebem apenas relatórios agregados e anonimizados. Dados não são vendidos.
          Compartilhamentos por obrigação legal ou ordem de autoridade competente podem ocorrer nos
          termos da lei.
        </p>
      </LegalSection>

      <LegalSection title="5. Retenção">
        <p>
          Os dados são mantidos pelo período necessário às finalidades acima e aos prazos legais e
          de prestação de contas da administração pública: [PREENCHER: prazos de retenção por tipo
          de dado, definidos com cada município]. Encerrado o prazo, os dados são eliminados ou
          anonimizados.
        </p>
      </LegalSection>

      <LegalSection title="6. Direitos do titular">
        <p>
          Nos termos do art. 18 da LGPD, o titular pode solicitar confirmação do tratamento, acesso,
          correção, anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos,
          portabilidade, informação sobre compartilhamentos e revogação do consentimento, quando
          aplicável. Solicitações sobre ocorrências podem ser dirigidas à prefeitura do município ou
          ao canal do encarregado: [PREENCHER: e-mail do DPO]. Também é possível peticionar à
          Autoridade Nacional de Proteção de Dados (ANPD).
        </p>
      </LegalSection>

      <LegalSection title="7. Segurança">
        <p>
          Adotamos medidas técnicas e administrativas proporcionais ao risco, como controle de
          acesso por perfil, registro de ações no painel, transmissão criptografada e restrição de
          acesso aos dados apenas a pessoas autorizadas. Nenhum sistema é totalmente imune;
          incidentes relevantes serão comunicados conforme a LGPD.
        </p>
      </LegalSection>

      <LegalSection title="8. Cookies">
        <p>
          Usamos cookies necessários ao funcionamento e, quando houver, de medição de audiência de
          forma agregada. Você pode gerenciar cookies nas configurações do seu navegador; desativar
          cookies necessários pode afetar o funcionamento da plataforma.
        </p>
      </LegalSection>

      <LegalSection title="9. Alterações desta Política">
        <p>
          Esta Política pode ser atualizada; a versão vigente estará sempre nesta página, com a data
          de atualização.
        </p>
      </LegalSection>
    </LegalLayout>
  )
}
