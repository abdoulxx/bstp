// Données fictives + logique de calcul pour l'espace Administration BSTP-CI.
// "Aujourd'hui" fictif de la maquette : 10 juillet 2026 (cohérent avec les échéances affichées ailleurs).
export const TODAY_DAY = 10

export const ROLES = ['Agent terrain', 'Administrateur fonctionnel', 'Administrateur technique', 'Direction Générale']

// Les 4 premiers sont affichés en StatCard ; les 2 derniers ("secondaires") sont
// repris en petit texte dans les en-têtes des cartes graphiques du dashboard admin.
export const admDashStats = [
  { label: 'En attente de validation', value: 12, sub: 'à traiter', icon: 'Tray', iconBg: '#fdf1e5', iconColor: '#ef7d18' },
  { label: 'Validées ce mois', value: 87, sub: 'dossiers traités', icon: 'CheckCircle', iconBg: '#eaf4ea', iconColor: '#3f9540' },
  { label: 'Visites planifiées', value: 9, sub: 'agents terrain', icon: 'MapTrifold', iconBg: '#eef1fb', iconColor: '#1f2a6b' },
  { label: 'Encaissé ce mois', value: '38,5 M', sub: 'FCFA', icon: 'Money', iconBg: '#eaf4ea', iconColor: '#3f9540' },
  { label: 'Délai moyen de traitement', value: '3,2 j', sub: 'soumission → décision', icon: 'Clock', iconBg: '#f4f5f8', iconColor: '#1a2236' },
  { label: 'Taux de conversion', value: '62%', sub: 'souscriptions', icon: 'ChartLineUp', iconBg: '#eef1fb', iconColor: '#1f2a6b' },
]

export const admValidationsTrend = {
  labels: ['Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'],
  data: [58, 63, 71, 68, 79, 87],
  rejected: [6, 5, 8, 7, 6, 8],
}

export const admStatusBreakdown = [
  { label: 'Validées', count: 87, color: '#3f9540' },
  { label: 'En attente', count: 12, color: '#ef7d18' },
  { label: 'Rejetées', count: 8, color: '#c0392b' },
].map((x, _, arr) => {
  const total = arr.reduce((sum, y) => sum + y.count, 0)
  return { ...x, pct: Math.round((x.count / total) * 100) }
})

export const admActivity = [
  { dot: '#3f9540', title: 'Sahel Logistics SARL validée', meta: 'Agent K. Traoré — visite terrain du 05/07', date: '05 JUIL' },
  { dot: '#c0392b', title: 'Paiement TX-9840 échoué', meta: 'Sahel Logistics — Carte Visa', date: '06 JUIL' },
  { dot: '#ef7d18', title: 'Nouvelle demande de correction reçue', meta: 'IvoireConstruct SARL — effectif salarié', date: '28 JUIN' },
  { dot: '#1f2a6b', title: 'Visite terrain planifiée', meta: 'AgroPlus CI — zone Bouaké — M. Koné', date: '08 JUIL' },
]

export const adminStats = [
  { label: 'En attente de validation', value: 12, color: '#ef7d18' },
  { label: 'Validées ce mois', value: 87, color: '#3f9540' },
  { label: 'Visites planifiées', value: 9, color: '#1f2a6b' },
  { label: 'Délai moyen de traitement', value: '3,2 j', color: '#1a2236' },
]

// ---------- File de validation ----------

const pad2 = (n) => String(n).padStart(2, '0') + '/07'

export const queueBase = [
  { ncc: 'CI-2021-B-3042', name: 'Sahel Logistics SARL', type: 'Inscription', sector: 'Transport & logistique', region: 'Abidjan — Yopougon', effectif: '62 salariés', agent: 'K. Traoré', status: 'Visite effectuée', date: '05/07', changes: [] },
  { ncc: 'CI-2019-A-1847', name: 'IvoireConstruct SARL', type: 'Mise à jour', sector: 'BTP — Gros œuvre', region: 'Abidjan — Marcory Zone 4', effectif: '48 salariés', agent: 'K. Traoré', status: 'À vérifier', date: '04/07', changes: [{ field: 'Effectif salarié', from: '42', to: '48' }] },
  { ncc: 'CI-2022-C-5511', name: 'AgroPlus CI', type: 'Inscription', sector: 'Agro-industrie', region: 'Bouaké', effectif: '34 salariés', agent: 'M. Koné', status: 'Visite planifiée', date: '04/07', changes: [] },
  { ncc: 'CI-2020-A-2290', name: 'TechnoServ SA', type: 'Inscription', sector: 'Services numériques', region: 'Abidjan — Plateau', effectif: '21 salariés', agent: 'K. Traoré', status: 'À vérifier', date: '03/07', changes: [] },
  { ncc: 'CI-2023-D-6120', name: 'Port Bâtir SARL', type: 'Mise à jour', sector: 'BTP', region: 'Abidjan — Marcory', effectif: '29 salariés', agent: 'A. Bamba', status: 'À vérifier', date: '02/07', changes: [{ field: 'Effectif salarié', from: '24', to: '29' }] },
]

