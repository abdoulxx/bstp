import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './lib/chartSetup.js'
import AppShell from './components/layout/AppShell.jsx'
import Maintenance from './pages/Maintenance.jsx'
import Login from './pages/Login.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import { AdminDataProvider, useAdminData } from './context/AdminDataContext.jsx'
import { PricingProvider } from './context/PricingContext.jsx'

import EDashboard from './pages/entreprise/Dashboard.jsx'
import EInscription from './pages/entreprise/Inscription.jsx'
import EPieces from './pages/entreprise/Pieces.jsx'
import EFiche from './pages/entreprise/Fiche.jsx'
import ECorrection from './pages/entreprise/Correction.jsx'
import EKpi from './pages/entreprise/Kpi.jsx'
import EAbonnement from './pages/entreprise/Abonnement.jsx'
import EAlertes from './pages/entreprise/Alertes.jsx'

import ADashboard from './pages/admin/Dashboard.jsx'
import AValidation from './pages/admin/Validation.jsx'
import ARapports from './pages/admin/Rapports.jsx'
import AAgents from './pages/admin/Agents.jsx'
import APaiements from './pages/admin/Paiements.jsx'
import AProfils from './pages/admin/Profils.jsx'
import AGestionAbonnement from './pages/admin/GestionAbonnement.jsx'
import AAuditLog from './pages/admin/AuditLog.jsx'
import AParametres from './pages/admin/Parametres.jsx'

function Protected({ isLoggedIn, space, onLogout, userName, userRole }) {
  if (!isLoggedIn) return <Navigate to={space === 'admin' ? '/admin/login' : '/login'} replace />
  return (
    <AppShell
      space={space}
      userName={userName ?? (space === 'entreprise' ? 'IvoireConstruct SARL' : 'K. Traoré')}
      userRole={userRole ?? (space === 'entreprise' ? 'Compte entreprise · Premium' : 'Agent terrain')}
      onLogout={onLogout}
    />
  )
}

function AdminShell({ isLoggedIn, onLogout }) {
  const { adminProfile } = useAdminData()
  return <Protected isLoggedIn={isLoggedIn} space="admin" onLogout={onLogout} userName={adminProfile.name} userRole={adminProfile.role} />
}

const SESSION_KEY = 'bstp_logged_in'

// Coupe-circuit démo/client : désactive la mise en ligne du site tant que le
// développement n'est pas prêt à être montré. Mettre VITE_MAINTENANCE_MODE=false
// dans un .env.local pour continuer à développer normalement en local ; le
// déploiement client (Vercel) reste en construction tant que la variable
// n'y est pas explicitement mise à "false".
const MAINTENANCE_MODE = import.meta.env.VITE_MAINTENANCE_MODE !== 'false'

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem(SESSION_KEY) === 'true')

  if (MAINTENANCE_MODE) return <Maintenance />

  const login = () => {
    localStorage.setItem(SESSION_KEY, 'true')
    setIsLoggedIn(true)
  }
  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    setIsLoggedIn(false)
  }

  return (
    <PricingProvider>
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/admin/login" element={<AdminLogin onLogin={login} />} />

        {/* Auto-enregistrement : formulaire public, une entreprise pas encore inscrite n'a pas de session
            ni de coquille applicative (pas de sidebar/topbar) — elle n'existe pas encore dans le système. */}
        <Route path="/entreprise/inscription" element={<EInscription onSubmitted={login} />} />

        <Route path="/entreprise" element={<Protected isLoggedIn={isLoggedIn} space="entreprise" onLogout={logout} />}>
          <Route path="dashboard" element={<EDashboard />} />
          <Route path="pieces" element={<EPieces />} />
          <Route path="fiche" element={<EFiche />} />
          <Route path="correction" element={<ECorrection />} />
          <Route path="kpi" element={<EKpi />} />
          <Route path="abonnement" element={<EAbonnement />} />
          <Route path="alertes" element={<EAlertes />} />
        </Route>

        <Route
          path="/admin"
          element={
            <AdminDataProvider>
              <AdminShell isLoggedIn={isLoggedIn} onLogout={logout} />
            </AdminDataProvider>
          }
        >
          <Route path="dashboard" element={<ADashboard />} />
          <Route path="validation" element={<AValidation />} />
          <Route path="rapports" element={<ARapports />} />
          <Route path="agents" element={<AAgents />} />
          <Route path="paiements" element={<APaiements />} />
          <Route path="profils" element={<AProfils />} />
          <Route path="abonnement" element={<AGestionAbonnement />} />
          <Route path="audit" element={<AAuditLog />} />
          <Route path="parametres" element={<AParametres />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </PricingProvider>
  )
}
