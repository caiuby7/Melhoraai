import { ANALYTICS_ID, ANALYTICS_PROVIDER } from '../config'

let loaded = false

export function initAnalytics() {
  if (loaded || typeof window === 'undefined') return
  if (!ANALYTICS_ID || !ANALYTICS_PROVIDER) return

  window.dataLayer = window.dataLayer || []

  if (ANALYTICS_PROVIDER === 'ga4') {
    const script = document.createElement('script')
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ANALYTICS_ID)}`
    document.head.appendChild(script)
    window.gtag = function gtag() {
      window.dataLayer.push(arguments)
    }
    window.gtag('js', new Date())
    window.gtag('config', ANALYTICS_ID, { anonymize_ip: true })
  }

  loaded = true
}

export function track(event, payload = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...payload })
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, payload)
  }
}
