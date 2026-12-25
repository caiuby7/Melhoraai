import { useState } from 'react'
import { UFS } from '../data/ufs'
import { submitLandingLead } from '../lib/hablla'
import Button from './Button'
import PrivacyConsent from './PrivacyConsent'

const INITIAL = {
  municipio: '',
  uf: '',
  contato: '',
  privacy: false,
  botcheck: '',
}

const field = 'w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-navy placeholder:text-slate-400 transition focus:border-action focus:ring-2 focus:ring-action/20'

export default function IndicateCityForm({ onSuccess }) {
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
    if (!form.municipio.trim()) next.municipio = 'Informe o município.'
    if (!form.uf) next.uf = 'Selecione a UF.'
    if (!form.contato.trim()) next.contato = 'Informe um WhatsApp ou e-mail.'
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
      'Indicação de prefeitura pelo cidadão — MelhoraAi',
      `Município / UF: ${form.municipio} / ${form.uf}`,
      `Contato: ${form.contato}`,
      'Ciência da Política de Privacidade: sim',
    ].join('\n')

    const looksLikeEmail = form.contato.includes('@')
    const name = `Cidadão de ${form.municipio}/${form.uf}`
    const email = looksLikeEmail ? form.contato : 'noreply@melhoraai.com.br'
    const phone = looksLikeEmail ? '' : form.contato

    try {
      await submitLandingLead({
        web3Fields: {
          subject: 'Indicação de prefeitura — MelhoraAi',
          from_name: `Cidadão de ${form.municipio}`,
          name,
          email,
          municipio: form.municipio,
          uf: form.uf,
          contato: form.contato,
          message: composed,
          botcheck: form.botcheck,
        },
        habllaPayload: {
          origem: 'landing-indicacao',
          name,
          email,
          phone,
          municipio: form.municipio,
          uf: form.uf,
          contato: form.contato,
        },
      })
      setStatus('ok')
      setMessage('Obrigado! Vamos considerar sua cidade na fila de apresentação. O uso pelo cidadão depende da adesão do município.')
      setForm(INITIAL)
      setErrors({})
      onSuccess?.()
    } catch (error) {
      setStatus('err')
      setMessage(
        error.message === 'Failed to fetch'
          ? 'Não foi possível enviar agora. Tente novamente.'
          : error.message || 'Não foi possível enviar. Tente novamente.',
      )
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Município
        <input className={field} name="municipio" value={form.municipio} onChange={onChange} required aria-invalid={Boolean(errors.municipio)} />
        {errors.municipio && <span className="font-normal text-red-600">{errors.municipio}</span>}
      </label>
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
        Seu WhatsApp ou e-mail
        <input
          className={field}
          name="contato"
          value={form.contato}
          onChange={onChange}
          placeholder="Para retornarmos o contato"
          required
          aria-invalid={Boolean(errors.contato)}
        />
        {errors.contato && <span className="font-normal text-red-600">{errors.contato}</span>}
      </label>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Não preencher
          <input type="text" name="botcheck" tabIndex={-1} autoComplete="off" value={form.botcheck} onChange={onChange} />
        </label>
      </div>
      <PrivacyConsent id="privacy-indicate" checked={form.privacy} onChange={onChange} error={errors.privacy} />
      <Button type="submit" className="w-full" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Indicar prefeitura'}
      </Button>
      {message && (
        <p className={`text-sm ${status === 'ok' ? 'text-action' : 'text-red-600'}`} role={status === 'ok' ? 'status' : 'alert'}>
          {message}
        </p>
      )}
    </form>
  )
}
