import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'

const STEPS = [
  { n: 1, label: 'Identité' },
  { n: 2, label: 'Activité' },
  { n: 3, label: 'Coordonnées' },
  { n: 4, label: 'Pièces' },
  { n: 5, label: 'Récapitulatif' },
]

export default function Inscription() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    raison: '', ncc: '', forme: 'SARL', secteur: '', effectif: '', region: 'Abidjan', email: '', tel: '', activite: '',
  })
  const setField = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const recap = [
    ['Raison sociale', form.raison || 'IvoireConstruct SARL'],
    ['NCC', form.ncc || 'CI-2019-A-1847'],
    ['Forme juridique', form.forme],
    ['Secteur', form.secteur || 'BTP — Gros œuvre'],
    ['Effectif', `${form.effectif || '48'} salariés`],
    ['Région', form.region],
    ['E-mail', form.email || 'contact@ivoireconstruct.ci'],
    ['Téléphone', form.tel || '+225 07 00 00 00'],
  ]

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Espace Entreprise</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Auto-enregistrement</h1>
        <p className="mt-1.5 text-muted text-sm">
          Digitalisation du formulaire de recensement — saisie par étapes avec contrôles immédiats.
        </p>
      </div>

      <Card className="p-5.5 px-6.5 mb-4.5">
        <div className="flex items-center">
          {STEPS.map((s, i) => (
            <div key={s.n} className="flex items-center flex-1 last:flex-none">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8.5 h-8.5 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
                  style={{
                    background: step > s.n ? '#3f9540' : step === s.n ? '#1f2a6b' : '#e5e8f0',
                    color: step >= s.n ? '#fff' : '#9aa1b4',
                  }}
                >
                  {step > s.n ? <Icon name="CheckCircle" size={16} /> : s.n}
                </div>
                <span
                  className="text-[12.5px]"
                  style={{ fontWeight: step === s.n ? 700 : 600, color: step >= s.n ? '#1a2236' : '#9aa1b4' }}
                >
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && <div className="flex-1 h-0.5 bg-border mx-3.5 min-w-5" />}
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-7">
        {step === 1 && (
          <>
            <h3 className="font-heading text-[17px] font-bold mb-5">1 · Identité de l'entreprise</h3>
            <div className="grid grid-cols-2 gap-4.5">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Raison sociale</span>
                <input value={form.raison} onChange={setField('raison')} placeholder="IvoireConstruct SARL" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Numéro NCC</span>
                <input value={form.ncc} onChange={setField('ncc')} placeholder="CI-2019-A-1847" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] font-mono text-sm" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Forme juridique</span>
                <select value={form.forme} onChange={setField('forme')} className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm bg-white">
                  <option>SARL</option><option>SA</option><option>SAS</option><option>Entreprise individuelle</option><option>GIE</option>
                </select>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Région</span>
                <select value={form.region} onChange={setField('region')} className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm bg-white">
                  <option>Abidjan</option><option>Yamoussoukro</option><option>Bouaké</option><option>San-Pédro</option><option>Korhogo</option>
                </select>
              </label>
            </div>
            <div className="mt-4 flex items-center gap-2 px-3.5 py-3 bg-navy-light rounded-[10px] text-[12.5px] text-navy">
              <Icon name="Warning" size={16} />
              <span>Le NCC est vérifié en temps réel dans le référentiel du DATA HUB.</span>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3 className="font-heading text-[17px] font-bold mb-5">2 · Activité & effectif</h3>
            <div className="grid grid-cols-2 gap-4.5">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Secteur d'activité principal</span>
                <input value={form.secteur} onChange={setField('secteur')} placeholder="BTP — Gros œuvre" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Effectif salarié</span>
                <input value={form.effectif} onChange={setField('effectif')} type="number" placeholder="48" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm" />
              </label>
              <label className="flex flex-col gap-1.5 col-span-2">
                <span className="text-[13px] font-semibold">Description de l'activité</span>
                <textarea value={form.activite} onChange={setField('activite')} rows={4} placeholder="Décrivez les prestations de sous-traitance proposées…" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm resize-y" />
              </label>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h3 className="font-heading text-[17px] font-bold mb-5">3 · Coordonnées</h3>
            <div className="grid grid-cols-2 gap-4.5">
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">E-mail professionnel</span>
                <input value={form.email} onChange={setField('email')} type="email" placeholder="contact@ivoireconstruct.ci" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm" />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-[13px] font-semibold">Téléphone</span>
                <input value={form.tel} onChange={setField('tel')} placeholder="+225 07 00 00 00" className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm" />
              </label>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h3 className="font-heading text-[17px] font-bold mb-2">4 · Pièces justificatives</h3>
            <p className="mb-4.5 text-[13px] text-muted">
              Formats acceptés : PDF, JPG, PNG — max 10 Mo. Chaque fichier est analysé par antivirus (ClamAV).
            </p>
            <div className="p-8.5 text-center bg-panel rounded-2xl" style={{ border: '2px dashed #c8cdda' }}>
              <div className="text-[38px] mb-2 text-faint flex justify-center"><Icon name="UploadSimple" size={38} /></div>
              <div className="font-bold text-sm">Glissez vos fichiers ici</div>
              <div className="text-[12.5px] text-muted mt-1">RCCM, attestation fiscale, dossier technique, fiche d'adhésion</div>
              <button className="mt-3.5 px-4.5 py-2.5 border border-navy bg-white text-navy rounded-[10px] font-bold text-[13px] cursor-pointer">
                Parcourir
              </button>
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <h3 className="font-heading text-[17px] font-bold mb-1.5">5 · Récapitulatif</h3>
            <p className="mb-4.5 text-[13px] text-muted">
              Vérifiez vos informations. Après soumission, la BSTP-CI procède à une validation manuelle après visite terrain.
            </p>
            <div className="grid grid-cols-2 gap-x-8 border border-border rounded-xl px-5">
              {recap.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3 py-3 border-b border-[#f0f1f5]">
                  <span className="text-[13px] text-muted">{k}</span>
                  <span className="text-[13px] font-semibold text-right">{v}</span>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="flex justify-between mt-6.5 pt-5 border-t border-[#f0f1f5]">
          {step > 1 ? (
            <button onClick={() => setStep((s) => s - 1)} className="px-5 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer">
              ← Précédent
            </button>
          ) : <span />}
          <div className="flex-1" />
          {step === 5 ? (
            <button
              onClick={() => navigate('/entreprise/dashboard')}
              className="px-5.5 py-2.5 border-none bg-green text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
            >
              Soumettre pour validation
            </button>
          ) : (
            <button
              onClick={() => setStep((s) => Math.min(5, s + 1))}
              className="px-5.5 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
            >
              Continuer →
            </button>
          )}
        </div>
      </Card>
    </div>
  )
}
