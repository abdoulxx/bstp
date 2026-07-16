import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import './lib/chartSetup.js'
import AppShell from './components/layout/AppShell.jsx'
import Login from './pages/Login.jsx'
import { AdminDataProvider } from './context/AdminDataContext.jsx'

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

function Protected({ isLoggedIn, space, onLogout }) {
  if (!isLoggedIn) return <Navigate to="/login" replace />
  return (
    <AppShell
      space={space}
      userName={space === 'entreprise' ? 'IvoireConstruct SARL' : 'K. Traoré'}
      userRole={space === 'entreprise' ? 'Compte entreprise · Premium' : 'Agent validation · BSTP-CI'}
      onLogout={onLogout}
    />
  )
}

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <Routes>
      <Route path="/login" element={<Login onLogin={() => setIsLoggedIn(true)} />} />

      {/* Auto-enregistrement : formulaire public, une entreprise pas encore inscrite n'a pas de session
          ni de coquille applicative (pas de sidebar/topbar) — elle n'existe pas encore dans le système. */}
      <Route path="/entreprise/inscription" element={<EInscription onSubmitted={() => setIsLoggedIn(true)} />} />

      <Route path="/entreprise" element={<Protected isLoggedIn={isLoggedIn} space="entreprise" onLogout={() => setIsLoggedIn(false)} />}>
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
            <Protected isLoggedIn={isLoggedIn} space="admin" onLogout={() => setIsLoggedIn(false)} />
          </AdminDataProvider>
        }
      >
        <Route path="dashboard" element={<ADashboard />} />
        <Route path="validation" element={<AValidation />} />
        <Route path="rapports" element={<ARapports />} />
        <Route path="agents" element={<AAgents />} />
        <Route path="paiements" element={<APaiements />} />
        <Route path="profils" element={<AProfils />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}
