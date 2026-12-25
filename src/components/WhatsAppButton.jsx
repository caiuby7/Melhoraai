import { WHATSAPP_DISPLAY, WHATSAPP_DEMO_TEXT, whatsappUrl } from '../config'
import { track } from '../lib/analytics'
import WhatsAppIcon from './WhatsAppIcon'

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl(WHATSAPP_DEMO_TEXT)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp ${WHATSAPP_DISPLAY}`}
      onClick={() => track('cta_whatsapp', { origem: 'botao-flutuante' })}
      className="fixed bottom-4 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-float transition duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}
