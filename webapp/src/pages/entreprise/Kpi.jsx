import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import ProgressBar from '../../components/ui/ProgressBar.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { kpiCards, sectorBars } from '../../data/entreprise.js'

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
            />
          </StaggerItem>
        ))}
      </Stagger>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading text-[15px] font-bold m-0">Répartition des entreprises par métier (indice de concurrence)</h3>
          <span className="text-xs text-faint">Moyenne secteur : <strong className="text-ink">60%</strong></span>
        </div>
        <Stagger className="flex flex-col gap-4">
          {sectorBars.map((b) => (
            <StaggerItem key={b.label} className="flex items-center gap-4">
              <div className="flex items-center gap-1.5" style={{ width: 150, flex: '0 0 150px' }}>
                <span className={`text-[13px] ${b.mine ? 'font-extrabold text-orange' : 'font-semibold'}`}>{b.label}</span>
                {b.mine && (
                  <span className="px-1.5 py-0.5 rounded-full text-[9.5px] font-extrabold text-white bg-orange">VOUS</span>
                )}
              </div>
              <div className="flex-1">
                <ProgressBar pct={b.pct} height={10} color={b.mine ? 'linear-gradient(90deg,#ef7d18,#f6a35a)' : 'linear-gradient(90deg,#1f2a6b,#3a4bb0)'} />
              </div>
              <span className={`w-11 text-right text-[13px] font-bold tabular-nums ${b.mine ? 'text-orange' : ''}`}>{b.pct}%</span>
            </StaggerItem>
          ))}
        </Stagger>
      </Card>
    </div>
  )
}
