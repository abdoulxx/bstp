// Données fictives pour l'Espace Entreprise (IvoireConstruct SARL).

export const company = {
  name: 'IvoireConstruct',
  fullName: 'IvoireConstruct SARL',
  ncc: 'CI-2019-A-1847',
  forme: 'SARL',
  secteur: 'BTP — Gros œuvre',
  effectif: '48 salariés',
  region: 'Abidjan — Marcory Zone 4',
  niveau: 'Premium',
  derniereVisite: '02/07/2026',
}

export const dashStats = [
  { key: 'vues', label: 'Vues de ma fiche (30 j)', value: 1284, delta: '▲ 18% vs mois préc.', deltaColor: 'text-green', trend: [38, 52, 48, 63, 58, 74, 86] },
  { key: 'recherche', label: 'Apparitions recherche', value: 642, delta: '▲ 9%', deltaColor: 'text-green', trend: [50, 46, 58, 54, 62, 66, 72] },
  { key: 'rapports', label: 'Rapports disponibles', value: 3, delta: '1 nouveau', deltaColor: 'text-orange' },
  { key: 'pieces', label: 'Pièces justificatives', value: '3/4', delta: "1 en attente d'analyse", deltaColor: 'text-orange', link: '/entreprise/pieces' },
]

export const activity = [
  { dot: '#3f9540', title: 'Fiche entreprise validée par la BSTP-CI', meta: 'Agent : K. Traoré — visite terrain du 02/07', date: '04 JUIL' },
  { dot: '#1f2a6b', title: 'Rapport de diagnostic déposé', meta: 'Diagnostic_technique_2026.pdf — 2,4 Mo', date: '02 JUIL' },
  { dot: '#ef7d18', title: 'Demande de correction en attente', meta: "Mise à jour de l'effectif salarié", date: '28 JUIN' },
  { dot: '#9aa1b4', title: 'Abonnement Premium renouvelé', meta: 'Paiement Orange Money — reçu #TX-9841', date: '12 JUIN' },
]

export const pieces = [
  { name: 'Registre de commerce (RCCM)', file: 'RCCM_2024.pdf', size: '1,2 Mo', status: 'Analysé — sain', state: 'ok' },
  { name: 'Attestation de régularité fiscale', file: 'DGI_attestation.pdf', size: '0,8 Mo', status: 'Analysé — sain', state: 'ok' },
  { name: 'Dossier technique / références', file: 'References_chantiers.pdf', size: '4,1 Mo', status: 'Analyse antivirus…', state: 'pending' },
  { name: "Fiche d'adhésion signée", file: '—', size: '—', status: 'À déposer', state: 'missing' },
]

export const ficheReports = [
  { title: 'Rapport de visite terrain', date: '02/07/2026', agent: 'K. Traoré', size: '2,4 Mo', tag: 'Nouveau', tagColor: '#ef7d18' },
  { title: 'Diagnostic technique', date: '02/07/2026', agent: 'BSTP-CI', size: '1,9 Mo', tag: 'Validé', tagColor: '#3f9540' },
  { title: 'Attestation de labellisation', date: '15/05/2026', agent: 'BSTP-CI', size: '0,3 Mo', tag: 'Validé', tagColor: '#3f9540' },
]

export const corrections = [
  { field: 'Effectif salarié', from: '42', to: '48', status: 'En attente', color: '#ef7d18', bg: '#fdf1e5', date: '28/06/2026' },
  { field: 'Adresse du siège', from: 'Cocody', to: 'Marcory Zone 4', status: 'Validée', color: '#3f9540', bg: '#eaf4ea', date: '10/06/2026' },
  { field: 'Secteur secondaire', from: '—', to: 'Génie civil', status: 'Rejetée — pièce manquante', color: '#c0392b', bg: '#fbecea', date: '02/06/2026' },
]

