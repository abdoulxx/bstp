import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { corrections as seedCorrections } from '../../data/entreprise.js'

const FIELD_OPTIONS = ['Effectif salarié', 'Adresse du siège', "Secteur d'activité", 'Coordonnées']

export default function Correction() {
  const [corrections, setCorrections] = useState(seedCorrections)
  const [field, setField] = useState(FIELD_OPTIONS[0])
  const [value, setValue] = useState('')
  const [justification, setJustification] = useState('')
  const [error, setError] = useState(null)
  const [justSubmitted, setJustSubmitted] = useState(false)

  const submit = () => {
    if (!value.trim() || !justification.trim()) {
      setError('Merci de renseigner la nouvelle valeur et une justification.')
      return
    }
    setError(null)
    const previous = corrections.find((c) => c.field === field)
    setCorrections((list) => [
      { field, from: previous?.to ?? '—', to: value.trim(), status: 'En attente', color: '#ef7d18', bg: '#fdf1e5', date: '10/07/2026' },
      ...list,
    ])
    setValue('')
    setJustification('')
    setJustSubmitted(true)
    setTimeout(() => setJustSubmitted(false), 4000)
  }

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
        <Card className="overflow-hidden self-start">
          <div className="px-5 py-4 border-b border-[#f0f1f5] font-bold text-sm">Historique des demandes</div>
          <Stagger>
            {corrections.map((c, i) => (
              <StaggerItem key={`${c.field}-${i}`} className="flex items-center gap-4 px-5 py-4 border-b border-[#f0f1f5] last:border-b-0">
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

        <Card className="p-5.5 self-start">
          <h3 className="font-heading text-[15px] font-bold mb-4">Demande de mise à jour</h3>
          <label className="flex flex-col gap-1.5 mb-3.5">
            <span className="text-[13px] font-semibold">Champ concerné</span>
            <select
              value={field}
              onChange={(e) => setField(e.target.value)}
              className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm bg-white"
            >
              {FIELD_OPTIONS.map((f) => <option key={f}>{f}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5 mb-3.5">
            <span className="text-[13px] font-semibold">Nouvelle valeur</span>
            <input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Saisissez la valeur corrigée"
              className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5 mb-4">
            <span className="text-[13px] font-semibold">Justification</span>
            <textarea
              value={justification}
              onChange={(e) => setJustification(e.target.value)}
              rows={3}
              placeholder="Motif et pièce jointe éventuelle"
              className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm resize-y"
            />
          </label>
          <button
            onClick={submit}
            className="w-full py-3 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer hover:bg-navy-dark"
          >
            Soumettre la demande
          </button>
          {error && (
            <div className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold text-red">
              <Icon name="Warning" size={14} /> {error}
            </div>
          )}
          {justSubmitted && (
            <div className="mt-3 flex items-center gap-1.5 text-[12.5px] font-semibold text-green">
              <Icon name="CheckCircle" size={14} /> Demande envoyée — la BSTP-CI a été notifiée.
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
