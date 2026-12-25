import { Link } from 'react-router-dom'

export default function PrivacyConsent({ id, checked, onChange, error }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
        <input
          id={id}
          name="privacy"
          type="checkbox"
          checked={checked}
          onChange={onChange}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-erro` : undefined}
          className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 text-action focus:ring-action"
        />
        <span>
          Li e estou ciente da{' '}
          <Link to="/privacidade" className="font-medium text-action hover:underline">
            Política de Privacidade
          </Link>{' '}
          e dos{' '}
          <Link to="/termos" className="font-medium text-action hover:underline">
            Termos de Uso
          </Link>
          .
        </span>
      </label>
      {error && (
        <p id={`${id}-erro`} className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
