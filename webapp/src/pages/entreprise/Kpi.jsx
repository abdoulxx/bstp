import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import Sparkline from '../../components/ui/Sparkline.jsx'
import HorizontalBarChart from '../../components/ui/HorizontalBarChart.jsx'
import AreaChart from '../../components/ui/AreaChart.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { kpiCards, sectorBars, employmentTrend } from '../../data/entreprise.js'

export default function Kpi() {
  const navigate = useNavigate()
  const goAbonnement = () => navigate('/entreprise/abonnement')

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">KPI sectoriels — BTP</h1>
        <p className="mt-1.5 text-muted text-sm">
          Indicateurs issus du DATA HUB. Certains KPI sont réservés aux niveaux supérieurs.
        </p>
      </div>

      <Stagger className="grid grid-cols-4 gap-4 mb-4.5">
        {kpiCards.map((k) => (
          <StaggerItem key={k.label}>
            <StatCard
              icon={k.icon}
              iconBg={k.iconBg}
              iconColor={k.iconColor}
              label={k.label}
              value={k.value}
              sub={k.sub}
              locked={k.locked}
              onUnlock={goAbonnement}
              chart={k.trend && <Sparkline data={k.trend} color={k.iconColor} />}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <Card className="p-6 mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-heading text-[15px] font-bold m-0">Répartition des entreprises par métier (indice de concurrence)</h3>
          <span className="text-xs text-faint">
            Moyenne secteur : <strong className="text-ink">60%</strong> ·{' '}
            <span className="inline-flex items-center gap-1 text-orange font-bold">
              <span className="w-2 h-2 rounded-full bg-orange inline-block" /> Vous
            </span>
          </span>
        </div>
        <HorizontalBarChart
          labels={sectorBars.map((b) => b.label)}
          data={sectorBars.map((b) => b.pct)}
          colors={sectorBars.map((b) => (b.mine ? '#ef7d18' : '#1f2a6b'))}
          emphasisIndex={sectorBars.findIndex((b) => b.mine)}
          height={240}
        />
      </Card>

      <Card className="p-6">
        <h3 className="font-heading text-[15px] font-bold mb-4">Évolution des emplois recensés — secteur BTP (12 mois)</h3>
        <AreaChart labels={employmentTrend.labels} data={employmentTrend.data} color="#3f9540" height={200} />
      </Card>
    </div>
  )
}