export function nextActionOf(status, daysAgo) {
  if (status === 'Visite effectuée') return { group: 'ready', label: 'Prêt à décider', color: '#2e7031', bg: '#eaf4ea' }
  if (status === 'Visite planifiée') return { group: 'planned', label: 'Visite planifiée', color: '#1f2a6b', bg: '#eef1fb' }
  const urgent = daysAgo >= 7
  return { group: 'pending', label: `Visite à planifier — ${daysAgo} j`, color: urgent ? '#c0392b' : '#ef7d18', bg: urgent ? '#fbecea' : '#fdf1e5' }
}

function buildSubmissionHistory(q) {
  const events = [{ date: q.date, label: `Soumission reçue (${q.type})`, meta: 'Formulaire complété en ligne', dot: '#9aa1b4' }]
  if (q.status === 'Visite effectuée') {
    events.unshift({ date: pad2(parseInt(q.date, 10) + 1), label: 'Visite terrain effectuée', meta: `Agent ${q.agent}`, dot: '#3f9540' })
  } else if (q.status === 'Visite planifiée') {
    events.unshift({ date: pad2(TODAY_DAY + 2), label: 'Visite terrain planifiée', meta: `Agent ${q.agent}`, dot: '#1f2a6b' })
  } else {
    events.unshift({ date: pad2(TODAY_DAY), label: 'En attente de planification de la visite terrain', meta: `Agent référent : ${q.agent}`, dot: '#ef7d18' })
  }
  return events
}

export function buildQueue() {
  return queueBase.map((q) => {
    const daysAgo = TODAY_DAY - parseInt(q.date.split('/')[0], 10)
    const action = nextActionOf(q.status, daysAgo)
    return {
      ...q,
      daysAgo,
      nextAction: action.label,
      nextActionGroup: action.group,
      nextActionColor: action.color,
      nextActionBg: action.bg,
      hasChanges: q.changes.length > 0,
      history: buildSubmissionHistory(q),
    }
  })
}

export const subDocs = [
  { name: 'RCCM_2024.pdf', status: 'Sain', color: '#3f9540' },
  { name: 'DGI_attestation.pdf', status: 'Sain', color: '#3f9540' },
  { name: 'References_chantiers.pdf', status: 'Sain', color: '#3f9540' },
]

export const subChecks = [
  { label: 'Format des champs', ok: true },
  { label: 'NCC unique dans le référentiel', ok: true },
  { label: 'Cohérence secteur / activité', ok: true },
  { label: 'Visite terrain effectuée', ok: true },
]

// ---------- Rapports de visite ----------

export const visitesBase = [
  { ncc: 'CI-2021-B-3042', entreprise: 'Sahel Logistics SARL', agent: 'K. Traoré', zone: 'Yopougon', date: '05/07/2026', statut: 'Rapport déposé',
    report: {
      constat: "Locaux visités le 05/07 : entrepôt et bureaux conformes à la déclaration. Activité de transport et logistique confirmée sur site.",
      effectifConstate: '58',
      depotDate: '05/07/2026',
      forces: 'Flotte de véhicules récente, entrepôt bien organisé, personnel qualifié et fidélisé.',
      faiblesses: "Système de suivi des livraisons encore manuel — gagnerait à être informatisé.",
      opportunites: "Forte demande logistique liée aux chantiers BTP en cours dans la zone de Yopougon.",
      menaces: "Concurrence de transporteurs informels pratiquant des tarifs plus bas.",
      besoins: "Accompagnement pour la digitalisation du suivi logistique et formation du personnel aux nouveaux outils.",
      docPointsCles: '20_points_cles_sahel.pdf',
      docPrediagnostic: 'rapport_prediagnostic_sahel.pdf',
      docRapportVisite: 'rapport_visite_sahel.pdf',
      pestelPolitique: "Zone logistique stable, soutenue par les autorités portuaires.",
      pestelEconomique: "Coût du carburant en hausse, pression sur les marges de transport.",
      pestelSocioculturel: "Bon ancrage local, personnel majoritairement recruté à Yopougon.",
      pestelTechnologique: "Suivi des livraisons encore manuel, faible digitalisation.",
      pestelEcologique: "Flotte récente mais aucune démarche de réduction d'émissions engagée.",
      pestelLegal: "Conforme aux exigences RCCM et DGI en vigueur.",
      planAction: "Accompagner l'informatisation du suivi des livraisons et engager une réflexion sur le renouvellement énergétique de la flotte d'ici 18 mois.",
    } },
  { ncc: 'CI-2022-C-5511', entreprise: 'AgroPlus CI', agent: 'M. Koné', zone: 'Bouaké', date: '08/07/2026', statut: 'Planifiée', report: null },
  { ncc: 'CI-2020-A-2290', entreprise: 'TechnoServ SA', agent: 'K. Traoré', zone: 'Plateau', date: '09/07/2026', statut: 'Planifiée', report: null },
  { ncc: 'CI-2023-D-6120', entreprise: 'Port Bâtir SARL', agent: 'A. Bamba', zone: 'Marcory', date: '01/07/2026', statut: 'En retard', report: null },
]

