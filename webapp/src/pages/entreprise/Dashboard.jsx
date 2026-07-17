import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import StatCard from '../../components/ui/StatCard.jsx'
import Sparkline from '../../components/ui/Sparkline.jsx'
import GaugeDonut from '../../components/ui/GaugeDonut.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { company, dashStats, activity } from '../../data/entreprise.js'

const QUICK_ACTIONS = [
  { icon: 'UploadSimple', label: 'Déposer une pièce justificative', to: '/entreprise/pieces' },
  { icon: 'ChartLineUp', label: 'Consulter les KPI sectoriels', to: '/entreprise/kpi' },
  { icon: 'CreditCard', label: 'Gérer mon abonnement', to: '/entreprise/abonnement' },
]

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div>
      <div className="flex items-start justify-between gap-5 mb-6">
        <div>
          <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
          <h1 className="font-heading text-[29px] font-extrabold tracking-tight m-0">Bonjour, {company.name}</h1>
          <p className="mt-1.5 text-muted text-sm">
            Votre fiche est <strong className="text-green">validée</strong> par la BSTP-CI.
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={() => navigate('/entreprise/correction')}
            className="px-4 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer hover:border-navy"
          >
            Demander une correction
          </button>
          <button
            onClick={() => navigate('/entreprise/fiche')}
            className="px-4 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer hover:bg-navy-dark shadow-[0_4px_14px_-4px_rgba(31,42,107,.45)]"
          >
            Voir ma fiche
          </button>
        </div>
      </div>

      {/* Bandeau abonnement */}
      <Card className="flex items-center gap-4 px-5 py-4 mb-5.5">
        <div className="w-11 h-11 rounded-[10px] bg-navy-light text-navy flex items-center justify-center text-xl shrink-0">
          <Icon name="CalendarCheck" size={20} />
        </div>
        <div className="flex-1">
          <div className="text-[13.5px] font-bold">
            Abonnement <span className="text-navy">Premium</span> actif
          </div>
          <div className="text-[12.5px] text-muted mt-0.5">Échéance le 12 mars 2027 · encore 248 jours</div>
        </div>
        <button
          onClick={() => navigate('/entreprise/abonnement')}
          className="px-4 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer hover:bg-navy-dark"
        >
          Gérer mon abonnement
        </button>
      </Card>

      {/* KPI row */}
      <Stagger className="grid grid-cols-4 gap-4 mb-4">
        {dashStats.map((s) => (
          <StaggerItem key={s.key}>
            <StatCard
              label={s.label}
              value={s.value}
              sub={s.delta}
              subColor={s.deltaColor === 'text-green' ? '#3f9540' : '#ef7d18'}
              onClick={s.link ? () => navigate(s.link) : undefined}
              chart={s.trend && <Sparkline data={s.trend} />}
            />
          </StaggerItem>
        ))}
      </Stagger>

      <div className="grid gap-4 items-start" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
        {/* Complétude + timeline */}
        <Card className="p-5.5">
          <div className="flex items-center gap-5 mb-5">
            <GaugeDonut pct={86} color="#3f9540" size={104} label="complet" />
            <div>
              <h3 className="font-heading text-base font-bold m-0 mb-1.5">Complétude de ma fiche entreprise</h3>
              <p className="text-[12.5px] text-muted m-0">
                Il vous reste quelques éléments à compléter pour atteindre 100% — consultez votre fiche pour les détails.
              </p>
            </div>
          </div>
          <Stagger className="flex flex-col gap-0.5">
            {activity.map((a) => (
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

        {/* Quick actions */}
        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <h3 className="font-heading text-base font-bold mb-3.5">Actions rapides</h3>
            <Stagger className="flex flex-col gap-2">
              {QUICK_ACTIONS.map((a) => (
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

          <div
            className="rounded-2xl p-5 text-white"
            style={{ background: 'linear-gradient(140deg,#ef7d18,#d96c11)' }}
          >
            <div className="text-[11px] font-bold uppercase tracking-wide text-[#ffe6cf] mb-1.5">Position sectorielle</div>
            <div className="font-heading text-[26px] font-extrabold mb-0.5">
              12<sup className="text-[13px]">e</sup>{' '}
              <span className="text-[12.5px] font-semibold text-[#ffe6cf]">/ 2 847 entreprises BTP</span>
            </div>
            <div className="text-xs text-[#ffe6cf] leading-relaxed my-2.5">
              Débloquez le classement complet et boostez votre visibilité dans le moteur de recherche.
            </div>
            <button
              onClick={() => navigate('/entreprise/abonnement')}
              className="px-4 py-2.5 border-none rounded-lg bg-white text-[#d96c11] font-bold text-xs cursor-pointer"
            >
              Comparer les offres
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
