import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { company, ficheReports } from '../../data/entreprise.js'

const FIELDS = [
  ['Forme juridique', company.forme],
  ['Secteur', company.secteur],
  ['Effectif', company.effectif],
  ['Région', company.region],
  ['Niveau d’adhésion', company.niveau],
  ['Dernière visite', company.derniereVisite],
]

export default function Fiche() {
  const navigate = useNavigate()
  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Ma fiche & mes rapports</h1>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        <Card className="p-6">
          <div className="flex items-center gap-4 pb-4.5 border-b border-[#f0f1f5] mb-4.5">
            <div
              className="w-14 h-14 rounded-xl text-white flex items-center justify-center font-extrabold text-lg"
              style={{ background: 'linear-gradient(140deg,#1f2a6b,#151d4e)' }}
            >
              IC
            </div>
            <div className="flex-1">
              <div className="text-lg font-extrabold">{company.fullName}</div>
              <div className="text-[12.5px] text-muted font-mono">NCC {company.ncc}</div>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-green bg-green-light">
              <Icon name="CheckCircle" size={14} /> Fiche validée
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 gap-x-6">
            {FIELDS.map(([label, value]) => (
              <div key={label}>
                <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">{label}</div>
                <div className="text-sm font-semibold mt-1" style={label === "Niveau d’adhésion" ? { color: '#1f2a6b' } : undefined}>
                  {value}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <button
              onClick={() => navigate('/entreprise/correction')}
              className="px-4 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer hover:border-navy"
            >
              Demander une correction
            </button>
          </div>
        </Card>

        <Card className="p-5.5">
          <h3 className="font-heading text-[15px] font-bold mb-3.5">Rapports déposés par la BSTP-CI</h3>
          <Stagger className="flex flex-col gap-2.5">
            {ficheReports.map((r) => (
              <StaggerItem key={r.title} className="flex items-center gap-3 p-3 border border-border rounded-[10px]">
                <div className="w-9 h-9 rounded-lg bg-panel flex items-center justify-center text-muted">
                  <Icon name="FileText" size={18} />
                </div>
                <div className="flex-1">
                  <div className="text-[13px] font-bold">{r.title}</div>
                  <div className="text-[11.5px] text-muted mt-0.5">{r.date} · {r.agent} · {r.size}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10.5px] font-bold text-white" style={{ background: r.tagColor }}>
                  {r.tag}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>
      </div>
    </div>
  )
}