export const VISITE_STATUS_STYLE = {
  'Rapport déposé': { color: '#3f9540', bg: '#eaf4ea' },
  'Planifiée': { color: '#1f2a6b', bg: '#eef1fb' },
  'En retard': { color: '#c0392b', bg: '#fbecea' },
}

export function buildVisites(submittedReports) {
  return visitesBase.map((v) => {
    const submitted = submittedReports[v.ncc]
    const report = submitted || v.report
    const statut = submitted ? 'Rapport déposé' : v.statut
    const style = VISITE_STATUS_STYLE[statut]
    return {
      ...v,
      statut,
      ...style,
      report,
    }
  })
}

// ---------- Suivi des agents ----------

export const agentsBase = [
  { name: 'K. Traoré', init: 'KT', zone: 'Abidjan Sud', done: 37, planned: 3, role: 'Agent terrain', email: 'k.traore@bstp.ci', phone: '+225 07 12 34 56 78', mfa: true, trend: [4, 5, 6, 6, 7, 8], skills: { volume: 92, reactivite: 88, qualite: 95, couverture: 80 } },
  { name: 'M. Koné', init: 'MK', zone: 'Centre', done: 28, planned: 4, role: 'Agent terrain', email: 'm.kone@bstp.ci', phone: '+225 07 23 45 67 89', mfa: true, trend: [3, 4, 5, 5, 5, 6], skills: { volume: 78, reactivite: 91, qualite: 85, couverture: 70 } },
  { name: 'A. Bamba', init: 'AB', zone: 'Abidjan Nord', done: 22, planned: 5, role: 'Agent terrain', email: 'a.bamba@bstp.ci', phone: '+225 07 34 56 78 90', mfa: true, trend: [2, 3, 4, 4, 4, 5], skills: { volume: 62, reactivite: 68, qualite: 74, couverture: 60 } },
  { name: 'F. Diallo', init: 'FD', zone: 'San-Pédro', done: 15, planned: 6, role: 'Agent terrain', email: 'f.diallo@bstp.ci', phone: '+225 07 45 67 89 01', mfa: false, trend: [3, 3, 2, 3, 2, 2], skills: { volume: 48, reactivite: 55, qualite: 60, couverture: 45 } },
].map((a) => ({ ...a, rate: Math.round((a.done / (a.done + a.planned)) * 100) }))

export function perfLabelOf(rate) {
  if (rate >= 90) return { label: 'Excellent', color: '#1f2a6b', bg: '#eef1fb' }
  if (rate >= 80) return { label: 'Bon', color: '#3f9540', bg: '#eaf4ea' }
  return { label: 'À accompagner', color: '#ef7d18', bg: '#fdf1e5' }
}

const toSortable = (d) => {
  const [dd, mm, yyyy] = d.split('/')
  return `${yyyy}-${mm}-${dd}`
}

