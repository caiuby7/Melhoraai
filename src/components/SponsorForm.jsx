import { useState } from 'react'
import { track } from '../lib/analytics'
import { submitLandingLead } from '../lib/hablla'
import Button from './Button'
import PrivacyConsent from './PrivacyConsent'

const INITIAL = {
  name: '',
  empresa: '',
  cargo: '',
  email: '',
  whatsapp: '',
  regiao: '',
  tipoApoio: '',
  mensagem: '',
  privacy: false,
  botcheck: '',
}

const TIPOS = [
  'Patrocínio institucional',
  'Apoio a uma cidade ou região',
  'Apoio a comunicação do projeto',
  'Outro formato — quero conversar',
]

const field =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 transition focus:border-action focus:ring-2 focus:ring-action/20'

export default function SponsorForm() {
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
    if (!form.name.trim()) next.name = 'Informe o nome.'
    if (!form.empresa.trim()) next.empresa = 'Informe a empresa ou organização.'
    if (!form.cargo.trim()) next.cargo = 'Informe o cargo.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Informe um e-mail válido.'
    if (!form.whatsapp.trim()) next.whatsapp = 'Informe o WhatsApp.'
    if (!form.regiao.trim()) next.regiao = 'Informe a cidade ou região de interesse.'
    if (!form.tipoApoio) next.tipoApoio = 'Selecione o tipo de apoio pretendido.'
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
      'Contato de patrocínio — MelhoraAi',
      `Nome: ${form.name}`,
      `Empresa: ${form.empresa}`,
      `Cargo: ${form.cargo}`,
      `E-mail: ${form.email}`,
      `WhatsApp: ${form.whatsapp}`,
      `Cidade/região: ${form.regiao}`,
      `Tipo de apoio: ${form.tipoApoio}`,
      `Mensagem: ${form.mensagem || '—'}`,
      'Ciência da Política de Privacidade: sim',
    ].join('\n')

    try {
      await submitLandingLead({
        audience: 'patrocinador',
        web3Fields: {
          subject: 'Patrocínio MelhoraAi',
          from_name: form.name,
          name: form.name,
          email: form.email,
          empresa: form.empresa,
          cargo: form.cargo,
          whatsapp: form.whatsapp,
          regiao: form.regiao,
          tipo_apoio: form.tipoApoio,
          message: composed,
          botcheck: form.botcheck,
        },
        habllaPayload: {
          origem: 'landing-patrocinio',
          name: form.name,
          email: form.email,
          phone: form.whatsapp,
          cargo: form.cargo,
          empresa: form.empresa,
          municipio: form.regiao,
          tipoApoio: form.tipoApoio,
          mensagem: form.mensagem,
        },
      })
      track('form_patrocinador_submit', { origem: 'landing-patrocinio' })
      setStatus('ok')
      setMessage('Recebemos seu contato. A equipe retorna para conversar sobre formatos de apoio.')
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

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Nome
        <input className={field} name="name" value={form.name} onChange={onChange} autoComplete="name" required aria-invalid={Boolean(errors.name)} />
        {errors.name && <span className="font-normal text-red-600">{errors.name}</span>}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Empresa
          <input className={field} name="empresa" value={form.empresa} onChange={onChange} autoComplete="organization" required aria-invalid={Boolean(errors.empresa)} />
          {errors.empresa && <span className="font-normal text-red-600">{errors.empresa}</span>}
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Cargo
          <input className={field} name="cargo" value={form.cargo} onChange={onChange} autoComplete="organization-title" required aria-invalid={Boolean(errors.cargo)} />
          {errors.cargo && <span className="font-normal text-red-600">{errors.cargo}</span>}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          E-mail
          <input className={field} type="email" name="email" value={form.email} onChange={onChange} autoComplete="email" required aria-invalid={Boolean(errors.email)} />
          {errors.email && <span className="font-normal text-red-600">{errors.email}</span>}
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          WhatsApp
          <input className={field} name="whatsapp" value={form.whatsapp} onChange={onChange} inputMode="tel" autoComplete="tel" required aria-invalid={Boolean(errors.whatsapp)} />
          {errors.whatsapp && <span className="font-normal text-red-600">{errors.whatsapp}</span>}
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Cidade ou região de interesse
        <input className={field} name="regiao" value={form.regiao} onChange={onChange} required aria-invalid={Boolean(errors.regiao)} />
        {errors.regiao && <span className="font-normal text-red-600">{errors.regiao}</span>}
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Tipo de apoio pretendido
        <select className={field} name="tipoApoio" value={form.tipoApoio} onChange={onChange} required aria-invalid={Boolean(errors.tipoApoio)}>
          <option value="">Selecione</option>
          {TIPOS.map((tipo) => (
            <option key={tipo} value={tipo}>
              {tipo}
            </option>
          ))}
        </select>
        {errors.tipoApoio && <span className="font-normal text-red-600">{errors.tipoApoio}</span>}
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Mensagem
        <textarea className={`${field} min-h-[110px]`} name="mensagem" value={form.mensagem} onChange={onChange} />
      </label>

      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Não preencher
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={form.botcheck} onChange={onChange} />
        </label>
      </div>

      <PrivacyConsent id="privacy-sponsor" checked={form.privacy} onChange={onChange} error={errors.privacy} />

      <Button type="submit" className="w-full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Quero apoiar o projeto'}
      </Button>

      {message && (
        <p className={`text-sm ${status === 'ok' ? 'text-action' : 'text-red-600'}`} role={status === 'ok' ? 'status' : 'alert'}>
          {message}
        </p>
      )}
    </form>
  )
}