export const kpiCards = [
  { label: 'Entreprises du secteur BTP', value: 2847, sub: 'Abidjan : 1 612', locked: false, icon: 'Buildings', iconBg: '#eef1fb', iconColor: '#1f2a6b' },
  { label: 'Emplois recensés (secteur)', value: 38400, sub: '+6,2% sur 12 mois', locked: false, icon: 'UsersThree', iconBg: '#eaf4ea', iconColor: '#3f9540' },
  { label: 'Contrats de sous-traitance', value: 1156, sub: 'Volume estimé 42 Mds FCFA', locked: true, icon: 'Handshake', iconBg: '#fdf1e5', iconColor: '#ef7d18' },
  { label: 'Part de marché estimée', value: '••••', sub: 'Réservé niveau Platinium', locked: true, icon: 'ChartPieSlice', iconBg: '#fdf1e5', iconColor: '#ef7d18' },
]

export const sectorBars = [
  { label: 'Gros œuvre', pct: 82, mine: true },
  { label: 'Génie civil', pct: 71 },
  { label: 'Second œuvre', pct: 64 },
  { label: 'Électricité', pct: 56 },
  { label: 'VRD', pct: 48 },
  { label: 'Plomberie', pct: 39 },
]

export const employmentTrend = {
  labels: ['Aoû', 'Sep', 'Oct', 'Nov', 'Déc', 'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul'],
  data: [34200, 34650, 35100, 35400, 35900, 36300, 36700, 37100, 37500, 37900, 38150, 38400],
}

export const plans = [
  { id: 'enregistree', name: 'Enregistrée', price: 'Gratuit', period: '', feats: ['Fiche entreprise', "Visible dans l'annuaire", 'Dépôt de pièces'], current: false, accent: '#9aa1b4' },
  { id: 'adherente', name: 'Adhérente', price: '1 200 000', period: 'FCFA / an', feats: ['Tout Enregistrée', 'KPI sectoriels de base', 'Alertes personnalisées'], current: false, accent: '#3f9540' },
  { id: 'premium', name: 'Premium', price: '2 500 000', period: 'FCFA / an', feats: ['Tout Adhérente', 'Tous les KPI sectoriels', 'Visibilité renforcée', 'Rapports de diagnostic'], current: true, accent: '#1f2a6b' },
  { id: 'platinium', name: 'Platinium', price: '5 000 000', period: 'FCFA / an', feats: ['Tout Premium', 'Mise en avant recherche', 'Export de données', 'Accompagnement dédié'], current: false, accent: '#ef7d18' },
]

export const payMethods = [
  { id: 'om', label: 'Orange Money', tag: 'OM' },
  { id: 'mtn', label: 'MTN Mobile Money', tag: 'MTN' },
  { id: 'moov', label: 'Moov Money', tag: 'MOOV' },
  { id: 'wave', label: 'Wave', tag: 'WAVE' },
  { id: 'card', label: 'Carte bancaire (Visa / Mastercard)', tag: 'VISA' },
]

export const alerts = [
  { icon: 'CheckCircle', color: '#3f9540', bg: '#eaf4ea', title: 'Votre fiche a été validée', body: 'La BSTP-CI a validé votre fiche après la visite terrain du 02/07.', time: 'Il y a 2 h', unread: true },
  { icon: 'FileText', color: '#1f2a6b', bg: '#eef1fb', title: 'Nouveau rapport disponible', body: 'Le rapport de diagnostic technique est consultable dans « Ma fiche ».', time: 'Il y a 5 h', unread: true },
  { icon: 'Warning', color: '#ef7d18', bg: '#fdf1e5', title: 'Abonnement — échéance dans 30 jours', body: 'Renouvelez votre offre Premium avant le 12/03/2027.', time: 'Hier', unread: true },
  { icon: 'CreditCard', color: '#6a7288', bg: '#f4f5f8', title: 'Paiement confirmé', body: 'Reçu #TX-9841 — Orange Money — 2 500 000 FCFA.', time: '12 juin', unread: false },
]