export function buildAgents(visites) {
  return agentsBase.map((a) => {
    const upcoming = visites
      .filter((v) => v.agent === a.name && v.statut !== 'Rapport déposé')
      .sort((x, y) => toSortable(x.date).localeCompare(toSortable(y.date)))
    const perf = perfLabelOf(a.rate)
    return {
      ...a,
      perfLabel: perf.label,
      perfColor: perf.color,
      perfBg: perf.bg,
      nextVisit: upcoming[0] ? `${upcoming[0].entreprise} — ${upcoming[0].date.slice(0, 5)}` : 'Aucune visite planifiée',
      mfaLabel: a.mfa ? 'MFA activé' : 'MFA non activé',
      mfaColor: a.mfa ? '#2e7031' : '#c0392b',
      mfaBg: a.mfa ? '#eaf4ea' : '#fbecea',
    }
  })
}

export const agentTrends = { labels: ['Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'] }

// ---------- Back-office paiements ----------

export const TX_STATUS_STYLE = {
  'Confirmé': { color: '#3f9540', bg: '#eaf4ea' },
  'Échoué': { color: '#c0392b', bg: '#fbecea' },
  'En attente': { color: '#ef7d18', bg: '#fdf1e5' },
  'Impayé': { color: '#c0392b', bg: '#fbecea' },
  'Remboursé': { color: '#6a7288', bg: '#f4f5f8' },
}

export const transactionsBase = [
  { id: 'TX-9842', comp: 'IvoireConstruct SARL', method: 'Orange Money', amount: '2 500 000', status: 'Confirmé', date: '07/07 · 14:22', plan: 'Premium — renouvellement annuel', ref: 'AGG-77241-OM' },
  { id: 'TX-9841', comp: 'AgroPlus CI', method: 'Wave', amount: '1 200 000', status: 'Confirmé', date: '07/07 · 11:08', plan: 'Adhérente — renouvellement annuel', ref: 'AGG-77198-WV' },
  { id: 'TX-9840', comp: 'Sahel Logistics', method: 'Carte Visa', amount: '5 000 000', status: 'Échoué', date: '06/07 · 17:45', plan: 'Platinium — souscription initiale', ref: 'AGG-77150-CB' },
  { id: 'TX-9839', comp: 'TechnoServ SA', method: 'MTN MoMo', amount: '2 500 000', status: 'En attente', date: '06/07 · 09:30', plan: 'Premium — renouvellement annuel', ref: 'AGG-77132-MTN' },
  { id: 'TX-9838', comp: 'Port Bâtir SARL', method: 'Moov Money', amount: '1 200 000', status: 'Confirmé', date: '05/07 · 16:12', plan: 'Adhérente — renouvellement annuel', ref: 'AGG-77098-MV' },
  { id: 'TX-9837', comp: 'TechnoServ SA', method: '—', amount: '2 500 000', status: 'Impayé', date: 'échéance dépassée le 30/06', plan: 'Premium — renouvellement annuel', ref: '—' },
]

export function buildTransactions(txActions) {
  return transactionsBase.map((t) => {
    const action = txActions[t.id]
    const status = action?.refundedAt ? 'Remboursé' : t.status
    const style = TX_STATUS_STYLE[status]
    const history = [{ date: t.date, label: 'Paiement initié', dot: '#9aa1b4' }]
    if (t.status === 'Confirmé') history.unshift({ date: t.date, label: "Webhook de confirmation reçu (signé)", dot: '#3f9540' })
    else if (t.status === 'Échoué') history.unshift({ date: t.date, label: "Échec retourné par l'agrégateur", dot: '#c0392b' })
    else if (t.status === 'En attente') history.unshift({ date: t.date, label: 'En attente de confirmation webhook', dot: '#ef7d18' })
    else if (t.status === 'Impayé') history.unshift({ date: t.date, label: 'Échéance dépassée sans paiement reçu', dot: '#c0392b' })
    if (action?.relanceSentAt) history.unshift({ date: action.relanceSentAt, label: 'Relance envoyée par e-mail', dot: '#ef7d18' })
    if (action?.refundedAt) history.unshift({ date: action.refundedAt, label: 'Remboursement effectué', dot: '#6a7288' })
    return { ...t, status, color: style.color, bg: style.bg, history }
  })
}

export const payStats = [
  { label: 'Encaissé ce mois', value: '38,5 M', unit: 'FCFA', color: '#3f9540' },
  { label: 'Taux de conversion', value: '62%', unit: 'souscriptions', color: '#1f2a6b' },
  { label: 'Paiements échoués', value: '7', unit: 'à relancer', color: '#ef7d18' },
  { label: 'Impayés / échéances', value: '3', unit: 'relances envoyées', color: '#c0392b' },
]

// ---------- Journal d'audit ----------

export const AUDIT_CATEGORIES = ['Validation', 'Rapports', 'Paiements', 'Profils', 'Tarification', 'Compte', 'Système']

