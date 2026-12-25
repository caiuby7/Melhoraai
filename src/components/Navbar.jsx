import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { APP_LOGIN_URL } from '../config'
import { DEMO_CTA_LABEL, useDemoAccess } from '../contexts/DemoAccessContext'
import { track } from '../lib/analytics'
import Button from './Button'
import Logo from './Logo'

const LINKS = [
  { href: '/#solucoes', label: 'Soluções' },
  { href: '/#como-funciona', label: 'Como Funciona' },
  { href: '/#financiamento', label: 'Financiamento' },
  { href: '/#patrocinio', label: 'Patrocínio' },
  { href: '/#faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { openDemoAccess } = useDemoAccess()

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <a href="/" className="shrink-0 py-2" aria-label="MelhoraAi — início">
          <Logo />
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {APP_LOGIN_URL && (
            <Button href={APP_LOGIN_URL} variant="outline" size="sm">
              Entrar
            </Button>
          )}
          <button
            type="button"
            className="text-sm font-medium text-slate-600 transition hover:text-navy"
            onClick={openDemoAccess}
          >
            {DEMO_CTA_LABEL}
          </button>
          <Button
            href="/#contato"
            size="sm"
            onClick={() => track('cta_prefeitura', { origem: 'navbar' })}
          >
            Quero na minha cidade
          </Button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-navy lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-3" aria-label="Mobile">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 px-3 pb-3">
              {APP_LOGIN_URL && (
                <Button href={APP_LOGIN_URL} variant="outline">
                  Entrar
                </Button>
              )}
              <Button
                href="/#contato"
                onClick={() => {
                  setOpen(false)
                  track('cta_prefeitura', { origem: 'menu-mobile' })
                }}
              >
                Quero na minha cidade
              </Button>
              <button
                type="button"
                className="rounded-lg px-3 py-3 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
                onClick={() => {
                  setOpen(false)
                  openDemoAccess()
                }}
              >
                {DEMO_CTA_LABEL}
              </button>
              <a
                href="/#patrocinio"
                onClick={() => {
                  setOpen(false)
                  track('cta_patrocinador', { origem: 'menu-mobile' })
                }}
                className="rounded-lg px-3 py-3 text-center text-sm font-semibold text-action"
              >
                Falar sobre patrocínio
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
