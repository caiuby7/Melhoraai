import { useState } from 'react'
import { CheckCircle2, Mail } from 'lucide-react'
import { CARGOS, UFS } from '../data/ufs'
import { track } from '../lib/analytics'
import { submitLandingLead } from '../lib/hablla'
import Button from './Button'
import PrivacyConsent from './PrivacyConsent'

const INITIAL = {
  name: '',
  cargo: '',
  municipio: '',
  uf: '',
  whatsapp: '',
  email: '',
  privacy: false,
  botcheck: '',
}

const SUCCESS_MESSAGE =
  'Recebemos sua solicitação. A equipe libera o acesso à demonstração após o cadastro.'

const field =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 transition focus:border-action focus:ring-2 focus:ring-action/20'

export default function DemoAccessForm({ compact = false }) {
  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})

  const onChange = (event) => {
    const { name, value, type, checked } = event.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Informe o nome completo.'
    if (!form.cargo) next.cargo = 'Selecione o cargo.'
    if (!form.municipio.trim()) next.municipio = 'Informe o município.'
    if (!form.uf) next.uf = 'Selecione a UF.'
    if (!form.whatsapp.trim()) next.whatsapp = 'Informe o WhatsApp.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Informe um e-mail válido.'
    if (!form.privacy) next.privacy = 'É preciso declarar ciência da Política de Privacidade.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setMessage('')
    if (!validate()) {
      setStatus('err')
      setMessage('Revise os campos destacados antes de enviar.')
      return
    }
    setStatus('sending')

    const composed = [
      'Pedido de acesso à demonstração — MelhoraAi',
      `Nome: ${form.name}`,
      `Cargo: ${form.cargo}`,
      `Município / UF: ${form.municipio} / ${form.uf}`,
      `WhatsApp: ${form.whatsapp}`,
      `E-mail: ${form.email}`,
      'A equipe libera o acesso após o cadastro.',
    ].join('\n')

    try {
      await submitLandingLead({
        web3Fields: {
          subject: 'Acesso à demonstração — MelhoraAi',
          from_name: form.name,
          name: form.name,
          email: form.email,
          cargo: form.cargo,
          municipio: form.municipio,
          uf: form.uf,
          whatsapp: form.whatsapp,
          message: composed,
          botcheck: form.botcheck,
        },
        habllaPayload: {
          origem: 'landing-demo',
          name: form.name,
          email: form.email,
          phone: form.whatsapp,
          cargo: form.cargo,
          municipio: form.municipio,
          uf: form.uf,
        },
      })
      track('form_demo_submit', { origem: 'landing-demo' })
      setStatus('ok')
      setMessage(SUCCESS_MESSAGE)
      setForm(INITIAL)
      setErrors({})
    } catch (error) {
      setStatus('err')
      setMessage(
        error.message === 'Failed to fetch'
          ? 'Não foi possível enviar agora. Tente novamente ou fale no WhatsApp.'
          : error.message || 'Não foi possível enviar. Tente novamente ou fale no WhatsApp.',
      )
    }
  }

  if (status === 'ok') {
    return (
      <div className="rounded-xl border border-emerald-100 bg-action-soft px-4 py-5 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-action" />
        <p className="mt-3 text-sm font-semibold text-navy">Solicitação enviada</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{message}</p>
        <p className="mt-3 inline-flex items-center justify-center gap-2 text-xs text-slate-500">
          <Mail className="h-4 w-4" />
          A equipe entra em contato pelo e-mail informado
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Nome completo
        <input className={field} name="name" value={form.name} onChange={onChange} autoComplete="name" required aria-invalid={Boolean(errors.name)} />
        {errors.name && <span className="font-normal text-red-600">{errors.name}</span>}
      </label>

      <div className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Cargo
          <select className={field} name="cargo" value={form.cargo} onChange={onChange} required aria-invalid={Boolean(errors.cargo)}>
            <option value="">Selecione</option>
            {CARGOS.map((cargo) => (
              <option key={cargo} value={cargo}>
                {cargo}
              </option>
            ))}
          </select>
          {errors.cargo && <span className="font-normal text-red-600">{errors.cargo}</span>}
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Município
          <input className={field} name="municipio" value={form.municipio} onChange={onChange} required aria-invalid={Boolean(errors.municipio)} />
          {errors.municipio && <span className="font-normal text-red-600">{errors.municipio}</span>}
        </label>
      </div>

      <div className={`grid gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Estado
          <select className={field} name="uf" value={form.uf} onChange={onChange} required aria-invalid={Boolean(errors.uf)}>
            <option value="">UF</option>
            {UFS.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>
          {errors.uf && <span className="font-normal text-red-600">{errors.uf}</span>}
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          WhatsApp
          <input className={field} name="whatsapp" value={form.whatsapp} onChange={onChange} inputMode="tel" required aria-invalid={Boolean(errors.whatsapp)} />
          {errors.whatsapp && <span className="font-normal text-red-600">{errors.whatsapp}</span>}
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        E-mail institucional
        <input className={field} type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" required aria-invalid={Boolean(errors.email)} />
        {errors.email && <span className="font-normal text-red-600">{errors.email}</span>}
      </label>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Não preencher
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={form.botcheck} onChange={onChange} />
        </label>
      </div>

      <PrivacyConsent id="privacy-demo" checked={form.privacy} onChange={onChange} error={errors.privacy} />

      <Button type="submit" className="w-full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Solicitar acesso à demonstração'}
      </Button>

      {message && (
        <p className="text-sm text-red-600" role="alert">
          {message}
        </p>
      )}
    </form>
  )
}
