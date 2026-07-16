import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Badge from '../../components/ui/Badge.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import BarChart from '../../components/ui/BarChart.jsx'
import Drawer from '../../components/ui/Drawer.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { useAdminData } from '../../context/AdminDataContext.jsx'
import { agentTrends } from '../../data/admin.js'

export default function Agents() {
  const { agents, visites, openVisit } = useAdminData()
  const navigate = useNavigate()
  const [selectedName, setSelectedName] = useState(null)

  const selected = agents.find((a) => a.name === selectedName) || null
  const assignedVisits = visites.filter((v) => v.agent === selectedName)

  const goToVisit = (ncc) => {
    setSelectedName(null)
    openVisit(ncc)
    navigate('/admin/rapports')
  }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Suivi des agents</h1>
        <p className="mt-1.5 text-muted text-sm">Performances, activités et planification des visites par agent.</p>
      </div>

      <Card className="overflow-hidden">
        <div
          className="grid gap-3 px-5 py-3.5 bg-panel border-b border-border text-[11px] font-bold text-faint uppercase tracking-wide"
          style={{ gridTemplateColumns: '1.8fr 1fr 1fr 1fr 1.2fr 1.6fr' }}
        >
          <span>Agent</span><span>Zone</span><span>Effectuées</span><span>Planifiées</span>
          <span title="Effectuées ÷ (Effectuées + Planifiées)" className="cursor-help underline decoration-dotted">Taux</span>
          <span>Prochaine visite</span>
        </div>
        <Stagger>
          {agents.map((a) => (
            <StaggerItem
              key={a.name}
              onClick={() => setSelectedName(a.name)}
              className="grid gap-3 px-5 py-3.5 border-b border-[#f0f1f5] items-center cursor-pointer hover:bg-panel"
              style={{ gridTemplateColumns: '1.8fr 1fr 1fr 1fr 1.2fr 1.6fr' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9.5 h-9.5 shrink-0 rounded-[10px] bg-navy-light text-navy flex items-center justify-center">
                  <Icon name="User" size={17} />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold">{a.name}</div>
                  <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded-full text-[10px] font-bold" style={{ color: a.perfColor, background: a.perfBg }}>
                    {a.perfLabel}
                  </span>
                </div>
              </div>
              <span className="text-[13px] text-[#4a5266]">{a.zone}</span>
              <span className="font-heading text-[15px] font-extrabold">{a.done}</span>
              <span className="font-heading text-[15px] font-extrabold text-orange">{a.planned}</span>
              <div>
                <div className="text-[13px] font-bold mb-1">{a.rate}%</div>
                <div className="w-20">
                  <ProgressBar pct={a.rate} height={6} color={a.rate >= 90 ? '#3f9540' : a.rate >= 80 ? '#ef7d18' : '#c0392b'} />
                </div>
              </div>
              <span className="text-[13px] text-[#4a5266]">{a.nextVisit}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </Card>

      <Drawer open={!!selected} onClose={() => setSelectedName(null)}>
        {selected && (
          <>
            <Card className="p-6 mb-4">
              <div className="flex items-center gap-4 pb-4.5 border-b border-[#f0f1f5] mb-4.5">
                <div className="w-13 h-13 rounded-xl bg-navy-light text-navy flex items-center justify-center" style={{ width: 52, height: 52 }}>
                  <Icon name="User" size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-[17px] font-extrabold">{selected.name}</div>
                  <div className="text-xs text-muted">Zone : {selected.zone}</div>
                </div>
                <Badge color={selected.perfColor} bg={selected.perfBg}>{selected.perfLabel}</Badge>
              </div>
              <div className="flex gap-6 mb-4">
                <div>
                  <div className="font-heading text-[22px] font-extrabold">{selected.done}</div>
                  <div className="text-[11px] text-muted">visites effectuées</div>
                </div>
                <div>
                  <div className="font-heading text-[22px] font-extrabold text-orange">{selected.planned}</div>
                  <div className="text-[11px] text-muted">planifiées</div>
                </div>
                <div>
                  <div className="font-heading text-[22px] font-extrabold">{selected.rate}%</div>
                  <div className="text-[11px] text-muted">taux de complétion</div>
                </div>
              </div>
              <ProgressBar pct={selected.rate} color={selected.rate >= 90 ? '#3f9540' : selected.rate >= 80 ? '#ef7d18' : '#c0392b'} />
            </Card>

            <Card className="p-5.5 mb-4">
              <h3 className="font-heading text-[15px] font-bold mb-3.5">Contact & sécurité</h3>
              <div className="grid grid-cols-2 gap-4 gap-x-6">
                <Field label="Rôle" value={selected.role} />
                <div>
                  <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">Sécurité</div>
                  <div className="mt-1"><Badge color={selected.mfaColor} bg={selected.mfaBg}>{selected.mfaLabel}</Badge></div>
                </div>
                <Field label="E-mail" value={selected.email} mono />
                <Field label="Téléphone" value={selected.phone} mono />
              </div>
            </Card>

            <Card className="p-5.5 mb-4">
              <h3 className="font-heading text-[15px] font-bold mb-4">Activité (6 derniers mois)</h3>
              <BarChart labels={agentTrends.labels} data={selected.trend} height={140} />
            </Card>

            <Card className="p-5.5">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="font-heading text-[15px] font-bold m-0">Visites assignées</h3>
                <button
                  onClick={() => { setSelectedName(null); navigate('/admin/rapports') }}
                  className="border-none bg-none p-0 text-navy font-bold text-[12.5px] cursor-pointer"
                >
                  Voir dans Rapports de visite →
                </button>
              </div>
              <div className="flex flex-col gap-0.5">
                {assignedVisits.map((v) => (
                  <div
                    key={v.ncc}
                    onClick={() => goToVisit(v.ncc)}
                    className="flex items-center gap-3 py-3 border-b border-[#f0f1f5] cursor-pointer hover:bg-panel"
                  >
                    <div className="flex-1">
                      <div className="text-[13.5px] font-bold">{v.entreprise}</div>
                      <div className="text-[11.5px] text-faint mt-0.5 font-mono">{v.zone} · {v.date}</div>
                    </div>
                    <Badge color={v.color} bg={v.bg}>{v.statut}</Badge>
                  </div>
                ))}
              </div>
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
