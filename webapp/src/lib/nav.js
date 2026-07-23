export const entNav = [
  { to: '/entreprise/dashboard', label: 'Tableau de bord', icon: 'SquaresFour' },
  { to: '/entreprise/pieces', label: 'Pièces justificatives', icon: 'UploadSimple' },
  { to: '/entreprise/fiche', label: 'Ma fiche & rapports', icon: 'Buildings' },
  { to: '/entreprise/correction', label: 'Demandes de correction', icon: 'FileText' },
  { to: '/entreprise/kpi', label: 'KPI sectoriels', icon: 'ChartLineUp' },
  { to: '/entreprise/abonnement', label: 'Abonnement & paiement', icon: 'CreditCard' },
  { to: '/entreprise/alertes', label: 'Alertes', icon: 'Bell', badge: 3 },
]

export const admNav = [
  { to: '/admin/dashboard', label: 'Tableau de bord', icon: 'SquaresFour' },
  { to: '/admin/validation', label: 'File de validation', icon: 'Tray', badge: 12 },
  { to: '/admin/rapports', label: 'Rapports de visite', icon: 'MapTrifold' },
  { to: '/admin/agents', label: 'Suivi des agents', icon: 'UsersThree' },
  { to: '/admin/paiements', label: 'Back-office paiements', icon: 'Money' },
  { to: '/admin/profils', label: 'Gestion des profils', icon: 'ShieldCheck' },
  { to: '/admin/abonnement', label: 'Gestion abonnement', icon: 'CreditCard' },
  { to: '/admin/audit', label: "Journal d'audit", icon: 'ClockCounterClockwise' },
  { to: '/admin/parametres', label: 'Paramètres', icon: 'GearSix' },
]

// RBAC : un compte "Agent terrain" n'a accès qu'à son tableau de bord personnel,
// à la consultation de la file de validation et à ses rapports de visite —
// pas à la gestion des autres agents, aux paiements, aux profils ni aux tarifs.
export const admNavAgent = [
  { to: '/admin/dashboard', label: 'Tableau de bord', icon: 'SquaresFour' },
  { to: '/admin/validation', label: 'File de validation', icon: 'Tray', badge: 12 },
  { to: '/admin/rapports', label: 'Rapports de visite', icon: 'MapTrifold' },
  { to: '/admin/parametres', label: 'Paramètres', icon: 'GearSix' },
]
