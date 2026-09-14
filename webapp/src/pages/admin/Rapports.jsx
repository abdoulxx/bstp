import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import Badge from '../../components/ui/Badge.jsx'
import SearchInput from '../../components/ui/SearchInput.jsx'
import FilterPills from '../../components/ui/FilterPills.jsx'
import Drawer from '../../components/ui/Drawer.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { useAdminData } from '../../context/AdminDataContext.jsx'

const STATUS_OPTIONS = ['Toutes', 'Rapport déposé', 'Planifiée', 'En retard']
const SWOT_FIELDS = [
  { key: 'forces', label: 'Forces', placeholder: 'Atouts constatés : savoir-faire, équipement, organisation…' },
  { key: 'faiblesses', label: 'Faiblesses', placeholder: 'Faiblesses relevées lors de la visite…' },
  { key: 'opportunites', label: 'Opportunités', placeholder: 'Marchés, partenariats ou évolutions favorables identifiés…' },
  { key: 'menaces', label: 'Menaces', placeholder: 'Risques concurrentiels, réglementaires ou sectoriels…' },
  { key: 'besoins', label: 'Besoins', placeholder: "Besoins d'accompagnement identifiés…" },
]
const DIAGNOSTIC_DOCS = [
  { key: 'docPointsCles', label: '20 points clés' },
  { key: 'docPrediagnostic', label: 'Rapport pré-diagnostic' },
  { key: 'docRapportVisite', label: 'Rapport de visite' },
]
const PESTEL_FIELDS = [
  { key: 'pestelPolitique', label: 'Politique', placeholder: "Réglementation, stabilité institutionnelle, soutien public…" },
  { key: 'pestelEconomique', label: 'Économique', placeholder: "Coûts, marché, pouvoir d'achat, accès au financement…" },
  { key: 'pestelSocioculturel', label: 'Socioculturel', placeholder: "Main-d'œuvre locale, image, attentes sociétales…" },
  { key: 'pestelTechnologique', label: 'Technologique', placeholder: 'Digitalisation, innovation, équipements…' },
  { key: 'pestelEcologique', label: 'Écologique', placeholder: 'Impact environnemental, gestion des déchets, énergie…' },
  { key: 'pestelLegal', label: 'Légal', placeholder: 'Conformité réglementaire, litiges, normes sectorielles…' },
]

