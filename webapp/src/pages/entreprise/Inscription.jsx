import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { formatPhone, formatAmount } from '../../lib/format.js'

// Ordre et numérotation calqués sur la Fiche de recensement BSTP-CI (N° D 03).
// Sections 1 à 10 = sections numérotées du document. La section 11 ("Commentaires
// de l'enquêteur") n'apparaît pas ici : elle est remplie par l'agent BSTP après
// visite terrain, pas par l'entreprise (cf. écran Rapports de visite côté admin).
const STEPS = [
  { n: 1, label: "Secteur d'activité" },
  { n: 2, label: 'Identification' },
  { n: 3, label: 'Usines' },
  { n: 4, label: 'Travaux spécialisés' },
  { n: 5, label: 'Sous-traitance' },
  { n: 6, label: 'Matières premières' },
  { n: 7, label: 'Produits fabriqués' },
  { n: 8, label: 'Références' },
  { n: 9, label: 'Personnel' },
  { n: 10, label: 'Matériel' },
  { n: 11, label: 'Pièces' },
  { n: 12, label: 'Récapitulatif' },
]

const FIELD = 'flex flex-col gap-1.5'
const LABEL = 'text-[13px] font-semibold'
const INPUT = 'px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm'

function Field({ label, mono, wide, unit, ...props }) {
  return (
    <label className={`${FIELD} ${wide ? 'col-span-2' : ''}`}>
      <span className={LABEL}>{label}</span>
      {unit ? (
        <div className="relative">
          <input {...props} className={`${INPUT} ${mono ? 'font-mono' : ''} w-full pr-11`} />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[12px] text-faint font-semibold pointer-events-none">
            {unit}
          </span>
        </div>
      ) : (
        <input {...props} className={`${INPUT} ${mono ? 'font-mono' : ''}`} />
      )}
    </label>
  )
}

function TextArea({ label, wide, ...props }) {
  return (
    <label className={`${FIELD} ${wide ? 'col-span-2' : ''}`}>
      <span className={LABEL}>{label}</span>
      <textarea {...props} className={`${INPUT} resize-y`} />
    </label>
  )
}

