import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import SearchInput from '../../components/ui/SearchInput.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { useAdminData } from '../../context/AdminDataContext.jsx'

const PAGE_SIZE = 10

function sentenceFor(a) {
  const t = a.target
  switch (a.action) {
    case 'Soumission approuvée': return `${a.author} a approuvé la soumission de ${t}`
    case 'Soumission rejetée': return `${a.author} a rejeté la soumission de ${t}`
    case 'Demande de correction rejetée': return `${a.author} a rejeté une demande de correction de ${t}`
    case 'Demande de correction approuvée': return `${a.author} a approuvé une demande de correction de ${t}`
    case 'Visite terrain reportée': return `${a.author} a reporté la visite terrain de ${t}`
    case 'Paiement confirmé (webhook agrégateur)': return `Paiement confirmé pour ${t} (webhook agrégateur)`
    case 'Pièce justificative validée (antivirus)': return `Pièce justificative de ${t} validée par l'antivirus`
    case 'Pièce justificative rejetée (menace détectée)': return `Pièce justificative de ${t} rejetée — menace détectée`
    case 'Abonnement souscrit': return `${a.author} a souscrit à l'offre ${t}`
    case 'Abonnement renouvelé': return `${a.author} a renouvelé son abonnement ${t}`
    case 'Export de données effectué': return `${a.author} a exporté les données du journal d'audit`
    case 'Rapport de visite déposé': return `${a.author} a déposé un rapport de visite pour ${t}`
    case 'Visite terrain planifiée': return `${a.author} a planifié une visite terrain pour ${t}`
    case 'Relance de paiement envoyée': return `${a.author} a envoyé une relance de paiement à ${t}`
    case 'Remboursement effectué': return `${a.author} a effectué un remboursement pour ${t}`
    case 'Paiement échoué (webhook agrégateur)': return `Paiement échoué pour ${t} (webhook agrégateur)`
    case 'Profil créé': return `${a.author} a créé le profil ${t}`
    case 'Profil modifié': return `${a.author} a modifié le profil ${t}`
    case 'Compte suspendu': return `${a.author} a suspendu le compte de ${t}`
    case 'Compte réactivé': return `${a.author} a réactivé le compte de ${t}`
    case 'Profil supprimé': return `${a.author} a supprimé le profil ${t}`
    case 'Réinitialisation mot de passe demandée': return `${a.author} a demandé une réinitialisation de mot de passe pour ${t}`
    case 'Tarif modifié': return `${a.author} a modifié le tarif de l'offre ${t}`
    case 'Profil administrateur modifié': return `${a.author} a modifié son profil administrateur`
    case 'Mot de passe modifié': return `${a.author} a modifié son mot de passe`
    case 'Connexion réussie (SSO Keycloak)': return `${a.author} s'est connecté(e) à la plateforme`
    default: return `${a.author} — ${a.action} : ${t}`
  }
}

function dotColor(a) {
  if (/approuvée|réactivé|créé|effectué|déposé|connecté/.test(a.action)) return '#3f9540'
  if (/rejetée|suspendu|supprimé|échoué/.test(a.action)) return '#c0392b'
  return '#1f2a6b'
}

function exportCsv(rows) {
  const header = ['Horodatage', 'Catégorie', 'Résumé', 'Détail', 'Poste']
  const escape = (v) => `"${String(v ?? '—').replace(/"/g, '""')}"`
  const lines = [header.join(';'), ...rows.map((r) => [r.date, r.category, sentenceFor(r), r.detail, r.ip].map(escape).join(';'))]
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `journal-audit-bstp-${Date.now()}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

export default function AuditLog() {
  const { auditLog } = useAdminData()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)

  const filtered = auditLog.filter((a) => {
    const needle = search.trim().toLowerCase()
    return !needle || `${sentenceFor(a)} ${a.detail ?? ''} ${a.category}`.toLowerCase().includes(needle)
  })

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const updateSearch = (v) => { setSearch(v); setPage(1) }

  return (
    <div>
      <div className="mb-5.5 flex items-start justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Journal d'audit</h1>
          <p className="mt-1.5 text-muted text-sm">Qui a fait quoi, sur quoi, et quand — toutes les actions effectuées sur la plateforme.</p>
        </div>
        <button
          onClick={() => exportCsv(filtered)}
          className="shrink-0 px-4 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer hover:border-navy flex items-center gap-2"
        >
          <Icon name="UploadSimple" size={15} className="rotate-180" /> Exporter (CSV)
        </button>
      </div>

      <div className="mb-3.5">
        <SearchInput value={search} onChange={updateSearch} placeholder="Rechercher une action, une entreprise, un auteur…" />
      </div>

      <Card className="overflow-hidden">
        <div className="p-5.5">
          <Stagger className="flex flex-col gap-0.5">
            {paginated.map((a) => (
              <StaggerItem key={a.id} className="flex gap-3.5 py-3 border-b border-[#f0f1f5] last:border-b-0">
                <div className="w-2.5 h-2.5 rounded-full mt-1.5 shrink-0" style={{ background: dotColor(a) }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[13.5px] font-semibold">{sentenceFor(a)}</div>
                  {a.detail && <div className="text-xs text-muted mt-0.5">{a.detail}</div>}
                </div>
                <div className="text-[11px] text-faint font-mono whitespace-nowrap shrink-0">{a.date}</div>
              </StaggerItem>
            ))}
          </Stagger>
          {filtered.length === 0 && (
            <div className="py-10 text-center text-faint">
              <Icon name="ClockCounterClockwise" size={26} className="mx-auto" />
              <div className="mt-2 text-[13px] font-semibold">Aucune action ne correspond à cette recherche.</div>
            </div>
          )}
        </div>
        <Pagination page={currentPage} pageCount={pageCount} onChange={setPage} />
      </Card>
    </div>
  )
}