export default function Rapports() {
  const { visites: allVisites, submitReport: submitReportCtx, selectedVisitNcc, openVisit, closeVisit, adminProfile } = useAdminData()
  const isAgent = adminProfile.role === 'Agent terrain'
  const visites = isAgent ? allVisites.filter((v) => v.agent === adminProfile.name) : allVisites

  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('Toutes')
  const [draft, setDraft] = useState({
    constat: '',
    effectifConstate: '',
    forces: '',
    faiblesses: '',
    opportunites: '',
    menaces: '',
    besoins: '',
    pestelPolitique: '',
    pestelEconomique: '',
    pestelSocioculturel: '',
    pestelTechnologique: '',
    pestelEcologique: '',
    pestelLegal: '',
    planAction: '',
    docPointsCles: '',
    docPrediagnostic: '',
    docRapportVisite: '',
  })

  const filtered = visites.filter((v) => {
    const needle = search.trim().toLowerCase()
    const matchesSearch = !needle || `${v.entreprise} ${v.agent} ${v.zone}`.toLowerCase().includes(needle)
    const matchesStatus = status === 'Toutes' || v.statut === status
    return matchesSearch && matchesStatus
  })

  const selected = visites.find((v) => v.ncc === selectedVisitNcc) || null

  const openItem = (ncc) => {
    openVisit(ncc)
    setDraft({
      constat: '',
      effectifConstate: '',
      forces: '',
      faiblesses: '',
      opportunites: '',
      menaces: '',
      besoins: '',
      pestelPolitique: '',
      pestelEconomique: '',
      pestelSocioculturel: '',
      pestelTechnologique: '',
      pestelEcologique: '',
      pestelLegal: '',
      planAction: '',
      docPointsCles: '',
      docPrediagnostic: '',
      docRapportVisite: '',
    })
  }
  const close = () => closeVisit()
  const setDraftFile = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.files?.[0]?.name ?? '' }))
  const submitReport = () => {
    submitReportCtx(selectedVisitNcc, {
      constat: draft.constat.trim() || 'Visite effectuée, aucune anomalie relevée.',
      effectifConstate: draft.effectifConstate || '—',
      forces: draft.forces.trim() || '—',
      faiblesses: draft.faiblesses.trim() || '—',
      opportunites: draft.opportunites.trim() || '—',
      menaces: draft.menaces.trim() || '—',
      besoins: draft.besoins.trim() || '—',
      pestelPolitique: draft.pestelPolitique.trim() || '—',
      pestelEconomique: draft.pestelEconomique.trim() || '—',
      pestelSocioculturel: draft.pestelSocioculturel.trim() || '—',
      pestelTechnologique: draft.pestelTechnologique.trim() || '—',
      pestelEcologique: draft.pestelEcologique.trim() || '—',
      pestelLegal: draft.pestelLegal.trim() || '—',
      planAction: draft.planAction.trim() || '—',
      docPointsCles: draft.docPointsCles,
      docPrediagnostic: draft.docPrediagnostic,
      docRapportVisite: draft.docRapportVisite,
      depotDate: '10/07/2026',
    })
    close()
  }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">{isAgent ? 'Mes rapports de visite' : 'Rapports & visites terrain'}</h1>
        <p className="mt-1.5 text-muted text-sm">
          {isAgent
            ? 'Vos visites assignées et le dépôt de vos rapports terrain.'
            : 'Planification des visites et dépôt des rapports par les agents terrain.'}
        </p>
      </div>

      <div className="flex items-center gap-3 mb-3.5 flex-wrap">
        <SearchInput value={search} onChange={setSearch} placeholder="Rechercher une entreprise, un agent, une zone…" />
        <FilterPills options={STATUS_OPTIONS} value={status} onChange={setStatus} />
      </div>

      <Card className="overflow-hidden">
        <div className="grid gap-3 px-5 py-3.5 bg-panel border-b border-border text-[11px] font-bold text-faint uppercase tracking-wide"
          style={{ gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1.2fr' }}>
          <span>Entreprise</span><span>Agent</span><span>Zone</span><span>Date</span><span>Statut</span>
        </div>
        <Stagger>
          {filtered.map((v) => (
            <StaggerItem
              key={v.ncc}
              onClick={() => openItem(v.ncc)}
              className="grid gap-3 px-5 py-4 border-b border-[#f0f1f5] items-center cursor-pointer hover:bg-panel"
              style={{ gridTemplateColumns: '2fr 1.2fr 1fr 1fr 1.2fr' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 shrink-0 rounded-[10px] bg-navy-light text-navy flex items-center justify-center">
                  <Icon name="Buildings" size={17} />
                </div>
                <span className="text-[13.5px] font-bold">{v.entreprise}</span>
              </div>
              <span className="text-[13px] text-[#4a5266]">{v.agent}</span>
              <span className="text-[13px] text-[#4a5266]">{v.zone}</span>
              <span className="text-xs text-faint font-mono">{v.date}</span>
              <span><Badge color={v.color} bg={v.bg}>{v.statut}</Badge></span>
            </StaggerItem>
          ))}
        </Stagger>
        {filtered.length === 0 && (
          <div className="py-10 px-5 text-center text-faint">
            <Icon name="MapTrifold" size={26} className="mx-auto" />
            <div className="mt-2 text-[13px] font-semibold">Aucune visite ne correspond à ces filtres.</div>
          </div>
        )}
      </Card>

      <Drawer open={!!selected} onClose={close}>
        {selected && (
          <Card className="p-6">
            <div className="flex items-center gap-4 pb-4.5 border-b border-[#f0f1f5] mb-4.5">
              <div className="w-13 h-13 rounded-xl bg-navy-light text-navy flex items-center justify-center" style={{ width: 52, height: 52 }}>
                <Icon name="Buildings" size={24} />
              </div>
              <div className="flex-1">
                <div className="text-[17px] font-extrabold">{selected.entreprise}</div>
                <div className="text-xs text-muted">Zone {selected.zone} · Agent {selected.agent}</div>
              </div>
              <Badge color={selected.color} bg={selected.bg}>{selected.statut}</Badge>
            </div>

            {selected.report ? (
              <>
                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-2">Constat terrain</h4>
                <p className="mb-4.5 text-[13.5px] leading-relaxed">{selected.report.constat}</p>
                <div className="mb-5">
                  <Field label="Effectif constaté" value={`${selected.report.effectifConstate} salariés`} />
                </div>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-3 pt-4 border-t border-[#f0f1f5]">
                  Diagnostic SWOT
                </h4>
                <div className="flex flex-col gap-3.5 mb-5">
                  {SWOT_FIELDS.map((f) => (
                    <CommentBlock key={f.key} label={f.label} value={selected.report[f.key]} />
                  ))}
                </div>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-3 pt-4 border-t border-[#f0f1f5]">
                  Documents
                </h4>
                <div className="flex flex-col gap-2 mb-5">
                  {DIAGNOSTIC_DOCS.map((d) => (
                    <div key={d.key} className="flex items-center gap-2.5 text-[13px]">
                      <Icon name="FilePdf" size={16} className="text-faint shrink-0" />
                      <span className="font-semibold">{d.label} :</span>
                      <span className={selected.report[d.key] ? 'text-ink' : 'text-faint'}>{selected.report[d.key] || 'Non fourni'}</span>
                    </div>
                  ))}
                </div>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-3 pt-4 border-t border-[#f0f1f5]">
                  Diagnostic PESTEL
                </h4>
                <div className="grid grid-cols-2 gap-3.5 mb-5">
                  {PESTEL_FIELDS.map((f) => (
                    <CommentBlock key={f.key} label={f.label} value={selected.report[f.key]} />
                  ))}
                </div>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-2 pt-4 border-t border-[#f0f1f5]">
                  Projet de plan d'action
                </h4>
                <p className="mb-2 text-[13.5px] leading-relaxed">{selected.report.planAction}</p>

                <div className="flex items-center justify-between pt-3.5 mt-3.5 border-t border-[#f0f1f5] text-[12.5px]">
                  <span className="text-muted">Fait le <strong className="text-ink font-mono">{selected.report.depotDate}</strong></span>
                  <span className="text-muted">Par <strong className="text-ink">{selected.agent}</strong></span>
                </div>
              </>
            ) : (
              <>
                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-1">Formulaire de rapport / diagnostic</h4>
                <p className="mb-4 text-[12.5px] text-muted">À remplir par l'agent terrain à l'issue de la visite.</p>
                <label className="flex flex-col gap-1.5 mb-3.5">
                  <span className="text-[13px] font-semibold">Constat terrain</span>
                  <textarea
                    value={draft.constat}
                    onChange={(e) => setDraft((d) => ({ ...d, constat: e.target.value }))}
                    rows={4}
                    placeholder="État des locaux, activité constatée, conformité avec la déclaration…"
                    className="w-full px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-[13px] resize-y"
                  />
                </label>
                <label className="flex flex-col gap-1.5 mb-5">
                  <span className="text-[13px] font-semibold">Effectif constaté</span>
                  <input
                    value={draft.effectifConstate}
                    onChange={(e) => setDraft((d) => ({ ...d, effectifConstate: e.target.value }))}
                    type="number"
                    placeholder="Nombre de salariés observés"
                    className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm"
                  />
                </label>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-1 pt-4 border-t border-[#f0f1f5]">
                  Diagnostic SWOT
                </h4>
                <p className="mb-3.5 text-[12.5px] text-muted">Analyse qualitative de l'agent à l'issue de la visite terrain.</p>

                {SWOT_FIELDS.map((f, idx) => (
                  <label key={f.key} className={`flex flex-col gap-1.5 ${idx === SWOT_FIELDS.length - 1 ? 'mb-5' : 'mb-3.5'}`}>
                    <span className="text-[13px] font-semibold">{f.label}</span>
                    <textarea
                      value={draft[f.key]}
                      onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                      rows={2}
                      placeholder={f.placeholder}
                      className="w-full px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-[13px] resize-y"
                    />
                  </label>
                ))}

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-1 pt-4 border-t border-[#f0f1f5]">
                  Diagnostic PESTEL
                </h4>
                <p className="mb-3.5 text-[12.5px] text-muted">Facteurs externes pouvant influencer l'activité de l'entreprise.</p>
                <div className="grid grid-cols-2 gap-3.5 mb-5">
                  {PESTEL_FIELDS.map((f) => (
                    <label key={f.key} className="flex flex-col gap-1.5">
                      <span className="text-[13px] font-semibold">{f.label}</span>
                      <textarea
                        value={draft[f.key]}
                        onChange={(e) => setDraft((d) => ({ ...d, [f.key]: e.target.value }))}
                        rows={2}
                        placeholder={f.placeholder}
                        className="w-full px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-[13px] resize-y"
                      />
                    </label>
                  ))}
                </div>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-1 pt-4 border-t border-[#f0f1f5]">
                  Projet de plan d'action
                </h4>
                <p className="mb-3.5 text-[12.5px] text-muted">Actions proposées à la suite du diagnostic SWOT/PESTEL.</p>
                <label className="flex flex-col gap-1.5 mb-5">
                  <textarea
                    value={draft.planAction}
                    onChange={(e) => setDraft((d) => ({ ...d, planAction: e.target.value }))}
                    rows={3}
                    placeholder="Actions recommandées, échéances, accompagnement envisagé…"
                    className="w-full px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-[13px] resize-y"
                  />
                </label>

                <h4 className="text-[13px] font-bold uppercase tracking-wide text-muted mb-1 pt-4 border-t border-[#f0f1f5]">
                  Documents
                </h4>
                <p className="mb-3.5 text-[12.5px] text-muted">Formats acceptés : PDF, JPG, PNG.</p>
                <div className="flex flex-col gap-3 mb-5">
                  {DIAGNOSTIC_DOCS.map((d) => (
                    <label
                      key={d.key}
                      className="flex items-center gap-3 px-3.5 py-3 rounded-[10px] cursor-pointer hover:bg-panel"
                      style={{ border: `1.5px dashed ${draft[d.key] ? '#3f9540' : '#c8cdda'}` }}
                    >
                      <input type="file" onChange={setDraftFile(d.key)} className="hidden" />
                      <Icon name={draft[d.key] ? 'CheckCircle' : 'UploadSimple'} size={19} className={draft[d.key] ? 'text-green shrink-0' : 'text-faint shrink-0'} />
                      <div className="flex-1 min-w-0">
                        <div className="text-[13px] font-semibold">{d.label}</div>
                        <div className={`text-[11.5px] truncate ${draft[d.key] ? 'text-green font-semibold' : 'text-orange font-semibold'}`}>
                          {draft[d.key] || 'Fichier requis — cliquez pour importer'}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                <button onClick={submitReport} className="w-full py-3 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer shadow-[0_4px_14px_-4px_rgba(31,42,107,.45)]">
                  Déposer le rapport
                </button>
              </>
            )}
          </Card>
        )}
      </Drawer>
    </div>
  )
}

function Field({ label, value, color, bold, mono }) {
  return (
    <div>
      <div className="text-[11px] text-faint font-semibold uppercase tracking-wide">{label}</div>
      <div className={`text-sm mt-1 ${bold ? 'font-bold' : 'font-semibold'} ${mono ? 'font-mono' : ''}`} style={color ? { color } : undefined}>
        {value}
      </div>
    </div>
  )
}

function CommentBlock({ label, value }) {
  return (
    <div>
      <div className="text-[11px] text-faint font-semibold uppercase tracking-wide mb-1">{label}</div>
      <div className="text-[13px] leading-relaxed">{value}</div>
    </div>
  )
}
