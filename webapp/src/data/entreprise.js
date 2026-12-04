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

// Données de la fiche de recensement (formulaire N° D 03) telle que soumise à
// l'inscription — sections numérotées comme dans l'écran Auto-enregistrement.
export const ficheRecensement = {
  secteur: {
    principales: 'Travaux de gros œuvre, construction de bâtiments résidentiels et tertiaires (R+4 à R+12).',
    secondaires: 'Travaux de VRD (voirie et réseaux divers) et terrassement pour le compte de tiers.',
    autres: "Location de matériel de chantier (bétonnières, étais) à d'autres entreprises du secteur.",
  },
  identification: {
    denomination: 'IvoireConstruct',
    capitalSocial: '25 000 000 FCFA',
    langue: 'Français',
    type: 'Nationale',
    dateCreation: '14/03/2019',
    adressePostale: '01 BP 4521 Abidjan 01',
    localisation: 'Marcory Zone 4, Rue du Chantier, Abidjan',
    tel: '+225 27 21 35 40 12',
    fax: '—',
    email: 'contact@ivoireconstruct.ci',
    siteWeb: 'www.ivoireconstruct.ci',
    ca2023: '890 000 000 FCFA',
    ca2024: '1 150 000 000 FCFA',
    ca2025: '1 340 000 000 FCFA',
    capitalInvesti: '180 000 000 FCFA (2025)',
    dirigeant: { nom: 'Konan Yao Bertin', fonction: 'Directeur général', cell: '+225 07 08 12 34 56', email: 'dg@ivoireconstruct.ci' },
    interlocuteur: { nom: 'Aya Fatou Diomandé', fonction: 'Responsable administrative', cell: '+225 07 09 45 67 89', email: 'a.diomande@ivoireconstruct.ci' },
  },
  usines: [
    { nom: 'Base-vie & dépôt Marcory', tel: '+225 27 21 35 40 13', surfaceTotale: '3 200 m²', surfaceUtilisee: '2 400 m²', puissance: '63 kVA', situation: 'Marcory Zone 4, Abidjan' },
  ],
  travauxSpecialises: 'Fondations spéciales (pieux forés), structures en béton armé de grande hauteur, étanchéité toiture-terrasse.',
  travauxSousTraitance: 'Électricité courants forts/faibles et plomberie confiées à des sous-traitants agréés locaux ; charpente métallique confiée à un partenaire spécialisé.',
  matieresPremieres: 'Ciment CPJ 45, granulats, aciers HA, adjuvants — approvisionnement local (LafargeHolcim CI, SOTRA-MI).',
  produits: {
    items: [
      { nom: 'Immeubles R+4 à R+12 clé en main', qte: '6 programmes livrés', capacite: '~3 500 m² bâtis/an', export: '0%' },
    ],
    certificat: 'ISO 9001:2015',
    certificatDelivrePar: 'Bureau Veritas Certification',
    certificatApplique: 'Procédés — gestion de la qualité sur chantier',
    certificatDebut: '01/06/2023',
    certificatEcheance: '01/06/2026',
    brevets: '—',
    labelQualite: 'Label BTP Excellence CI (2024)',
  },
  references: [
    { donneur: "SODECI, Côte d'Ivoire, Abidjan", nature: 'Génie civil — station de pompage', montant: '210 000 000 FCFA', annee: '2023' },
    { donneur: "Groupe scolaire Les Palmiers, Côte d'Ivoire, Bingerville", nature: 'Construction bâtiment R+2', montant: '340 000 000 FCFA', annee: '2024' },
    { donneur: "Golden Bay Promotion, Côte d'Ivoire, Abidjan", nature: 'Immeuble résidentiel R+8', montant: '520 000 000 FCFA', annee: '2025' },
  ],
  personnel: {
    years: ['2024', '2025', '2026'],
    rows: [
      { label: 'Cadres', values: { 2024: 5, 2025: 6, 2026: 7 } },
      { label: 'Agents de maîtrise', values: { 2024: 9, 2025: 10, 2026: 11 } },
      { label: 'Ouvriers spécialisés', values: { 2024: 24, 2025: 27, 2026: 28 } },
      { label: 'Autres', values: { 2024: 2, 2025: 2, 2026: 2 } },
    ],
  },
  materiels: [
    { type: 'Grue à tour Potain MDT 178', caracteristiques: 'Portée 50 m, charge 8t', origine: 'France', annee: '2021', nombre: 1, etat: 'Bon' },
    { type: 'Bétonnière portée 350 L', caracteristiques: '—', origine: 'Chine', annee: '2022', nombre: 4, etat: 'Bon' },
    { type: 'Camion-benne 10 m³', caracteristiques: 'Diesel', origine: 'Japon', annee: '2020', nombre: 2, etat: 'Moyen' },
  ],
}

