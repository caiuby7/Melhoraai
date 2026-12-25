import {
  HABLLA_WEBHOOK_URL,
  HAS_LEAD_DESTINATION,
  LEAD_WEBHOOK_URL,
  SPONSOR_WEBHOOK_URL,
  WEB3FORMS_ACCESS_KEY,
} from '../config'
import { submitWeb3Form } from './web3forms'

async function postJson(url, payload, errorMessage) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  if (!response.ok) {
    throw new Error(errorMessage)
  }
}

export async function submitHabllaLead(payload) {
  if (!HABLLA_WEBHOOK_URL) return { skipped: true }
  await postJson(HABLLA_WEBHOOK_URL, payload, 'Não foi possível registrar o lead no Hablla.')
  return { skipped: false }
}

export async function submitLandingLead({ web3Fields, habllaPayload, audience = 'prefeitura' }) {
  // TODO: confirmar destino oficial dos leads [PREENCHER: CRM/e-mail/webhook].
  // Sem destino configurado, o formulário não finge sucesso.
  if (!HAS_LEAD_DESTINATION) {
    throw new Error(
      'O envio ainda não está configurado. Fale conosco pelo WhatsApp enquanto o destino dos contatos é definido.',
    )
  }

  if (web3Fields?.botcheck) {
    throw new Error('Não foi possível enviar o formulário.')
  }

  const tasks = []
  if (WEB3FORMS_ACCESS_KEY) tasks.push(submitWeb3Form(web3Fields))
  if (HABLLA_WEBHOOK_URL) tasks.push(submitHabllaLead(habllaPayload))
  if (LEAD_WEBHOOK_URL) {
    tasks.push(postJson(LEAD_WEBHOOK_URL, habllaPayload, 'Não foi possível registrar o lead.'))
  }
  if (audience === 'patrocinador' && SPONSOR_WEBHOOK_URL) {
    tasks.push(
      postJson(SPONSOR_WEBHOOK_URL, habllaPayload, 'Não foi possível registrar o contato de patrocínio.'),
    )
  }

  if (tasks.length === 0) {
    throw new Error(
      'O envio ainda não está configurado. Fale conosco pelo WhatsApp enquanto o destino dos contatos é definido.',
    )
  }

  await Promise.all(tasks)
}
