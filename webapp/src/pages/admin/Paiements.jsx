import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Badge from '../../components/ui/Badge.jsx'
import SearchInput from '../../components/ui/SearchInput.jsx'
import FilterPills from '../../components/ui/FilterPills.jsx'
import Drawer from '../../components/ui/Drawer.jsx'
import DonutChart from '../../components/ui/DonutChart.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { payStats, TX_STATUS_STYLE } from '../../data/admin.js'
import { useAdminData } from '../../context/AdminDataContext.jsx'

const STATUS_OPTIONS = ['Toutes', 'Confirmé', 'Échoué', 'En attente', 'Impayé']

export default function Paiements() {
  const { transactions, sendRelance, refundTx } = useAdminData()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('Toutes')
  const [selectedId, setSelectedId] = useState(null)

  const filtered = transactions.filter((t) => {
    const needle = search.trim().toLowerCase()
    const matchesSearch = !needle || `${t.id} ${t.comp}`.toLowerCase().includes(needle)
    const matchesStatus = status === 'Toutes' || t.status === status
    return matchesSearch && matchesStatus
  })

  const selected = transactions.find((t) => t.id === selectedId) || null
  const canRelance = selected && ['Échoué', 'En attente', 'Impayé'].includes(selected.status)
  const canRefund = selected && selected.status === 'Confirmé'

  const statusBreakdown = Object.keys(TX_STATUS_STYLE)
    .map((status) => ({ status, count: transactions.filter((t) => t.status === status).length, color: TX_STATUS_STYLE[status].color }))
    .filter((s) => s.count > 0)

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Back-office paiements</h1>
        <p className="mt-1.5 text-muted text-sm">Suivi des paiements, échecs, impayés et relances — rapprochement agrégateur.</p>
      </div>

      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr 1.1fr' }}>
        {payStats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} sub={s.unit} subColor="#9aa1b4" />
        ))}
        <Card className="p-4 flex items-center gap-3.5">
          <DonutChart
            labels={statusBreakdown.map((s) => s.status)}
            data={statusBreakdown.map((s) => s.count)}
            colors={statusBreakdown.map((s) => s.color)}
            height={72}
            cutout="62%"
          />
          <div className="flex flex-col gap-1 min-w-0">
            {statusBreakdown.map((s) => (
              <div key={s.status} className="flex items-center gap-1.5 text-[11px] text-[#4a5266]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
                <span className="truncate">{s.status}</span>
                <span className="font-bold text-ink ml-auto">{s.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="flex items-center gap-3 mb-3.5 flex-wrap">
        <SearchInput value={search} onChange={setSearch} placeholder="Rechercher une transaction, une entreprise…" />
        <FilterPills options={STATUS_OPTIONS} value={status} onChange={setStatus} />
      </div>

      <Card className="overflow-hidden">
        <div className="grid gap-3 px-5 py-3.5 bg-panel border-b border-border text-[11px] font-bold text-faint uppercase tracking-wide"
          style={{ gridTemplateColumns: '1fr 1.8fr 1.2fr 1fr 1fr' }}>
          <span>Transaction</span><span>Entreprise</span><span>Moyen</span><span>Montant</span><span>Statut</span>
        </div>
        <Stagger>
          {filtered.map((t) => (
            <StaggerItem
              key={t.id}
              onClick={() => setSelectedId(t.id)}
              className="grid gap-3 px-5 py-3.5 border-b border-[#f0f1f5] items-center cursor-pointer hover:bg-panel"
              style={{ gridTemplateColumns: '1fr 1.8fr 1.2fr 1fr 1fr' }}
            >
              <div>
                <div className="text-[12.5px] font-bold font-mono">{t.id}</div>
                <div className="text-[11px] text-faint mt-0.5">{t.date}</div>
              </div>
              <span className="text-[13px] font-semibold">{t.comp}</span>
              <span className="text-[13px] text-[#4a5266]">{t.method}</span>
              <span className="text-[13px] font-bold tabular-nums">{t.amount}</span>
              <span><Badge color={t.color} bg={t.bg}>{t.status}</Badge></span>
            </StaggerItem>
          ))}
        </Stagger>
        {filtered.length === 0 && (
          <div className="py-10 px-5 text-center text-faint">
            <Icon name="CreditCard" size={26} className="mx-auto" />
            <div className="mt-2 text-[13px] font-semibold">Aucune transaction ne correspond à ces filtres.</div>
          </div>
        )}
      </Card>

      <Drawer open={!!selected} onClose={() => setSelectedId(null)}>
        {selected && (
          <>
            <Card className="p-6 mb-4">
              <div className="flex items-center gap-4 pb-4.5 border-b border-[#f0f1f5] mb-4.5">
                <div className="w-13 h-13 rounded-xl bg-navy-light text-navy flex items-center justify-center" style={{ width: 52, height: 52 }}>
                  <Icon name="CreditCard" size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-[17px] font-extrabold font-mono">{selected.id}</div>
                  <div className="text-xs text-muted">{selected.comp} · {selected.date}</div>
                </div>
                <Badge color={selected.color} bg={selected.bg}>{selected.status}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 gap-x-6">
                <div>
                  <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">Montant</div>
                  <div className="text-lg font-extrabold mt-1 tabular-nums">{selected.amount} FCFA</div>
                </div>
                <Field label="Moyen de paiement" value={selected.method} />
                <Field label="Offre concernée" value={selected.plan} />
                <Field label="Référence agrégateur" value={selected.ref} mono />
              </div>
            </Card>

            <Card className="p-5.5 mb-4">
              <h3 className="font-heading text-[15px] font-bold mb-3.5">Historique</h3>
              <div className="flex flex-col gap-0.5">
                {selected.history.map((h, i) => (
                  <div key={i} className="flex gap-3.5 py-2.5 border-b border-[#f0f1f5]">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: h.dot }} />
                    <div className="flex-1 text-[13px] font-semibold">{h.label}</div>
                    <div className="text-[11px] text-faint font-mono whitespace-nowrap">{h.date}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5.5">
              <h3 className="font-heading text-[15px] font-bold mb-1.5">Actions</h3>
              {canRelance && (
                <>
                  <p className="mb-3.5 text-[12.5px] text-muted">Envoyer une notification de relance à l'entreprise (e-mail).</p>
                  <button
                    onClick={() => sendRelance(selected.id)}
                    className="w-full py-3 border-none bg-orange text-white rounded-[10px] font-bold text-[13px] cursor-pointer shadow-[0_4px_14px_-4px_rgba(239,125,24,.45)]"
                  >
                    Envoyer une relance
                  </button>
                </>
              )}
              {canRefund && (
                <>
                  <p className="mb-3.5 text-[12.5px] text-muted">Rembourser intégralement cette transaction à l'entreprise.</p>
                  <button
                    onClick={() => refundTx(selected.id)}
                    className="w-full py-3 border border-red bg-white text-red rounded-[10px] font-bold text-[13px] cursor-pointer"
                  >
                    Rembourser
                  </button>
                </>
              )}
              {!canRelance && !canRefund && (
                <p className="m-0 text-[12.5px] text-muted">Aucune action requise pour cette transaction.</p>
              )}
            </Card>
          </>
        )}
      </Drawer>
    </div>
  )
}

function Field({ label, value, mono }) {
  return (
    <div>
      <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">{label}</div>
      <div className={`text-sm font-semibold mt-1 ${mono ? 'font-mono' : ''}`}>{value}</div>
    </div>
  )
}