function EditableTable({ columns, rows, setRows }) {
  const template = `repeat(${columns.length}, 1fr) 32px`
  const addRow = () => setRows((r) => [...r, Object.fromEntries(columns.map((c) => [c.key, '']))])
  const removeRow = (i) => setRows((r) => r.filter((_, idx) => idx !== i))
  const setCell = (i, key, value, formatter) =>
    setRows((r) => r.map((row, idx) => (idx === i ? { ...row, [key]: formatter ? formatter(value) : value } : row)))
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <div className="grid gap-2 px-3 py-2.5 bg-panel border-b border-border text-[10.5px] font-bold text-faint uppercase tracking-wide" style={{ gridTemplateColumns: template }}>
        {columns.map((c) => <span key={c.key}>{c.label}</span>)}
        <span />
      </div>
      {rows.map((row, i) => (
        <div key={i} className="grid gap-2 px-3 py-2 border-b border-[#f0f1f5] items-center" style={{ gridTemplateColumns: template }}>
          {columns.map((c) =>
            c.options ? (
              <select
                key={c.key}
                value={row[c.key]}
                onChange={(e) => setCell(i, c.key, e.target.value, c.formatter)}
                className="px-2 py-1.5 border border-[#d6dae6] rounded-lg text-[12.5px] min-w-0 bg-white"
              >
                <option value="">Sélectionner…</option>
                {c.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input
                key={c.key}
                value={row[c.key]}
                onChange={(e) => setCell(i, c.key, e.target.value, c.formatter)}
                placeholder={c.placeholder}
                className="px-2 py-1.5 border border-[#d6dae6] rounded-lg text-[12.5px] min-w-0"
              />
            )
          )}
          <button onClick={() => removeRow(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
        </div>
      ))}
      <button onClick={addRow} className="w-full py-2.5 text-[12.5px] font-semibold text-navy hover:bg-panel cursor-pointer">
        + Ajouter une ligne
      </button>
    </div>
  )
}

const emptyRow = (cols) => Object.fromEntries(cols.map((c) => [c.key, '']))

const USINE_COLS = [
  { key: 'type' }, { key: 'typePrecision' }, { key: 'adresse' }, { key: 'dateCreation' }, { key: 'tel' },
  { key: 'surfaceTotale' }, { key: 'surfaceUtilisee' }, { key: 'puissance' }, { key: 'situation' }, { key: 'description' },
]
const TYPE_INSTALLATION_OPTIONS = ['Usine', 'Entrepôt', 'Atelier', 'Autres']
const TRAVAIL_COLS = [{ key: 'libelle' }, { key: 'description' }]
const SOUS_TRAITANCE_COLS = [
  { key: 'libelle' }, { key: 'secteurActivite' }, { key: 'sousSecteur' }, { key: 'description' },
  { key: 'nomSousTraitant' }, { key: 'pays' }, { key: 'montant' }, { key: 'annee' },
]
const MATIERE_PREMIERE_OPTIONS = ['Café', 'Cacao', 'Coton', 'Anacarde', 'Hévéa', 'Palmier à huile', 'Bois', 'Autres']
const MATIERE_COLS = [
  { key: 'libelle' }, { key: 'libellePrecision' }, { key: 'qteBrute' }, { key: 'qteTransformee' }, { key: 'qteExportee' }, { key: 'description' },
]
const CERTIFICAT_COLS = [
  { key: 'libelle' }, { key: 'delivrePar' }, { key: 'appliqueSur' }, { key: 'debut' }, { key: 'fin' }, { key: 'piece' },
]
function renouvellementProche(fin) {
  if (!fin) return false
  const echeance = new Date(fin)
  const dansUnAn = new Date()
  dansUnAn.setFullYear(dansUnAn.getFullYear() + 1)
  return echeance <= dansUnAn
}
const PRODUIT_COLS = [
  { key: 'nom', label: 'Nom du produit' }, { key: 'qte', label: 'Qté produite' },
  { key: 'capacite', label: 'Capacité annuelle' }, { key: 'export', label: '% export' },
]
const REFERENCE_COLS = [
  { key: 'entreprise', label: "Donneur d'ordres (entreprise)", placeholder: 'ex. SODECI' },
  { key: 'pays', label: 'Pays', placeholder: "Côte d'Ivoire" },
  { key: 'ville', label: 'Ville', placeholder: 'Abidjan' },
  { key: 'nature', label: 'Nature des travaux réalisés' },
  { key: 'montant', label: 'Montant du marché', formatter: formatAmount }, { key: 'annee', label: 'Année' },
]
const MATERIEL_COLS = [
  { key: 'type', label: 'Type / Modèle' }, { key: 'caracteristiques', label: 'Caractéristiques' },
  { key: 'origine', label: 'Origine constructeur' }, { key: 'annee', label: "Année d'acquisition" },
  { key: 'nombre', label: 'Nombre' }, { key: 'etat', label: 'État', options: ['Fonctionnel', 'Non fonctionnel'] },
  { key: 'observation', label: "Observation de l'état de l'équipement", placeholder: 'ex. manque de compétence, besoin de pièces de rechange…' },
]
const PERSONNEL_ROWS = [
  { key: 'cadres', label: 'Cadres' }, { key: 'maitrise', label: 'Agents de maîtrise' },
  { key: 'ouvriers', label: 'Ouvriers spécialisés' }, { key: 'stagiaires', label: 'Stagiaires' },
  { key: 'contractuels', label: 'Contractuels' }, { key: 'autres', label: 'Autres' },
]
const YEARS = ['2024', '2025', '2026']

export default function Inscription({ onSubmitted }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)

  const [form, setForm] = useState({
    activitesPrincipales: '', activitesSecondaires: '', autresActivites: '',
    raisonSociale: '', denomination: '', ncc: '', capitalSocial: '', langue: 'Français', type: 'Sous-traitant', categorie: '',
    dateCreation: '', formeJuridique: 'SARL', adressePostale: '', localisation: '',
    tel: '', fax: '', email: '', siteWeb: '', ca2023: '', ca2024: '', ca2025: '', capitalInvesti: '',
    dirigeantNom: '', dirigeantFonction: '', dirigeantCell: '', dirigeantEmail: '',
    interlocuteurNom: '', interlocuteurFonction: '', interlocuteurCell: '', interlocuteurEmail: '',
  })
  const setField = (k, formatter) => (e) => setForm((f) => ({ ...f, [k]: formatter ? formatter(e.target.value) : e.target.value }))

  const [autresContacts, setAutresContacts] = useState([])
  const addContact = () => setAutresContacts((c) => [...c, { nom: '', fonction: '', cell: '', email: '' }])
  const removeContact = (i) => setAutresContacts((c) => c.filter((_, idx) => idx !== i))
  const setContactField = (i, key, formatter) => (e) =>
    setAutresContacts((c) => c.map((row, idx) => (idx === i ? { ...row, [key]: formatter ? formatter(e.target.value) : e.target.value } : row)))

  const [usines, setUsines] = useState([emptyRow(USINE_COLS)])
  const addUsine = () => setUsines((rows) => [...rows, emptyRow(USINE_COLS)])
  const removeUsine = (i) => setUsines((rows) => rows.filter((_, idx) => idx !== i))
  const setUsineField = (i, key, formatter) => (e) =>
    setUsines((rows) => rows.map((row, idx) => (idx === i ? { ...row, [key]: formatter ? formatter(e.target.value) : e.target.value } : row)))

  const [travaux, setTravaux] = useState([emptyRow(TRAVAIL_COLS)])
  const addTravail = () => setTravaux((rows) => [...rows, emptyRow(TRAVAIL_COLS)])
  const removeTravail = (i) => setTravaux((rows) => rows.filter((_, idx) => idx !== i))
  const setTravailField = (i, key) => (e) =>
    setTravaux((rows) => rows.map((row, idx) => (idx === i ? { ...row, [key]: e.target.value } : row)))

  const [sousTraitance, setSousTraitance] = useState([emptyRow(SOUS_TRAITANCE_COLS)])
  const addSousTraitance = () => setSousTraitance((rows) => [...rows, emptyRow(SOUS_TRAITANCE_COLS)])
  const removeSousTraitance = (i) => setSousTraitance((rows) => rows.filter((_, idx) => idx !== i))
  const setSousTraitanceField = (i, key, formatter) => (e) =>
    setSousTraitance((rows) => rows.map((row, idx) => (idx === i ? { ...row, [key]: formatter ? formatter(e.target.value) : e.target.value } : row)))

  const [matieres, setMatieres] = useState([emptyRow(MATIERE_COLS)])
  const addMatiere = () => setMatieres((rows) => [...rows, emptyRow(MATIERE_COLS)])
  const removeMatiere = (i) => setMatieres((rows) => rows.filter((_, idx) => idx !== i))
  const setMatiereField = (i, key, formatter) => (e) =>
    setMatieres((rows) => rows.map((row, idx) => (idx === i ? { ...row, [key]: formatter ? formatter(e.target.value) : e.target.value } : row)))

  const [certificats, setCertificats] = useState([emptyRow(CERTIFICAT_COLS)])
  const addCertificat = () => setCertificats((rows) => [...rows, emptyRow(CERTIFICAT_COLS)])
  const removeCertificat = (i) => setCertificats((rows) => rows.filter((_, idx) => idx !== i))
  const setCertificatField = (i, key) => (e) =>
    setCertificats((rows) => rows.map((row, idx) => (idx === i ? { ...row, [key]: e.target.value } : row)))
  const setCertificatPiece = (i) => (e) =>
    setCertificats((rows) => rows.map((row, idx) => (idx === i ? { ...row, piece: e.target.files?.[0]?.name ?? '' } : row)))
  const [produits, setProduits] = useState([emptyRow(PRODUIT_COLS)])
  const [references, setReferences] = useState([emptyRow(REFERENCE_COLS)])
  const [materiels, setMateriels] = useState([emptyRow(MATERIEL_COLS)])
  const [personnel, setPersonnel] = useState({
    cadres: { 2024: '', 2025: '', 2026: '' },
    maitrise: { 2024: '', 2025: '', 2026: '' },
    ouvriers: { 2024: '', 2025: '', 2026: '' },
    stagiaires: { 2024: '', 2025: '', 2026: '' },
    contractuels: { 2024: '', 2025: '', 2026: '' },
    autres: { 2024: '', 2025: '', 2026: '' },
  })
  const setPersonnelCell = (row, year, value) => setPersonnel((p) => ({ ...p, [row]: { ...p[row], [year]: value } }))
  const totalYear = (year) => PERSONNEL_ROWS.reduce((sum, r) => sum + (parseInt(personnel[r.key][year], 10) || 0), 0)

  const filledCount = (rows, cols) => rows.filter((r) => cols.some((c) => r[c.key].trim())).length

  const recap = [
    ['Activité principale', form.activitesPrincipales || '—'],
    ['Raison sociale', form.raisonSociale || 'IvoireConstruct SARL'],
    ['NCC', form.ncc || 'CI-2019-A-1847'],
    ['Forme juridique', form.formeJuridique],
    ['Région', form.localisation || 'Abidjan'],
    ['Téléphone', form.tel || '+225 07 00 00 00'],
    ['E-mail', form.email || 'contact@ivoireconstruct.ci'],
    ['Dirigeant', form.dirigeantNom || '—'],
    ['Usines renseignées', String(filledCount(usines, USINE_COLS))],
    ['Produits renseignés', String(filledCount(produits, PRODUIT_COLS))],
    ['Références renseignées', String(filledCount(references, REFERENCE_COLS))],
    ['Effectif total 2026', String(totalYear('2026'))],
  ]

  return (
    <div className="min-h-screen bg-bg">
      <header className="h-16 bg-white border-b border-border flex items-center gap-3 px-6">
        <img src="/bstp-logo.png" alt="BSTP-CI" className="h-9 w-auto block" />
        <div className="flex flex-col leading-tight">
          <span className="font-extrabold text-sm text-navy tracking-tight">DATA HUB</span>
          <span className="text-[9.5px] text-muted font-semibold tracking-wide uppercase">Observatoire BSTP-CI</span>
        </div>
        <div className="flex-1" />
        <Link to="/login" className="text-[13px] font-semibold text-muted hover:text-navy">
          ← Retour à la connexion
        </Link>
      </header>

      <div className="mx-auto px-10 py-8" style={{ maxWidth: 980 }}>
        <div className="mb-4">
          <div className="text-xs font-bold text-orange tracking-wide uppercase mb-1.5">Nouvelle entreprise</div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Auto-enregistrement</h1>
          <p className="mt-1.5 text-muted text-sm">
            Rejoignez le répertoire national des entreprises labellisées — une saisie guidée, étape par étape,
            avec des contrôles immédiats.
          </p>
        </div>

        {/* En-tête fixe, reflète le haut de chaque page de la fiche papier — éditable et partagé avec l'étape 2 */}
        <Card className="p-4 px-5 mb-4 flex items-center gap-8">
          <label className="flex-1 flex flex-col gap-1">
            <span className="text-[10.5px] text-faint font-semibold uppercase tracking-wide">Nom entreprise (ST) à recenser</span>
            <input
              value={form.raisonSociale}
              onChange={setField('raisonSociale')}
              placeholder="IvoireConstruct SARL"
              className="text-[13.5px] font-bold border-none outline-none bg-transparent p-0"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-[10.5px] text-faint font-semibold uppercase tracking-wide">NCC</span>
            <input
              value={form.ncc}
              onChange={setField('ncc')}
              placeholder="CI-2019-A-1847"
              className="text-[13.5px] font-bold font-mono border-none outline-none bg-transparent p-0"
            />
          </label>
        </Card>

        <Card className="p-5 px-6 mb-4.5 overflow-x-auto">
          <div className="flex items-center min-w-max">
            {STEPS.map((s, i) => (
              <div key={s.n} className="flex items-center flex-1 last:flex-none">
                <div className="flex items-center gap-2">
                  <div
                    className="w-7.5 h-7.5 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                    style={{
                      background: step > s.n ? '#3f9540' : step === s.n ? '#1f2a6b' : '#e5e8f0',
                      color: step >= s.n ? '#fff' : '#9aa1b4',
                    }}
                  >
                    {step > s.n ? <Icon name="CheckCircle" size={14} /> : s.n}
                  </div>
                  <span
                    className="text-[11.5px] whitespace-nowrap"
                    style={{ fontWeight: step === s.n ? 700 : 600, color: step >= s.n ? '#1a2236' : '#9aa1b4' }}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && <div className="flex-1 h-0.5 bg-border mx-2.5 min-w-4" />}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-7">
          {step === 1 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-5">1 · Secteur d'activité</h3>
              <div className="grid grid-cols-1 gap-4.5">
                <TextArea label="Activités principales" value={form.activitesPrincipales} onChange={setField('activitesPrincipales')} rows={3} placeholder="Décrivez les prestations principales de l'entreprise…" />
                <TextArea label="Activités secondaires" value={form.activitesSecondaires} onChange={setField('activitesSecondaires')} rows={3} />
                <TextArea label="Autres activités" value={form.autresActivites} onChange={setField('autresActivites')} rows={2} />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-5">2 · Identification de l'entreprise</h3>
              <div className="grid grid-cols-2 gap-4.5 mb-6">
                <Field label="Raison sociale" wide value={form.raisonSociale} onChange={setField('raisonSociale')} placeholder="IvoireConstruct SARL" />
                <Field label="Dénomination" value={form.denomination} onChange={setField('denomination')} placeholder="IvoireConstruct" />
                <Field label="Numéro NCC" value={form.ncc} onChange={setField('ncc')} placeholder="CI-2019-A-1847" mono />
                <Field label="Capital social" value={form.capitalSocial} onChange={setField('capitalSocial', formatAmount)} placeholder="10 000 000 FCFA" />
                <label className={FIELD}>
                  <span className={LABEL}>Langue utilisée</span>
                  <select value={form.langue} onChange={setField('langue')} className={`${INPUT} bg-white`}>
                    <option>Français</option><option>Anglais</option><option>Bilingue</option>
                  </select>
                </label>
                <label className={FIELD}>
                  <span className={LABEL}>Type</span>
                  <select value={form.type} onChange={setField('type')} className={`${INPUT} bg-white`}>
                    <option>Sous-traitant</option><option>Donneur d'ordre</option>
                  </select>
                </label>
                <Field label="Catégorie d'entreprise" value={form.categorie} onChange={setField('categorie')} placeholder="Nationale, filiale, succursale…" />
                <Field label="Date de création" type="date" value={form.dateCreation} onChange={setField('dateCreation')} />
                <label className={FIELD}>
                  <span className={LABEL}>Forme juridique</span>
                  <select value={form.formeJuridique} onChange={setField('formeJuridique')} className={`${INPUT} bg-white`}>
                    <option>SARL</option><option>SA</option><option>SAS</option><option>Entreprise individuelle</option><option>GIE</option>
                  </select>
                </label>
                <Field label="Adresse postale" wide value={form.adressePostale} onChange={setField('adressePostale')} placeholder="01 BP 0000 Abidjan 01" />
                <Field label="Localisation géographique" wide value={form.localisation} onChange={setField('localisation')} placeholder="Rue, commune, repère…" />
                <Field label="Téléphone" value={form.tel} onChange={setField('tel', formatPhone)} placeholder="+225 07 00 00 00" />
                <Field label="Fax" value={form.fax} onChange={setField('fax', formatPhone)} placeholder="—" />
                <Field label="E-mail" type="email" value={form.email} onChange={setField('email')} placeholder="contact@ivoireconstruct.ci" />
                <Field label="Site web" value={form.siteWeb} onChange={setField('siteWeb')} placeholder="www.ivoireconstruct.ci" />
                <Field label="CA 2023 (FCFA)" value={form.ca2023} onChange={setField('ca2023', formatAmount)} placeholder="—" />
                <Field label="CA 2024 (FCFA)" value={form.ca2024} onChange={setField('ca2024', formatAmount)} placeholder="—" />
                <Field label="CA 2025 (FCFA)" value={form.ca2025} onChange={setField('ca2025', formatAmount)} placeholder="—" />
                <Field label="Capital investi 2024 ou 2025" value={form.capitalInvesti} onChange={setField('capitalInvesti', formatAmount)} placeholder="—" />
              </div>

              <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-3">Personnes à contacter</h4>
              <div className="mb-4">
                <div className="text-[12px] font-semibold text-muted mb-2">Dirigeant</div>
                <div className="grid grid-cols-2 gap-4.5">
                  <Field label="Nom du dirigeant" value={form.dirigeantNom} onChange={setField('dirigeantNom')} />
                  <Field label="Fonction" value={form.dirigeantFonction} onChange={setField('dirigeantFonction')} placeholder="Directeur général" />
                  <Field label="Cellulaire" value={form.dirigeantCell} onChange={setField('dirigeantCell', formatPhone)} placeholder="+225 07 00 00 00" />
                  <Field label="E-mail" type="email" value={form.dirigeantEmail} onChange={setField('dirigeantEmail')} />
                </div>
              </div>
              <div className="mb-4">
                <div className="text-[12px] font-semibold text-muted mb-2">Interlocuteur BSTP</div>
                <div className="grid grid-cols-2 gap-4.5">
                  <Field label="Nom interlocuteur BSTP" value={form.interlocuteurNom} onChange={setField('interlocuteurNom')} />
                  <Field label="Fonction" value={form.interlocuteurFonction} onChange={setField('interlocuteurFonction')} />
                  <Field label="Cellulaire" value={form.interlocuteurCell} onChange={setField('interlocuteurCell', formatPhone)} placeholder="+225 07 00 00 00" />
                  <Field label="E-mail" type="email" value={form.interlocuteurEmail} onChange={setField('interlocuteurEmail')} />
                </div>
              </div>

              {autresContacts.map((contact, i) => (
                <div key={i} className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="text-[12px] font-semibold text-muted">Autre personne à contacter</div>
                    <button onClick={() => removeContact(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
                  </div>
                  <div className="grid grid-cols-2 gap-4.5">
                    <Field label="Nom" value={contact.nom} onChange={setContactField(i, 'nom')} />
                    <Field label="Fonction" value={contact.fonction} onChange={setContactField(i, 'fonction')} />
                    <Field label="Cellulaire" value={contact.cell} onChange={setContactField(i, 'cell', formatPhone)} placeholder="+225 07 00 00 00" />
                    <Field label="E-mail" type="email" value={contact.email} onChange={setContactField(i, 'email')} />
                  </div>
                </div>
              ))}

              <button
                onClick={addContact}
                className="w-full py-2.5 text-[12.5px] font-semibold text-navy border border-dashed border-[#d6dae6] rounded-xl hover:bg-panel cursor-pointer"
              >
                + Ajouter une personne à contacter
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">3 · Usines</h3>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable à votre activité, laissez cette section vide.</p>
              <div className="flex flex-col gap-4.5 mb-4">
                {usines.map((usine, i) => (
                  <div key={i} className="border border-border rounded-xl p-4.5">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-[12px] font-semibold text-muted">Installation {i + 1}</span>
                      {usines.length > 1 && (
                        <button onClick={() => removeUsine(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4.5">
                      <label className={FIELD}>
                        <span className={LABEL}>Type d'installation</span>
                        <select value={usine.type} onChange={setUsineField(i, 'type')} className={`${INPUT} bg-white`}>
                          <option value="">Sélectionner…</option>
                          {TYPE_INSTALLATION_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </label>
                      {usine.type === 'Autres' && (
                        <Field label="Précisez" value={usine.typePrecision} onChange={setUsineField(i, 'typePrecision')} placeholder="Nature de l'installation…" />
                      )}
                      <Field label="Date de création" type="date" value={usine.dateCreation} onChange={setUsineField(i, 'dateCreation')} />
                      <Field label="Adresse" wide value={usine.adresse} onChange={setUsineField(i, 'adresse')} placeholder="Zone industrielle, commune, ville…" />
                      <Field label="Téléphone" value={usine.tel} onChange={setUsineField(i, 'tel', formatPhone)} placeholder="+225 07 00 00 00" />
                      <Field label="Situation géographique" value={usine.situation} onChange={setUsineField(i, 'situation')} />
                      <Field label="Surface totale" unit="m²" value={usine.surfaceTotale} onChange={setUsineField(i, 'surfaceTotale', formatAmount)} />
                      <Field label="Surface utilisée" unit="m²" value={usine.surfaceUtilisee} onChange={setUsineField(i, 'surfaceUtilisee', formatAmount)} />
                      <Field label="Puissance installée" unit="kW" value={usine.puissance} onChange={setUsineField(i, 'puissance', formatAmount)} />
                      <TextArea label="Description" wide value={usine.description} onChange={setUsineField(i, 'description')} rows={2} placeholder="Activité de l'installation, particularités…" />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={addUsine}
                className="w-full py-2.5 text-[12.5px] font-semibold text-navy border border-dashed border-[#d6dae6] rounded-xl hover:bg-panel cursor-pointer"
              >
                + Ajouter une usine
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">4 · Travaux spécialisés</h3>
              <p className="mb-4 text-[12.5px] text-muted">Travaux qui vous distinguent des autres entreprises du secteur.</p>
              <div className="flex flex-col gap-4.5 mb-4">
                {travaux.map((t, i) => (
                  <div key={i} className="border border-border rounded-xl p-4.5">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-[12px] font-semibold text-muted">Travail spécialisé {i + 1}</span>
                      {travaux.length > 1 && (
                        <button onClick={() => removeTravail(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
                      )}
                    </div>
                    <div className="flex flex-col gap-4.5">
                      <Field label="Libellé" value={t.libelle} onChange={setTravailField(i, 'libelle')} placeholder="ex. Terrassement en milieu rocheux" />
                      <TextArea label="Description" value={t.description} onChange={setTravailField(i, 'description')} rows={3} placeholder="Décrivez ce travail spécialisé et ce qui le distingue…" />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={addTravail}
                className="w-full py-2.5 text-[12.5px] font-semibold text-navy border border-dashed border-[#d6dae6] rounded-xl hover:bg-panel cursor-pointer"
              >
                + Ajouter un travail spécialisé
              </button>
            </>
          )}

          {step === 5 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">5 · Travaux confiés en sous-traitance</h3>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable à votre activité, laissez cette section vide.</p>
              <div className="flex flex-col gap-4.5 mb-4">
                {sousTraitance.map((t, i) => (
                  <div key={i} className="border border-border rounded-xl p-4.5">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-[12px] font-semibold text-muted">Travail confié {i + 1}</span>
                      {sousTraitance.length > 1 && (
                        <button onClick={() => removeSousTraitance(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4.5">
                      <Field label="Libellé" wide value={t.libelle} onChange={setSousTraitanceField(i, 'libelle')} placeholder="ex. Pose de canalisations" />
                      <Field label="Secteur d'activité" value={t.secteurActivite} onChange={setSousTraitanceField(i, 'secteurActivite')} />
                      <Field label="Sous-secteur" value={t.sousSecteur} onChange={setSousTraitanceField(i, 'sousSecteur')} />
                      <Field label="Nom du sous-traitant" value={t.nomSousTraitant} onChange={setSousTraitanceField(i, 'nomSousTraitant')} />
                      <Field label="Pays" value={t.pays} onChange={setSousTraitanceField(i, 'pays')} placeholder="Côte d'Ivoire" />
                      <Field label="Montant des travaux" unit="FCFA" value={t.montant} onChange={setSousTraitanceField(i, 'montant', formatAmount)} />
                      <Field label="Année" value={t.annee} onChange={setSousTraitanceField(i, 'annee')} placeholder="2025" />
                      <TextArea label="Description" wide value={t.description} onChange={setSousTraitanceField(i, 'description')} rows={2} placeholder="Nature des travaux confiés…" />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={addSousTraitance}
                className="w-full py-2.5 text-[12.5px] font-semibold text-navy border border-dashed border-[#d6dae6] rounded-xl hover:bg-panel cursor-pointer"
              >
                + Ajouter un travail confié en sous-traitance
              </button>
            </>
          )}

          {step === 6 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">6 · Matière première travaillée / services</h3>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable à votre activité, laissez cette section vide.</p>
              <div className="flex flex-col gap-4.5 mb-4">
                {matieres.map((m, i) => (
                  <div key={i} className="border border-border rounded-xl p-4.5">
                    <div className="flex items-center justify-between mb-3.5">
                      <span className="text-[12px] font-semibold text-muted">Matière première {i + 1}</span>
                      {matieres.length > 1 && (
                        <button onClick={() => removeMatiere(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4.5">
                      <label className={FIELD}>
                        <span className={LABEL}>Libellé</span>
                        <select value={m.libelle} onChange={setMatiereField(i, 'libelle')} className={`${INPUT} bg-white`}>
                          <option value="">Sélectionner…</option>
                          {MATIERE_PREMIERE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      </label>
                      {m.libelle === 'Autres' && (
                        <Field label="Précisez" value={m.libellePrecision} onChange={setMatiereField(i, 'libellePrecision')} placeholder="Nature de la matière première…" />
                      )}
                      <Field label="Quantité produit brut" unit="tonnes" value={m.qteBrute} onChange={setMatiereField(i, 'qteBrute', formatAmount)} />
                      <Field label="Quantité transformée" unit="tonnes" value={m.qteTransformee} onChange={setMatiereField(i, 'qteTransformee', formatAmount)} />
                      <Field label="Quantité brute exportée" unit="tonnes" value={m.qteExportee} onChange={setMatiereField(i, 'qteExportee', formatAmount)} />
                      <TextArea label="Description du service proposé" wide value={m.description} onChange={setMatiereField(i, 'description')} rows={2} placeholder="Dans le cas d'une prestation de service, décrivez le service proposé…" />
                    </div>
                  </div>
                ))}
              </div>
              <button
                onClick={addMatiere}
                className="w-full py-2.5 text-[12.5px] font-semibold text-navy border border-dashed border-[#d6dae6] rounded-xl hover:bg-panel cursor-pointer"
              >
                + Ajouter une matière première
              </button>
            </>
          )}

          {step === 7 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">7 · Produits fabriqués</h3>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable à votre activité, laissez le tableau vide.</p>
              <div className="mb-5.5">
                <EditableTable columns={PRODUIT_COLS} rows={produits} setRows={setProduits} />
              </div>
              <h4 className="font-heading text-sm font-bold mb-1.5">Certificats / labels de qualité / brevets / licences</h4>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable, laissez cette section vide.</p>
              <div className="flex flex-col gap-4.5 mb-4">
                {certificats.map((c, i) => {
                  const alerte = renouvellementProche(c.fin)
                  return (
                    <div key={i} className="border border-border rounded-xl p-4.5">
                      <div className="flex items-center justify-between mb-3.5">
                        <span className="text-[12px] font-semibold text-muted">Certification {i + 1}</span>
                        {certificats.length > 1 && (
                          <button onClick={() => removeCertificat(i)} className="text-faint hover:text-red text-sm cursor-pointer">✕</button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4.5">
                        <Field label="Certificat / label de qualité / brevet / licence" wide value={c.libelle} onChange={setCertificatField(i, 'libelle')} placeholder="ex. ISO 9001, Label de compétence BSTP-CI…" />
                        <Field label="Délivré par" value={c.delivrePar} onChange={setCertificatField(i, 'delivrePar')} />
                        <Field label="Appliqué sur (produits, procédés, entreprise, autres)" value={c.appliqueSur} onChange={setCertificatField(i, 'appliqueSur')} />
                        <Field label="Début" type="date" value={c.debut} onChange={setCertificatField(i, 'debut')} />
                        <div className={FIELD}>
                          <Field label="Fin" type="date" value={c.fin} onChange={setCertificatField(i, 'fin')} />
                          {alerte && (
                            <span className="text-[11.5px] font-semibold text-orange">⚠ Renouvellement à prévoir (échéance à moins d'un an)</span>
                          )}
                        </div>
                        <label className={FIELD}>
                          <span className={LABEL}>Pièce justificative</span>
                          <input type="file" onChange={setCertificatPiece(i)} className="text-[12.5px]" />
                          {c.piece && <span className="text-[11.5px] text-muted">{c.piece}</span>}
                        </label>
                      </div>
                    </div>
                  )
                })}
              </div>
              <button
                onClick={addCertificat}
                className="w-full py-2.5 text-[12.5px] font-semibold text-navy border border-dashed border-[#d6dae6] rounded-xl hover:bg-panel cursor-pointer"
              >
                + Ajouter un certificat / label / brevet / licence
              </button>
            </>
          )}

          {step === 8 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">8 · Références industrielles et commerciales</h3>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable, laissez ce tableau vide.</p>
              <EditableTable columns={REFERENCE_COLS} rows={references} setRows={setReferences} />
            </>
          )}

          {step === 9 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-4">9 · Qualification du personnel</h3>
              <div className="border border-border rounded-xl overflow-hidden">
                <div className="grid gap-2 px-3 py-2.5 bg-panel border-b border-border text-[10.5px] font-bold text-faint uppercase tracking-wide" style={{ gridTemplateColumns: '1.4fr repeat(3, 1fr)' }}>
                  <span></span>{YEARS.map((y) => <span key={y}>{y}</span>)}
                </div>
                {PERSONNEL_ROWS.map((r) => (
                  <div key={r.key} className="grid gap-2 px-3 py-2 border-b border-[#f0f1f5] items-center" style={{ gridTemplateColumns: '1.4fr repeat(3, 1fr)' }}>
                    <span className="text-[12.5px] font-semibold">{r.label}</span>
                    {YEARS.map((y) => (
                      <input
                        key={y}
                        type="number"
                        value={personnel[r.key][y]}
                        onChange={(e) => setPersonnelCell(r.key, y, e.target.value)}
                        className="px-2 py-1.5 border border-[#d6dae6] rounded-lg text-[12.5px]"
                      />
                    ))}
                  </div>
                ))}
                <div className="grid gap-2 px-3 py-2 items-center bg-panel" style={{ gridTemplateColumns: '1.4fr repeat(3, 1fr)' }}>
                  <span className="text-[12.5px] font-bold">Total</span>
                  {YEARS.map((y) => <span key={y} className="text-[12.5px] font-bold tabular-nums">{totalYear(y)}</span>)}
                </div>
              </div>
            </>
          )}

          {step === 10 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">10 · Moyens matériels et outillages spécifiques</h3>
              <p className="mb-4 text-[12.5px] text-muted">Si non applicable, laissez ce tableau vide.</p>
              <EditableTable columns={MATERIEL_COLS} rows={materiels} setRows={setMateriels} />
            </>
          )}

          {step === 11 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-2">Pièces justificatives</h3>
              <p className="mb-4.5 text-[13px] text-muted">
                Formats acceptés : PDF, JPG, PNG — max 10 Mo. Chaque fichier est analysé par antivirus (ClamAV).
              </p>
              <div className="p-8.5 text-center bg-panel rounded-2xl" style={{ border: '2px dashed #c8cdda' }}>
                <div className="text-[38px] mb-2 text-faint flex justify-center"><Icon name="UploadSimple" size={38} /></div>
                <div className="font-bold text-sm">Glissez vos fichiers ici</div>
                <div className="text-[12.5px] text-muted mt-1">RCCM, attestation fiscale, dossier technique, fiche d'adhésion (attestations de bonne exécution, plaquette de l'entreprise…)</div>
                <button className="mt-3.5 px-4.5 py-2.5 border border-navy bg-white text-navy rounded-[10px] font-bold text-[13px] cursor-pointer">
                  Parcourir
                </button>
              </div>
            </>
          )}

          {step === 12 && (
            <>
              <h3 className="font-heading text-[17px] font-bold mb-1.5">Récapitulatif</h3>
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
            {step === STEPS.length ? (
              <button
                onClick={() => { onSubmitted?.(); navigate('/entreprise/dashboard') }}
                className="px-5.5 py-2.5 border-none bg-green text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
              >
                Soumettre pour validation
              </button>
            ) : (
              <button
                onClick={() => setStep((s) => Math.min(STEPS.length, s + 1))}
                className="px-5.5 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
              >
                Continuer →
              </button>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
