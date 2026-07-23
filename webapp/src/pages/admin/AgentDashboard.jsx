import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Icon from '../../components/ui/Icon.jsx'
import BarChart from '../../components/ui/BarChart.jsx'
import RadarChart from '../../components/ui/RadarChart.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { useAdminData } from '../../context/AdminDataContext.jsx'
import { agentTrends } from '../../data/admin.js'

export default function AgentDashboard() {
  const navigate = useNavigate()
  const { adminProfile, agents, queue, visites, openVisit } = useAdminData()

  const me = agents.find((a) => a.name === adminProfile.name) ?? agents[0]
  const myVisites = visites.filter((v) => v.agent === me.name)
  const myQueue = queue.filter((q) => q.agent === me.name)
  const upcoming = myVisites.filter((v) => v.statut !== 'Rapport déposé')

  const goToVisit = (ncc) => {
    openVisit(ncc)
    navigate('/admin/rapports')
  }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Bonjour, {me.name}</h1>
        <p className="mt-1.5 text-muted text-sm">Agent terrain · Zone {me.zone}</p>
      </div>

      <Stagger className="grid grid-cols-4 gap-4 mb-4">
        <StaggerItem>
          <StatCard icon="MapTrifold" iconBg="#eef1fb" iconColor="#1f2a6b" label="Visites effectuées" value={me.done} />
        </StaggerItem>
        <StaggerItem>
          <StatCard icon="Clock" iconBg="#fdf1e5" iconColor="#ef7d18" label="Visites planifiées" value={me.planned} />
        </StaggerItem>
        <StaggerItem>
          <StatCard icon="Tray" iconBg="#f4f5f8" iconColor="#4a5266" label="Dossiers en attente (ma zone)" value={myQueue.length} />
        </StaggerItem>
        <StaggerItem>
          <StatCard icon="CheckCircle" iconBg="#eaf4ea" iconColor="#3f9540" label="Taux de complétion" value={`${me.rate}%`} />
        </StaggerItem>
      </Stagger>

      <div className="grid gap-4 mb-4" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        <Card className="p-5.5">
          <h3 className="font-heading text-[15px] font-bold mb-4">Activité (6 derniers mois)</h3>
          <BarChart labels={agentTrends.labels} data={me.trend} />
        </Card>
        <Card className="p-5.5">
          <h3 className="font-heading text-[15px] font-bold mb-4">Profil de performance</h3>
          <RadarChart
            labels={['Volume', 'Réactivité', 'Qualité', 'Couverture zone']}
            data={[me.skills.volume, me.skills.reactivite, me.skills.qualite, me.skills.couverture]}
            color={me.perfColor}
            height={180}
          />
        </Card>
      </div>

      <div className="grid gap-4" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        <Card className="p-5.5">
          <h3 className="font-heading text-base font-bold mb-3.5">Mes visites</h3>
          <Stagger className="flex flex-col gap-0.5">
            {upcoming.map((v) => (
              <StaggerItem
                key={v.ncc}
                onClick={() => goToVisit(v.ncc)}
                className="flex items-center gap-3 py-3 border-b border-[#f0f1f5] last:border-b-0 cursor-pointer hover:bg-panel"
              >
                <div className="flex-1">
                  <div className="text-[13.5px] font-bold">{v.entreprise}</div>
                  <div className="text-[11.5px] text-faint mt-0.5 font-mono">{v.zone} · {v.date}</div>
                </div>
                <Badge color={v.color} bg={v.bg}>{v.statut}</Badge>
              </StaggerItem>
            ))}
            {upcoming.length === 0 && (
              <div className="py-8 text-center text-faint text-[13px]">Aucune visite en cours — tout est à jour.</div>
            )}
          </Stagger>
        </Card>

        <Card className="p-5">
          <h3 className="font-heading text-base font-bold mb-3.5">Actions rapides</h3>
          <Stagger className="flex flex-col gap-2">
            <StaggerItem>
              <button
                onClick={() => navigate('/admin/rapports')}
                className="w-full flex items-center gap-3 px-3 py-2.5 border border-border rounded-xl bg-white cursor-pointer text-left hover:border-navy hover:bg-panel"
              >
                <span className="w-10 h-10 shrink-0 rounded-[10px] flex items-center justify-center bg-panel text-[#4a5266]">
                  <Icon name="MapTrifold" size={20} />
                </span>
                <span className="flex-1 text-[13px] font-semibold">Déposer un rapport de visite</span>
                <Icon name="CaretRight" size={16} color="#c2c7d4" />
              </button>
            </StaggerItem>
            <StaggerItem>
              <button
                onClick={() => navigate('/admin/validation')}
                className="w-full flex items-center gap-3 px-3 py-2.5 border border-border rounded-xl bg-white cursor-pointer text-left hover:border-navy hover:bg-panel"
              >
                <span className="w-10 h-10 shrink-0 rounded-[10px] flex items-center justify-center bg-panel text-[#4a5266]">
                  <Icon name="Tray" size={20} />
                </span>
                <span className="flex-1 text-[13px] font-semibold">Consulter la file de validation</span>
                <Icon name="CaretRight" size={16} color="#c2c7d4" />
              </button>
            </StaggerItem>
          </Stagger>

          <div className="mt-4 pt-4 border-t border-[#f0f1f5]">
            <div className="text-[11px] text-faint font-semibold uppercase tracking-wide mb-2">Taux de complétion</div>
            <ProgressBar pct={me.rate} color={me.perfColor} />
          </div>
        </Card>
      </div>
    </div>
  )
}