export const ficheReports = [
  { title: 'Rapport de visite terrain', date: '02/07/2026', agent: 'K. Traoré', size: '2,4 Mo', tag: 'Nouveau', tagColor: '#ef7d18' },
  { title: 'Diagnostic technique', date: '02/07/2026', agent: 'BSTP-CI', size: '1,9 Mo', tag: 'Validé', tagColor: '#3f9540' },
  { title: 'Attestation de labellisation', date: '15/05/2026', agent: 'BSTP-CI', size: '0,3 Mo', tag: 'Validé', tagColor: '#3f9540' },
]

export const corrections = [
  { field: 'Effectif salarié', from: '42', to: '48', status: 'En attente', color: '#ef7d18', bg: '#fdf1e5', date: '28/06/2026' },
  { field: 'Adresse du siège', from: 'Cocody', to: 'Marcory Zone 4', status: 'Validée', color: '#3f9540', bg: '#eaf4ea', date: '10/06/2026' },
  { field: 'Secteur secondaire', from: 'Second œuvre', to: 'Génie civil', status: 'Rejetée — pièce manquante', color: '#c0392b', bg: '#fbecea', date: '02/06/2026' },
]

export const kpiCards = [
  { label: 'Entreprises du secteur BTP', value: 2847, sub: 'Abidjan : 1 612', locked: false, icon: 'Buildings', iconBg: '#eef1fb', iconColor: '#1f2a6b', trend: [2690, 2715, 2748, 2762, 2790, 2812, 2830, 2847] },
  { label: 'Emplois recensés (secteur)', value: 38400, sub: '+6,2% sur 12 mois', locked: false, icon: 'UsersThree', iconBg: '#eaf4ea', iconColor: '#3f9540', trend: [36700, 37100, 37500, 37900, 38150, 38260, 38320, 38400] },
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
  { id: 'adherente', name: 'Adhérente', price: '1 200 000', period: 'FCFA / an', feats: ['Tout Enregistrée', 'KPI sectoriels de base', 'Alertes personnalisées', 'Contribution au fonds de garantie', "Donne droit à l'adhésion"], current: false, accent: '#3f9540' },
  { id: 'premium', name: 'Premium', price: '2 500 000', period: 'FCFA / an', feats: ['Tout Adhérente', 'Tous les KPI sectoriels', 'Visibilité renforcée', 'Rapports de diagnostic', 'Visite terrain pour diagnostic stratégique', 'Accès à la base de données des entreprises labellisées', 'Bénéficier de marchés'], current: true, accent: '#1f2a6b' },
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
  { icon: 'ClockCounterClockwise', color: '#ef7d18', bg: '#fdf1e5', title: 'Mise à jour annuelle des données requise', body: "Merci de mettre à jour votre fiche d'entreprise avant le 30/09/2026 (renouvellement annuel obligatoire).", time: 'Il y a 1 j', unread: true },
  { icon: 'CheckCircle', color: '#3f9540', bg: '#eaf4ea', title: 'Votre fiche a été validée', body: 'La BSTP-CI a validé votre fiche après la visite terrain du 02/07.', time: 'Il y a 2 h', unread: true },
  { icon: 'FileText', color: '#1f2a6b', bg: '#eef1fb', title: 'Nouveau rapport disponible', body: 'Le rapport de diagnostic technique est consultable dans « Ma fiche ».', time: 'Il y a 5 h', unread: true },
  { icon: 'Warning', color: '#ef7d18', bg: '#fdf1e5', title: 'Abonnement — échéance dans 30 jours', body: 'Renouvelez votre offre Premium avant le 12/03/2027.', time: 'Hier', unread: true },
  { icon: 'CreditCard', color: '#6a7288', bg: '#f4f5f8', title: 'Paiement confirmé', body: 'Reçu #TX-9841 — Orange Money — 2 500 000 FCFA.', time: '12 juin', unread: false },
]
