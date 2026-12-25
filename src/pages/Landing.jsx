import { useState } from 'react'
import IndicateCityForm from '../components/IndicateCityForm'
import LeadForm from '../components/LeadForm'
import Modal from '../components/Modal'
import Seo from '../components/Seo'
import { BRAND_NAME, SITE_URL } from '../config'
import Benefits from '../sections/Benefits'
import CitizensCta from '../sections/CitizensCta'
import Faq from '../sections/Faq'
import Funding from '../sections/Funding'
import Hero from '../sections/Hero'
import HowItWorks from '../sections/HowItWorks'
import LeadCapture from '../sections/LeadCapture'
import ProductPreview from '../sections/ProductPreview'
import Sponsor from '../sections/Sponsor'

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-melhoraai.png`,
    },
    {
      '@type': 'SoftwareApplication',
      name: BRAND_NAME,
      applicationCategory: 'GovernmentApplication',
      operatingSystem: 'Web',
      description:
        'Plataforma de zeladoria e gestão urbana. Licença gratuita para prefeituras no modelo atual, financiada por patrocinadores.',
    },
  ],
}

export default function Landing() {
  const [leadOpen, setLeadOpen] = useState(false)
  const [indicateOpen, setIndicateOpen] = useState(false)

  return (
    <>
      <Seo
        title="MelhoraAi — Gestão urbana inteligente para prefeituras"
        description="MelhoraAi: o cidadão registra ocorrências de zeladoria e a prefeitura acompanha em mapa e indicadores. No modelo atual, a licença do software é gratuita para prefeituras elegíveis, conforme formalização, e o projeto é financiado por patrocinadores."
        path="/"
        jsonLd={JSON_LD}
      />
      <Hero onOpenLead={() => setLeadOpen(true)} />
      <Benefits />
      <ProductPreview />
      <HowItWorks />
      <Funding />
      <Sponsor />
      <CitizensCta onOpenIndicate={() => setIndicateOpen(true)} />
      <LeadCapture />
      <Faq />

      <Modal open={leadOpen} onClose={() => setLeadOpen(false)} title="Agendar apresentação">
        <p className="mb-5 text-sm text-slate-600">
          Preencha os dados abaixo. A equipe MelhoraAi retorna com uma apresentação para o município.
        </p>
        <LeadForm compact />
      </Modal>

      <Modal
        open={indicateOpen}
        onClose={() => setIndicateOpen(false)}
        title="Indique sua prefeitura"
      >
        <p className="mb-5 text-sm text-slate-600">
          Informe o município e o estado. O uso pelo cidadão depende da adesão da gestão local.
        </p>
        <IndicateCityForm />
      </Modal>
    </>
  )
}
