const trimSlash = (value) => (value || '').replace(/\/$/, '')

/** Aceita só URL https pública. Endereços locais e http nunca entram no site. */
export function publicHttpsUrl(value) {
  const raw = trimSlash((value || '').trim())
  if (!raw) return ''
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:') return ''
    const host = url.hostname.toLowerCase()
    if (!host.includes('.') || host === '127.0.0.1' || host.endsWith('.local')) return ''
    return trimSlash(url.toString())
  } catch {
    return ''
  }
}

export const BRAND_NAME = 'MelhoraAi'
export const SITE_URL = 'https://www.melhoraai.com.br'

export const DEMO_URL = publicHttpsUrl(import.meta.env.VITE_DEMO_URL)
export const HAS_PUBLIC_DEMO = Boolean(DEMO_URL)

const APP_URL = publicHttpsUrl(import.meta.env.VITE_APP_URL)

export const APP_LOGIN_URL =
  publicHttpsUrl(import.meta.env.VITE_APP_LOGIN_URL) ||
  (APP_URL ? `${APP_URL}/login-prefeitura` : '')

// O site publicado usa o mesmo login municipal para "Acesso Administrativo".
// Não inventar outro caminho. URL própria só entra por VITE_ADMIN_LOGIN_URL.
export const ADMIN_LOGIN_URL =
  publicHttpsUrl(import.meta.env.VITE_ADMIN_LOGIN_URL) || APP_LOGIN_URL

export const LOGIN_URL = APP_LOGIN_URL

// Chave pública já usada no site em produção. Preferir VITE_WEB3FORMS_ACCESS_KEY no deploy.
export const WEB3FORMS_ACCESS_KEY = (
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '4d8ffb67-b1d1-4164-afc3-765570b80b1b'
).trim()

export const HABLLA_WEBHOOK_URL = (import.meta.env.VITE_HABLLA_WEBHOOK_URL || '').trim()
export const SPONSOR_WEBHOOK_URL = (import.meta.env.VITE_SPONSOR_WEBHOOK_URL || '').trim()
export const LEAD_WEBHOOK_URL = (import.meta.env.VITE_LEAD_WEBHOOK_URL || '').trim()

export const HAS_LEAD_DESTINATION = Boolean(
  WEB3FORMS_ACCESS_KEY || HABLLA_WEBHOOK_URL || LEAD_WEBHOOK_URL || SPONSOR_WEBHOOK_URL,
)

export const ANALYTICS_PROVIDER = (import.meta.env.VITE_ANALYTICS_PROVIDER || '').trim()
export const ANALYTICS_ID = (import.meta.env.VITE_ANALYTICS_ID || '').trim()
export const HAS_ANALYTICS = Boolean(ANALYTICS_PROVIDER && ANALYTICS_ID)

export const VIDEO_URL =
  import.meta.env.VITE_VIDEO_URL || '/videos/comercial-prefeitos.mp4'

export const WHATSAPP_NUMBER =
  (import.meta.env.VITE_WHATSAPP_NUMBER || '5541988005336').replace(/\D/g, '')

export const WHATSAPP_DISPLAY = '(41) 98800-5336'

export const WHATSAPP_DEMO_TEXT =
  'Olá, quero agendar uma apresentação do MelhoraAi para a prefeitura.'

export const WHATSAPP_SPONSOR_TEXT =
  'Olá, quero conversar sobre patrocínio do MelhoraAi.'

export const INSTITUTIONAL = {
  razaoSocial: '[PREENCHER]',
  cnpj: '[PREENCHER]',
  cidadeUf: '[PREENCHER]',
  email: '[PREENCHER]',
  redes: '[PREENCHER]',
}

export function whatsappUrl(text) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`
  if (!text) return base
  return `${base}?text=${encodeURIComponent(text)}`
}
