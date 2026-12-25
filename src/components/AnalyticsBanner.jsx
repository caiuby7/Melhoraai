import { useEffect, useState } from 'react'
import { HAS_ANALYTICS } from '../config'
import { getAnalyticsConsent, initAnalytics, setAnalyticsConsent } from '../lib/analytics'

export default function AnalyticsBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!HAS_ANALYTICS) return
    const consent = getAnalyticsConsent()
    if (consent === 'granted') initAnalytics()
    if (consent === 'unset') setVisible(true)
  }, [])

  if (!visible) return null

  const choose = (value) => {
    setAnalyticsConsent(value)
    setVisible(false)
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white p-4 shadow-float"
      role="dialog"
      aria-labelledby="analytics-consent-title"
      aria-describedby="analytics-consent-text"
    >
      <div className="container-page flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p id="analytics-consent-title" className="text-sm font-semibold text-navy">
            Medição de audiência
          </p>
          <p id="analytics-consent-text" className="mt-1 text-sm leading-relaxed text-slate-600">
            Com o seu consentimento, usamos medição agregada de visitas e cliques. Você pode recusar.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-navy"
            onClick={() => choose('denied')}
          >
            Recusar
          </button>
          <button
            type="button"
            className="rounded-lg bg-action px-4 py-2 text-sm font-semibold text-white"
            onClick={() => choose('granted')}
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  )
}
