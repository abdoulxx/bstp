import Card from '../../components/ui/Card.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { corrections } from '../../data/entreprise.js'

export default function Correction() {
  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Demandes de correction</h1>
        <p className="mt-1.5 text-muted text-sm">
          La modification des données reste du ressort exclusif de la BSTP-CI après vérification.
        </p>
      </div>
      <div className="grid gap-4" style={{ gridTemplateColumns: '1.3fr 1fr' }}>
        <Card className="overflow-hidden">
          <div className="px-5 py-4 border-b border-[#f0f1f5] font-bold text-sm">Historique des demandes</div>
          <Stagger>
            {corrections.map((c) => (
              <StaggerItem key={c.field} className="flex items-center gap-4 px-5 py-4 border-b border-[#f0f1f5]">
                <div className="flex-1">
                  <div className="text-[13.5px] font-bold">{c.field}</div>
                  <div className="text-xs text-muted mt-0.5">
                    <span className="line-through">{c.from}</span> → <strong className="text-ink">{c.to}</strong>
                  </div>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 rounded-full text-[11.5px] font-bold" style={{ color: c.color, background: c.bg }}>
                    {c.status}
                  </span>
                  <div className="text-[11px] text-faint mt-1 font-mono">{c.date}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Card>

        <Card className="p-5.5">
          <h3 className="font-heading text-[15px] font-bold mb-4">Nouvelle demande</h3>
          <label className="flex flex-col gap-1.5 mb-3.5">
            <span className="text-[13px] font-semibold">Champ concerné</span>
            <select className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm bg-white">
              <option>Effectif salarié</option>
              <option>Adresse du siège</option>
              <option>Secteur d'activité</option>
              <option>Coordonnées</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5 mb-3.5">
            <span className="text-[13px] font-semibold">Nouvelle valeur</span>
            <input placeholder="Saisissez la valeur corrigée" className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm" />
          </label>
          <label className="flex flex-col gap-1.5 mb-4">
            <span className="text-[13px] font-semibold">Justification</span>
            <textarea rows={3} placeholder="Motif et pièce jointe éventuelle" className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm resize-y" />
          </label>
          <button className="w-full py-3 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer hover:bg-navy-dark">
            Soumettre la demande
          </button>
        </Card>
      </div>
    </div>
  )
}
