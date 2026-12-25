import { useDemoAccess } from '../contexts/DemoAccessContext'
import DemoAccessForm from './DemoAccessForm'
import Modal from './Modal'

export default function DemoAccessModal() {
  const { open, closeDemoAccess, hasPublicDemo } = useDemoAccess()
  if (hasPublicDemo) return null

  return (
    <Modal open={open} onClose={closeDemoAccess} title="Solicitar acesso à demonstração">
      <p className="mb-5 text-sm text-slate-600">
        Não há demonstração pública aberta neste momento. Informe seus dados: a equipe libera o
        acesso após o cadastro.
      </p>
      <DemoAccessForm compact />
    </Modal>
  )
}
