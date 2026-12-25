import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { DEMO_URL, HAS_PUBLIC_DEMO } from '../config'
import { track } from '../lib/analytics'

const DemoAccessContext = createContext(null)

export function DemoAccessProvider({ children }) {
  const [open, setOpen] = useState(false)

  const openDemoAccess = useCallback(() => {
    track('cta_demo', { destino: HAS_PUBLIC_DEMO ? 'demo' : 'solicitacao' })
    if (HAS_PUBLIC_DEMO) {
      window.open(DEMO_URL, '_blank', 'noopener,noreferrer')
      return
    }
    setOpen(true)
  }, [])

  const closeDemoAccess = useCallback(() => setOpen(false), [])

  const value = useMemo(
    () => ({ open, openDemoAccess, closeDemoAccess, hasPublicDemo: HAS_PUBLIC_DEMO }),
    [open, openDemoAccess, closeDemoAccess],
  )

  return <DemoAccessContext.Provider value={value}>{children}</DemoAccessContext.Provider>
}

export function useDemoAccess() {
  const context = useContext(DemoAccessContext)
  if (!context) {
    throw new Error('useDemoAccess precisa estar dentro de DemoAccessProvider')
  }
  return context
}

export const DEMO_CTA_LABEL = HAS_PUBLIC_DEMO
  ? 'Ver Prefeitura Demo'
  : 'Solicitar acesso à demonstração'
