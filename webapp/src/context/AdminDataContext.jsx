import { createContext, useContext, useMemo, useState } from 'react'
import { buildQueue, buildVisites, buildAgents, buildTransactions, auditLogSeed, TODAY_DAY } from '../data/admin.js'

const AdminDataContext = createContext(null)

export function AdminDataProvider({ children }) {
  const [decisions, setDecisions] = useState({}) // ncc -> 'approved' | 'rejected'
  const [submittedReports, setSubmittedReports] = useState({}) // ncc -> report
  const [txActions, setTxActions] = useState({}) // id -> { relanceSentAt, refundedAt }
  const [selectedVisitNcc, setSelectedVisitNcc] = useState(null) // shared so "Suivi des agents" can deep-link into a visit
  const [adminProfile, setAdminProfile] = useState({ name: 'K. Traoré', role: 'Administrateur fonctionnel', email: 'k.traore@bstp.ci' })
  const [currentPassword, setCurrentPassword] = useState('bstp2026')
  const [auditLog, setAuditLog] = useState(auditLogSeed)

  const queue = useMemo(() => buildQueue(), [])
  const visites = useMemo(() => buildVisites(submittedReports), [submittedReports])
  const agents = useMemo(() => buildAgents(visites), [visites])
  const transactions = useMemo(() => buildTransactions(txActions), [txActions])

  const AUDIT_IP = '10.12.4.18' // poste de l'utilisateur connecté (fictif, pour la démo)

  const logAction = (category, action, target, detail) => {
    const time = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    setAuditLog((log) => [
      { id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, category, action, target, detail, author: adminProfile.name, date: `${TODAY_DAY}/07 · ${time}`, ip: AUDIT_IP },
      ...log,
    ])
  }

  const approve = (ncc) => {
    setDecisions((d) => ({ ...d, [ncc]: 'approved' }))
    logAction('Validation', 'Soumission approuvée', queue.find((q) => q.ncc === ncc)?.name ?? ncc, `NCC ${ncc}`)
  }
  const reject = (ncc) => {
    setDecisions((d) => ({ ...d, [ncc]: 'rejected' }))
    logAction('Validation', 'Soumission rejetée', queue.find((q) => q.ncc === ncc)?.name ?? ncc, `NCC ${ncc}`)
  }
  const resetDecision = (ncc) => setDecisions((d) => { const c = { ...d }; delete c[ncc]; return c })

  const submitReport = (ncc, report) => {
    setSubmittedReports((r) => ({ ...r, [ncc]: report }))
    logAction('Rapports', 'Rapport de visite déposé', visites.find((v) => v.ncc === ncc)?.entreprise ?? ncc, 'Diagnostic SWOT/PESTEL et plan d\'action déposés')
  }

  const sendRelance = (id) => {
    setTxActions((a) => ({ ...a, [id]: { ...(a[id] || {}), relanceSentAt: '10/07/2026' } }))
    const tx = transactions.find((t) => t.id === id)
    logAction('Paiements', 'Relance de paiement envoyée', tx ? `${id} — ${tx.comp}` : id, tx ? `${tx.amount} FCFA` : undefined)
  }
  const refundTx = (id) => {
    setTxActions((a) => ({ ...a, [id]: { ...(a[id] || {}), refundedAt: '10/07/2026' } }))
    const tx = transactions.find((t) => t.id === id)
    logAction('Paiements', 'Remboursement effectué', tx ? `${id} — ${tx.comp}` : id, tx ? `${tx.amount} FCFA` : undefined)
  }

  const updateAdminProfile = (fields) => {
    logAction('Compte', 'Profil administrateur modifié', fields.name ?? adminProfile.name, `${adminProfile.name} → ${fields.name}, ${adminProfile.email} → ${fields.email}`)
    setAdminProfile((p) => ({ ...p, ...fields }))
  }
  const changePassword = (current, next) => {
    if (current !== currentPassword) return { ok: false, error: 'Mot de passe actuel incorrect.' }
    setCurrentPassword(next)
    logAction('Compte', 'Mot de passe modifié', adminProfile.name)
    return { ok: true }
  }

  const value = {
    queue, decisions, approve, reject, resetDecision,
    visites, submitReport,
    selectedVisitNcc, openVisit: setSelectedVisitNcc, closeVisit: () => setSelectedVisitNcc(null),
    agents,
    transactions, sendRelance, refundTx,
    adminProfile, updateAdminProfile, changePassword,
    auditLog, logAction,
  }

  return <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext)
  if (!ctx) throw new Error('useAdminData must be used within AdminDataProvider')
  return ctx
}
