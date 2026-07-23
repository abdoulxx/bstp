import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import BarChart from '../../components/ui/BarChart.jsx'
import DonutChart from '../../components/ui/DonutChart.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { admDashStats, admValidationsTrend, admStatusBreakdown, admActivity } from '../../data/admin.js'
import { useAdminData } from '../../context/AdminDataContext.jsx'
import AgentDashboard from './AgentDashboard.jsx'

const QUICK_LINKS = [
  { icon: 'Tray', label: 'File de validation', to: '/admin/validation' },
  { icon: 'MapTrifold', label: 'Rapports de visite', to: '/admin/rapports' },
  { icon: 'UsersThree', label: 'Suivi des agents', to: '/admin/agents' },
  { icon: 'Money', label: 'Back-office paiements', to: '/admin/paiements' },
  { icon: 'ShieldCheck', label: 'Gestion des profils', to: '/admin/profils' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { adminProfile } = useAdminData()
  const [primaryStats, delaiStat, conversionStat] = [admDashStats.slice(0, 4), admDashStats[4], admDashStats[5]]

  if (adminProfile.role === 'Agent terrain') return <AgentDashboard />

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Tableau de bord</h1>
        <p className="mt-1.5 text-muted text-sm">
          Vue d'ensemble de l'activité de la plateforme — validations, terrain et paiements.
        </p>
      </div>

      <Stagger className="grid grid-cols-4 gap-4 mb-4">
        {primaryStats.map((s) => (
          <StaggerItem key={s.label}>
            <StatCard icon={s.icon} iconBg={s.iconBg} iconColor={s.iconColor} label={s.label} value={s.value} sub={s.sub} />
          </StaggerItem>
        ))}
      </Stagger>

      <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        <Card className="p-5.5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-[15px] font-bold m-0">Évolution des validations</h3>
            <span className="text-xs text-faint">{delaiStat.label} : <strong className="text-ink">{delaiStat.value}</strong></span>
          </div>
          <BarChart
            labels={admValidationsTrend.labels}
            data={admValidationsTrend.data}
            secondData={admValidationsTrend.rejected}
            secondLabel="Rejetées"
          />
        </Card>
        <Card className="p-5.5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading text-[15px] font-bold m-0">Répartition des statuts</h3>
            <span className="text-xs text-faint">{conversionStat.label} : <strong className="text-ink">{conversionStat.value}</strong></span>
          </div>
          <div className="flex justify-center">
            <DonutChart
              labels={admStatusBreakdown.map((b) => b.label)}
              data={admStatusBreakdown.map((b) => b.count)}
              colors={admStatusBreakdown.map((b) => b.color)}
              centerValue={admStatusBreakdown.reduce((sum, b) => sum + b.count, 0)}
              centerLabel="dossiers"
            />
          </div>
          <div className="flex flex-col gap-2.5 mt-4.5">
            {admStatusBreakdown.map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-[12.5px] text-[#4a5266]">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: b.color }} />
                <span className="flex-1">{b.label}</span>
                <span className="font-bold text-ink">{b.count}</span>
                <span className="text-faint w-9 text-right">{b.pct}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        <Card className="p-5.5">
          <h3 className="font-heading text-base font-bold mb-3.5">Activité récente</h3>
          <Stagger className="flex flex-col gap-0.5">
            {admActivity.map((a) => (
              <StaggerItem key={a.title} className="flex gap-3.5 py-3 border-b border-[#f0f1f5]">
                <div className="w-2.5 h-2.5 rounded-full mt-1 shrink-0" style={{ background: a.dot }} />
                <div className="flex-1">
                  <div className="text-[13.5px] font-semibold">{a.title}</div>
                  <div className="text-xs text-muted mt-0.5">{a.meta}</div>
                </div>
                <div className="text-[11px] text-faint font-mono">{a.date}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>
        <Card className="p-5">
          <h3 className="font-heading text-base font-bold mb-3.5">Accès rapides</h3>
          <Stagger className="flex flex-col gap-2">
            {QUICK_LINKS.map((a) => (
              <StaggerItem key={a.label}>
                <button
                  onClick={() => navigate(a.to)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 border border-border rounded-xl bg-white cursor-pointer text-left hover:border-navy hover:bg-panel"
                >
                  <span className="w-10 h-10 shrink-0 rounded-[10px] flex items-center justify-center bg-panel text-[#4a5266]">
                    <Icon name={a.icon} size={20} />
                  </span>
                  <span className="flex-1 text-[13px] font-semibold">{a.label}</span>
                  <Icon name="CaretRight" size={16} color="#c2c7d4" />
                </button>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>
      </div>
    </div>
  )
}
