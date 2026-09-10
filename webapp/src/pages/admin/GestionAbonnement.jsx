import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import { usePricing } from '../../context/PricingContext.jsx'
import { useAdminData } from '../../context/AdminDataContext.jsx'
import { formatAmount } from '../../lib/format.js'

export default function GestionAbonnement() {
  const { plans, updatePlanPrice } = usePricing()
  const { logAction } = useAdminData()

  const [priceDrafts, setPriceDrafts] = useState(() => Object.fromEntries(plans.map((p) => [p.id, p.price])))
  const [savedPlanId, setSavedPlanId] = useState(null)

  const savePrice = (id) => {
    const plan = plans.find((p) => p.id === id)
    updatePlanPrice(id, priceDrafts[id])
    logAction('Tarification', 'Tarif modifié', plan?.name ?? id, `${plan?.price} → ${priceDrafts[id]} FCFA`)
    setSavedPlanId(id)
  }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Gestion abonnement</h1>
        <p className="mt-1.5 text-muted text-sm">Tarification des offres Enregistrée / Adhérente / Premium / Platinium.</p>
      </div>

      <Card className="p-5.5">
        <h3 className="font-heading text-[15px] font-bold mb-1">Tarification des offres</h3>
        <p className="mb-4 text-[12.5px] text-muted">Les montants ajustés ici sont répercutés immédiatement sur l'écran Abonnement & paiement de l'Espace Entreprise.</p>

        <div className="flex flex-col gap-3">
          {plans.map((p) => (
            <div key={p.id} className="grid gap-3 items-center px-4 py-3.5 border border-border rounded-[10px]" style={{ gridTemplateColumns: '1.2fr 1.4fr 1fr auto' }}>
              <span className="text-[13.5px] font-extrabold" style={{ color: p.accent }}>{p.name}</span>
              {p.id === 'enregistree' ? (
                <span className="text-[13px] text-muted">Offre gratuite — tarif non modifiable</span>
              ) : (
                <input
                  value={priceDrafts[p.id]}
                  onChange={(e) => { setPriceDrafts((d) => ({ ...d, [p.id]: formatAmount(e.target.value) })); setSavedPlanId(null) }}
                  className="px-3.5 py-2 border border-[#d6dae6] rounded-lg text-sm font-mono tabular-nums"
                />
              )}
              <span className="text-[12.5px] text-faint">{p.period || '—'}</span>
              {p.id === 'enregistree' ? (
                <span />
              ) : (
                <button
                  onClick={() => savePrice(p.id)}
                  className="px-3.5 py-2 border-none bg-navy text-white rounded-lg font-bold text-[12.5px] cursor-pointer whitespace-nowrap"
                >
                  {savedPlanId === p.id ? 'Enregistré ✓' : 'Enregistrer'}
                </button>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