const IP = {
  'K. Traoré': '10.12.4.18',
  'M. Koné': '10.12.4.25',
  'A. Bamba': '10.12.4.31',
  'F. Diallo': '10.12.4.44',
  'S. Ouattara': '10.12.2.11',
  'D. Yao': '10.12.1.5',
  'R. Coulibaly': '10.12.9.60',
}

export const auditLogSeed = [
  { id: 'a1', category: 'Compte', action: 'Connexion réussie (SSO Keycloak)', target: 'K. Traoré', detail: 'MFA validé', author: 'K. Traoré', date: `${TODAY_DAY}/07 · 08:02`, ip: IP['K. Traoré'] },
  { id: 'a2', category: 'Paiements', action: 'Relance de paiement envoyée', target: 'TX-9840 — Sahel Logistics', detail: 'Notification e-mail', author: 'S. Ouattara', date: '07/07 · 08:52', ip: IP['S. Ouattara'] },
  { id: 'a3', category: 'Système', action: 'Paiement échoué (webhook agrégateur)', target: 'TX-9840 — Sahel Logistics', detail: 'Carte Visa — 5 000 000 FCFA', author: 'Système (agrégateur)', date: '06/07 · 17:45', ip: '—' },
  { id: 'a4', category: 'Paiements', action: 'Paiement confirmé (webhook agrégateur)', target: 'IvoireConstruct SARL', detail: 'Orange Money — 2 500 000 FCFA', author: 'Système (agrégateur)', date: '07/07 · 14:22', ip: '—' },
  { id: 'a5', category: 'Validation', action: 'Soumission approuvée', target: 'Sahel Logistics SARL', detail: 'NCC CI-2021-B-3042', author: 'K. Traoré', date: '05/07 · 09:14', ip: IP['K. Traoré'] },
  { id: 'a6', category: 'Rapports', action: 'Rapport de visite déposé', target: 'Sahel Logistics SARL', detail: 'Recommandation : Favorable · effectif constaté 58', author: 'K. Traoré', date: '05/07 · 09:10', ip: IP['K. Traoré'] },
  { id: 'a7', category: 'Rapports', action: 'Visite terrain planifiée', target: 'AgroPlus CI', detail: 'Zone Bouaké — 08/07/2026', author: 'M. Koné', date: '04/07 · 16:40', ip: IP['M. Koné'] },
  { id: 'a8', category: 'Rapports', action: 'Visite terrain planifiée', target: 'TechnoServ SA', detail: 'Zone Plateau — 09/07/2026', author: 'K. Traoré', date: '03/07 · 11:05', ip: IP['K. Traoré'] },
  { id: 'a9', category: 'Validation', action: 'Soumission rejetée', target: 'Bâti Plus CI', detail: 'Dossier technique incomplet', author: 'K. Traoré', date: '03/07 · 09:40', ip: IP['K. Traoré'] },
  { id: 'a10', category: 'Profils', action: 'Compte suspendu', target: 'R. Coulibaly', detail: 'Administrateur technique', author: 'S. Ouattara', date: '01/07 · 10:05', ip: IP['S. Ouattara'] },
  { id: 'a11', category: 'Rapports', action: 'Visite terrain reportée', target: 'Port Bâtir SARL', detail: 'Zone Marcory — report au 12/07', author: 'A. Bamba', date: '30/06 · 15:12', ip: IP['A. Bamba'] },
  { id: 'a12', category: 'Système', action: 'Pièce justificative validée (antivirus)', target: 'Groupe Diarra Travaux', detail: 'RCCM_2026.pdf — ClamAV : sain', author: 'Système (ClamAV)', date: '29/06 · 13:08', ip: '—' },
  { id: 'a13', category: 'Système', action: 'Pièce justificative rejetée (menace détectée)', target: 'Confort Habitat SARL', detail: 'Dossier_technique.pdf — signature détectée', author: 'Système (ClamAV)', date: '28/06 · 09:33', ip: '—' },
  { id: 'a14', category: 'Validation', action: 'Demande de correction rejetée', target: 'IvoireConstruct SARL', detail: 'Secteur secondaire — pièce manquante', author: 'K. Traoré', date: '02/06 · 11:20', ip: IP['K. Traoré'] },
  { id: 'a15', category: 'Validation', action: 'Demande de correction approuvée', target: 'IvoireConstruct SARL', detail: "Adresse du siège : Cocody → Marcory Zone 4", author: 'K. Traoré', date: '10/06 · 09:55', ip: IP['K. Traoré'] },
  { id: 'a16', category: 'Paiements', action: 'Abonnement souscrit', target: 'Premium', detail: 'Atlantique BTP — 2 500 000 FCFA', author: 'Atlantique BTP', date: '27/06 · 10:44', ip: '—' },
  { id: 'a17', category: 'Paiements', action: 'Abonnement renouvelé', target: 'Adhérente', detail: 'AgroPlus CI — 1 200 000 FCFA', author: 'AgroPlus CI', date: '25/06 · 16:02', ip: '—' },
  { id: 'a18', category: 'Profils', action: 'Profil créé', target: 'F. Diallo', detail: 'Rôle : Agent terrain', author: 'S. Ouattara', date: '24/06 · 14:18', ip: IP['S. Ouattara'] },
  { id: 'a19', category: 'Rapports', action: 'Rapport de visite déposé', target: 'Port Bâtir SARL', detail: 'Recommandation : Réservé · effectif constaté 27', author: 'A. Bamba', date: '22/06 · 17:30', ip: IP['A. Bamba'] },
  { id: 'a20', category: 'Validation', action: 'Soumission approuvée', target: 'Ivoire VRD Services', detail: 'NCC CI-2024-B-8821', author: 'M. Koné', date: '20/06 · 10:12', ip: IP['M. Koné'] },
  { id: 'a21', category: 'Tarification', action: 'Tarif modifié', target: 'Platinium', detail: '4 500 000 → 5 000 000 FCFA', author: 'D. Yao', date: '18/06 · 09:00', ip: IP['D. Yao'] },
  { id: 'a22', category: 'Profils', action: 'Réinitialisation mot de passe demandée', target: 'M. Koné', detail: 'Agent terrain', author: 'M. Koné', date: '17/06 · 08:20', ip: IP['M. Koné'] },
  { id: 'a23', category: 'Système', action: 'Export de données effectué', target: 'Journal d’audit', detail: 'Export CSV — 30 derniers jours', author: 'S. Ouattara', date: '16/06 · 15:47', ip: IP['S. Ouattara'] },
  { id: 'a24', category: 'Rapports', action: 'Visite terrain planifiée', target: 'Confort Habitat SARL', detail: 'Zone Cocody — 26/06/2026', author: 'F. Diallo', date: '15/06 · 11:29', ip: IP['F. Diallo'] },
  { id: 'a25', category: 'Compte', action: 'Profil administrateur modifié', target: 'S. Ouattara', detail: 'Numéro de téléphone mis à jour', author: 'S. Ouattara', date: '12/06 · 09:15', ip: IP['S. Ouattara'] },
  { id: 'a26', category: 'Paiements', action: 'Remboursement effectué', target: 'TX-9812 — TechnoServ SA', detail: '2 500 000 FCFA', author: 'S. Ouattara', date: '10/06 · 14:36', ip: IP['S. Ouattara'] },
  { id: 'a27', category: 'Profils', action: 'Compte réactivé', target: 'R. Coulibaly', detail: 'Administrateur technique', author: 'D. Yao', date: '05/06 · 16:50', ip: IP['D. Yao'] },
  { id: 'a28', category: 'Validation', action: 'Soumission approuvée', target: 'TechnoServ SA', detail: 'NCC CI-2020-A-2290', author: 'K. Traoré', date: '28/05 · 10:30', ip: IP['K. Traoré'] },
]

export const CATEGORY_ICON = {
  Validation: 'Tray',
  Rapports: 'MapTrifold',
  Paiements: 'Money',
  Profils: 'ShieldCheck',
  Tarification: 'CreditCard',
  Compte: 'GearSix',
  Système: 'CircleNotch',
}

// ---------- Gestion des profils ----------

export const profils = [
  { name: 'K. Traoré', role: 'Agent terrain', mail: 'k.traore@bstp.ci', mfa: true, active: true },
  { name: 'M. Koné', role: 'Agent terrain', mail: 'm.kone@bstp.ci', mfa: true, active: true },
  { name: 'S. Ouattara', role: 'Administrateur fonctionnel', mail: 's.ouattara@bstp.ci', mfa: true, active: true },
  { name: 'D. Yao', role: 'Direction Générale', mail: 'd.yao@bstp.ci', mfa: true, active: true },
  { name: 'R. Coulibaly', role: 'Administrateur technique', mail: 'r.coulibaly@bstp.ci', mfa: true, active: false },
]
