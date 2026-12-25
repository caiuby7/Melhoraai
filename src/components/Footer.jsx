import { Link } from 'react-router-dom'
import {
  ADMIN_LOGIN_URL,
  BRAND_NAME,
  INSTITUTIONAL,
  WHATSAPP_DISPLAY,
  whatsappUrl,
} from '../config'
import { track } from '../lib/analytics'
import Logo from './Logo'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-800 bg-navy text-slate-300">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <span className="inline-flex rounded-xl bg-white px-3 py-2">
            <Logo />
          </span>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Gestão urbana para prefeituras. No modelo atual, a licença do software é gratuita para
            o município elegível, conforme formalização; a operação é viabilizada por patrocinadores.
          </p>
          <ul className="mt-4 space-y-1 text-sm text-slate-400">
            <li>Razão social: {INSTITUTIONAL.razaoSocial}</li>
            <li>CNPJ: {INSTITUTIONAL.cnpj}</li>
            <li>Cidade/UF: {INSTITUTIONAL.cidadeUf}</li>
            <li>E-mail: {INSTITUTIONAL.email}</li>
            <li>Redes sociais: {INSTITUTIONAL.redes}</li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Navegação</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a className="hover:text-white" href="/#solucoes">Soluções</a></li>
            <li><a className="hover:text-white" href="/#financiamento">Como funciona o financiamento</a></li>
            <li><a className="hover:text-white" href="/#patrocinio">Seja patrocinador</a></li>
            <li><a className="hover:text-white" href="/#contato">Agendar apresentação</a></li>
            <li>
              <a
                className="hover:text-white"
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('cta_whatsapp', { origem: 'rodape' })}
              >
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Institucional</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/sobre">Sobre</Link></li>
            <li><Link className="hover:text-white" to="/termos">Termos de Uso</Link></li>
            <li><Link className="hover:text-white" to="/privacidade">Política de Privacidade</Link></li>
            {ADMIN_LOGIN_URL ? (
              <li><a className="hover:text-white" href={ADMIN_LOGIN_URL}>Acesso Administrativo</a></li>
            ) : (
              <li>
                <a className="hover:text-white" href="/#contato">
                  Acesso restrito a municípios parceiros
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
        Copyright © {year} {BRAND_NAME} — Soluções Tecnológicas para Gestão Pública.
      </div>
    </footer>
  )
}
