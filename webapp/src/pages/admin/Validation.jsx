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
import { adminStats, subDocs, subChecks } from '../../data/admin.js'
import { useAdminData } from '../../context/AdminDataContext.jsx'

const ACTION_FILTERS = [
  { key: 'all', label: 'Toutes' },
  { key: 'ready', label: 'Prêt à décider' },
  { key: 'planned', label: 'Visite planifiée' },
  { key: 'pending', label: 'À planifier' },
]
const TYPE_OPTIONS = ['Tous', 'Inscription', 'Mise à jour']

export default function Validation() {
  const { queue, decisions, approve: approveCtx, reject: rejectCtx, resetDecision: resetDecisionCtx, adminProfile } = useAdminData()
  const isAgent = adminProfile.role === 'Agent terrain'
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('Tous')
  const [selectedNcc, setSelectedNcc] = useState(null)

  const filtered = queue.filter((q) => {
    const needle = search.trim().toLowerCase()
    const matchesSearch = !needle || `${q.name} ${q.ncc} ${q.sector}`.toLowerCase().includes(needle)
    const matchesAction = actionFilter === 'all' || q.nextActionGroup === actionFilter
    const matchesType = typeFilter === 'Tous' || q.type === typeFilter
    return matchesSearch && matchesAction && matchesType
  })

  const selected = queue.find((q) => q.ncc === selectedNcc) || null
  const decision = selected ? decisions[selected.ncc] : null

  const openItem = (ncc) => setSelectedNcc(ncc)
  const close = () => setSelectedNcc(null)
  const approve = () => approveCtx(selectedNcc)
  const reject = () => rejectCtx(selectedNcc)
  const resetDecision = () => resetDecisionCtx(selectedNcc)

  const typeBreakdown = ['Inscription', 'Mise à jour']
    .map((type, i) => ({ type, count: queue.filter((q) => q.type === type).length, color: i === 0 ? '#1f2a6b' : '#ef7d18' }))
    .filter((t) => t.count > 0)

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">File de validation</h1>
        <p className="mt-1.5 text-muted text-sm">
          Double validation : contrôles automatiques puis validation manuelle après visite terrain.
        </p>
      </div>

      <div className="grid gap-4 mb-5" style={{ gridTemplateColumns: '1fr 1fr 1fr 1fr 1.1fr' }}>
        {adminStats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
        <Card className="p-4 flex items-center gap-3.5">
          <DonutChart
            labels={typeBreakdown.map((t) => t.type)}
            data={typeBreakdown.map((t) => t.count)}
            colors={typeBreakdown.map((t) => t.color)}
            height={72}
            cutout="62%"
          />
          <div className="flex flex-col gap-1 min-w-0">
            {typeBreakdown.map((t) => (
              <div key={t.type} className="flex items-center gap-1.5 text-[11px] text-[#4a5266]">
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: t.color }} />
                <span className="truncate">{t.type}</span>
                <span className="font-bold text-ink ml-auto">{t.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="flex items-center gap-3 mb-3.5 flex-wrap">
        <SearchInput value={search} onChange={setSearch} placeholder="Rechercher une entreprise, un NCC, un secteur…" />
        <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-3.5 py-2.5 border border-border rounded-[10px] text-[13px] bg-white text-[#4a5266]">
          {TYPE_OPTIONS.map((t) => <option key={t}>{t}</option>)}
        </select>
        <FilterPills options={ACTION_FILTERS.map((f) => f.label)} value={ACTION_FILTERS.find((f) => f.key === actionFilter).label}
          onChange={(label) => setActionFilter(ACTION_FILTERS.find((f) => f.label === label).key)} />
      </div>

      <Card className="overflow-hidden">
        <div className="grid gap-3 px-5 py-3.5 bg-panel border-b border-border text-[11px] font-bold text-faint uppercase tracking-wide"
          style={{ gridTemplateColumns: '2fr 1fr 1fr 1.5fr 0.8fr' }}>
          <span>Entreprise</span><span>Type</span><span>Agent</span><span>Prochaine action</span><span>Reçu</span>
        </div>
        <Stagger>
          {filtered.map((q) => (
            <StaggerItem
              key={q.ncc}
              onClick={() => openItem(q.ncc)}
              className="grid gap-3 px-5 py-4 border-b border-[#f0f1f5] items-center cursor-pointer hover:bg-panel"
              style={{ gridTemplateColumns: '2fr 1fr 1fr 1.5fr 0.8fr' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 shrink-0 rounded-[10px] bg-navy-light text-navy flex items-center justify-center">
                  <Icon name="Buildings" size={17} />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold">{q.name}</div>
                  <div className="text-[11.5px] text-faint mt-0.5 font-mono">{q.ncc} · {q.sector}</div>
                </div>
              </div>
              <span className="text-[13px] text-[#4a5266]">{q.type}</span>
              <span className="text-[13px] text-[#4a5266]">{q.agent}</span>
              <span><Badge color={q.nextActionColor} bg={q.nextActionBg}>{q.nextAction}</Badge></span>
              <span className="text-xs text-faint font-mono">{q.date}</span>
            </StaggerItem>
          ))}
        </Stagger>
        {filtered.length === 0 && (
          <div className="py-10 px-5 text-center text-faint">
            <Icon name="Tray" size={26} className="mx-auto" />
            <div className="mt-2 text-[13px] font-semibold">Aucune soumission ne correspond à ces filtres.</div>
          </div>
        )}
      </Card>

      <Drawer open={!!selected} onClose={close}>
        {selected && (
          <>
            {decision && (
              <div
                className="flex items-center gap-2.5 px-4.5 py-3.5 rounded-xl text-[13px] font-bold mb-4.5"
                style={decision === 'approved' ? { background: '#eaf4ea', color: '#2e7031' } : { background: '#fbecea', color: '#c0392b' }}
              >
                <Icon name={decision === 'approved' ? 'CheckCircle' : 'X'} size={18} />
                <span>
                  {decision === 'approved'
                    ? "Soumission approuvée — l'entreprise a été notifiée par e-mail."
                    : 'Soumission rejetée — motif transmis à l\'entreprise.'}
                </span>
              </div>
            )}

            <Card className="p-6 mb-4">
              <div className="flex items-center gap-4 pb-4.5 border-b border-[#f0f1f5] mb-4.5">
                <div className="w-13 h-13 rounded-xl bg-navy-light text-navy flex items-center justify-center" style={{ width: 52, height: 52 }}>
                  <Icon name="Buildings" size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-[17px] font-extrabold">{selected.name}</div>
                  <div className="text-xs text-muted font-mono">NCC {selected.ncc} · {selected.type}</div>
                </div>
                <Badge color={selected.nextActionColor} bg={selected.nextActionBg}>{selected.nextAction}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-4 gap-x-6 mb-5">
                <Field label="Secteur" value={selected.sector} />
                <Field label="Effectif déclaré" value={selected.effectif} />
                <Field label="Région" value={selected.region} />
                <Field label="Agent référent" value={selected.agent} />
                <Field label="Visite terrain" value={selected.status} />
              </div>
              <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-3">Pièces déposées (antivirus)</h4>
              <div className="flex flex-col gap-2">
                {subDocs.map((d) => (
                  <div key={d.name} className="flex items-center gap-3 px-3.5 py-2.5 border border-border rounded-[10px]">
                    <Icon name="FilePdf" size={18} color="#6a7288" />
                    <span className="flex-1 text-[13px] font-semibold font-mono">{d.name}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold" style={{ color: d.color }}>
                      <Icon name="CheckCircle" size={14} /> {d.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {selected.hasChanges && (
              <Card className="p-5.5 mb-4">
                <h3 className="font-heading text-[15px] font-bold mb-3.5">Modifications demandées</h3>
                {selected.changes.map((c) => (
                  <div key={c.field} className="flex items-center justify-between gap-3 py-2.5 border-b border-[#f0f1f5]">
                    <span className="text-[13px] font-semibold text-muted">{c.field}</span>
                    <span className="text-[13px]">
                      <span className="line-through text-faint">{c.from}</span> → <strong className="text-ink">{c.to}</strong>
                    </span>
                  </div>
                ))}
              </Card>
            )}

            <Card className="p-5.5 mb-4">
              <h3 className="font-heading text-[15px] font-bold mb-3.5">Historique de la soumission</h3>
              <div className="flex flex-col gap-0.5">
                {selected.history.map((h, i) => (
                  <div key={i} className="flex gap-3.5 py-2.5 border-b border-[#f0f1f5]">
                    <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: h.dot }} />
                    <div className="flex-1">
                      <div className="text-[13px] font-semibold">{h.label}</div>
                      <div className="text-xs text-muted mt-0.5">{h.meta}</div>
                    </div>
                    <div className="text-[11px] text-faint font-mono whitespace-nowrap">{h.date}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5.5 mb-4">
              <h3 className="font-heading text-[15px] font-bold mb-3.5">Contrôles automatiques</h3>
              <div className="flex flex-col gap-3">
                {subChecks.map((c) => (
                  <div key={c.label} className="flex items-center gap-3">
                    <div className="w-5.5 h-5.5 rounded-full flex items-center justify-center text-white shrink-0" style={{ background: c.ok ? '#3f9540' : '#ef7d18' }}>
                      <Icon name={c.ok ? 'CheckCircle' : 'CircleNotch'} size={13} />
                    </div>
                    <span className="text-[13px] font-semibold">{c.label}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-5.5">
              <h3 className="font-heading text-[15px] font-bold mb-1.5">Décision (validation manuelle)</h3>
              {isAgent ? (
                <p className="m-0 text-[12.5px] text-muted">
                  Réservé aux administrateurs — un agent terrain peut consulter le dossier mais ne peut pas approuver ni rejeter une soumission.
                </p>
              ) : (
                <>
                  <p className="mb-4 text-[12.5px] text-muted">Approbation ou rejet motivé — l'entreprise est notifiée automatiquement.</p>
                  {!decision ? (
                    <>
                      <textarea rows={3} placeholder="Commentaire / motif (obligatoire en cas de rejet)" className="w-full px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-[13px] resize-y mb-3" />
                      <div className="flex gap-2.5">
                        <button onClick={reject} className="flex-1 py-3 border border-red bg-white text-red rounded-[10px] font-bold text-[13px] cursor-pointer">Rejeter</button>
                        <button onClick={approve} className="flex-1 py-3 border-none bg-green text-white rounded-[10px] font-bold text-[13px] cursor-pointer">Approuver</button>
                      </div>
                    </>
                  ) : (
                    <button onClick={resetDecision} className="w-full py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer">
                      Annuler la décision
                    </button>
                  )}
                </>
              )}
            </Card>
          </>
        )}
      </Drawer>
    </div>
  )
}

function Field({ label, value }) {
  return (
    <div>
      <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">{label}</div>
      <div className="text-sm font-semibold mt-1">{value}</div>
    </div>
  )
}
