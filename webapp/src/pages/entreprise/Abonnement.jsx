import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { payMethods } from '../../data/entreprise.js'
import { usePricing } from '../../context/PricingContext.jsx'

export default function Abonnement() {
  const { plans } = usePricing()
  const [step, setStep] = useState('choose') // choose | pay | success
  const [plan, setPlan] = useState(null)
  const [method, setMethod] = useState('om')

  const selected = plan || { name: 'Premium', price: '2 500 000', period: 'FCFA / an' }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Abonnement & paiement</h1>
      </div>

      {step === 'choose' && (
        <Stagger className="grid grid-cols-4 gap-4">
          {plans.map((p) => (
            <StaggerItem key={p.id}>
              <Card
                className="p-5.5 relative flex flex-col h-full"
                style={p.current ? { border: '2px solid #1f2a6b' } : undefined}
              >
                {p.current && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-navy text-white text-[10.5px] font-bold px-3 py-1 rounded-full whitespace-nowrap">
                    OFFRE ACTUELLE
                  </span>
                )}
                <div className="text-[15px] font-extrabold" style={{ color: p.accent }}>{p.name}</div>
                <div className="my-2.5">
                  <span className="text-2xl font-extrabold tabular-nums">{p.price}</span>
                </div>
                <div className="text-xs text-muted min-h-4">{p.period}</div>
                <div className="h-px bg-[#f0f1f5] my-4" />
                <div className="flex flex-col gap-2 flex-1">
                  {p.feats.map((f) => (
                    <div key={f} className="flex items-start gap-2 text-[12.5px] text-[#4a5266]">
                      <Icon name="CheckCircle" size={15} color="#3f9540" className="shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
                <button
                  disabled={p.current}
                  onClick={() => { setPlan(p); setStep('pay') }}
                  className="mt-4 py-2.5 rounded-[10px] border-none font-bold text-[13px] cursor-pointer"
                  style={{ background: p.current ? '#eef0f4' : p.accent, color: p.current ? '#6a7288' : '#fff' }}
                >
                  {p.current ? 'Offre actuelle' : 'Choisir cette offre'}
                </button>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      )}

      {step === 'pay' && (
        <div className="grid gap-4 max-w-[900px]" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
          <Card className="p-6">
            <h3 className="font-heading text-[15px] font-bold mb-4">Choisissez un moyen de paiement</h3>
            <div className="flex flex-col gap-2.5">
              {payMethods.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className="flex items-center gap-3 px-4 py-3.5 rounded-xl cursor-pointer"
                  style={{ border: method === m.id ? '2px solid #1f2a6b' : '1px solid #e5e8f0', background: method === m.id ? '#f5f7ff' : '#fff' }}
                >
                  <div
                    className="w-4.5 h-4.5 rounded-full shrink-0"
                    style={{ border: method === m.id ? '5px solid #1f2a6b' : '2px solid #c8cdda' }}
                  />
                  <span className="flex-1 text-[13.5px] font-semibold">{m.label}</span>
                  <span className="text-[10.5px] font-extrabold text-muted bg-panel px-2 py-1 rounded-md tracking-wide">{m.tag}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 px-3.5 py-3 bg-green-light rounded-[10px] text-xs" style={{ color: '#2e7031' }}>
              <Icon name="LockSimple" size={16} />
              <span>Aucune donnée de carte ni code mobile money n'est stockée — saisie exclusivement chez l'agrégateur certifié PCI-DSS.</span>
            </div>
          </Card>
          <Card className="p-6 self-start">
            <h3 className="font-heading text-[15px] font-bold mb-4">Récapitulatif</h3>
            <div className="flex justify-between text-[13px] py-2">
              <span className="text-muted">Offre {selected.name}</span>
              <span className="font-bold">{selected.price}</span>
            </div>
            <div className="flex justify-between text-[13px] py-2 border-b border-[#f0f1f5]">
              <span className="text-muted">Période</span>
              <span className="font-semibold">{selected.period}</span>
            </div>
            <div className="flex justify-between text-[15px] py-3.5 pb-4.5 font-extrabold">
              <span>Total</span>
              <span>{selected.price} FCFA</span>
            </div>
            <button
              onClick={() => setStep('success')}
              className="w-full py-3.5 border-none bg-orange text-white rounded-[10px] font-bold text-sm cursor-pointer"
            >
              Payer maintenant
            </button>
            <button
              onClick={() => { setStep('choose'); setPlan(null) }}
              className="w-full mt-2 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer"
            >
              ← Retour aux offres
            </button>
          </Card>
        </div>
      )}

      {step === 'success' && (
        <Card className="max-w-[520px] mx-auto p-10 text-center">
          <div className="w-18 h-18 rounded-full bg-green-light flex items-center justify-center mx-auto mb-4.5 text-green" style={{ width: 72, height: 72 }}>
            <Icon name="CheckCircle" size={40} />
          </div>
          <h2 className="font-heading text-xl font-extrabold mb-2">Paiement confirmé</h2>
          <p className="mb-1.5 text-muted text-sm">
            Votre abonnement <strong className="text-ink">{selected.name}</strong> est activé automatiquement.
          </p>
          <p className="mb-5.5 text-[12.5px] text-faint font-mono">
            Reçu #TX-9842 · confirmé par webhook signé · reçu envoyé par e-mail
          </p>
          <a href="/entreprise/fiche" className="inline-block px-6 py-3 border-none bg-navy text-white rounded-[10px] font-bold text-[13px]">
            Retour à ma fiche
          </a>
        </Card>
      )}
    </div>
  )
}
