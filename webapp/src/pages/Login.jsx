import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/ui/Icon.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'

const LOGIN_STATS = [
  { value: '2 847', label: 'entreprises référencées' },
  { value: '38 400', label: 'emplois recensés' },
  { value: '5', label: 'régions couvertes' },
]

export default function Login({ onLogin }) {
  const [space, setSpace] = useState('entreprise')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    onLogin()
    navigate(space === 'entreprise' ? '/entreprise/dashboard' : '/admin/dashboard')
  }

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Brand panel */}
      <motion.div
        className="login-hero w-[46%] min-w-[420px] text-white flex flex-col justify-between p-13"
        style={{ background: 'linear-gradient(150deg,#1f2a6b,#10173f)' }}
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative z-10 flex items-center gap-3">
          <img src="/bstp-logo.png" alt="BSTP-CI" className="h-[74px] w-auto block bg-white rounded-[11px] p-2.5" />
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-[21px] tracking-tight">DATA HUB</span>
            <span className="text-[11.5px] text-[#c3c8e6] font-semibold tracking-wide uppercase">Observatoire BSTP-CI</span>
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="font-heading text-[32px] font-extrabold tracking-tight leading-[1.25] mb-3.5">
            La base nationale de données sur les entreprises ivoiriennes
          </h1>
          <p className="text-[14.5px] text-[#c3c8e6] leading-relaxed max-w-[420px] mb-7">
            Recensement, validation terrain et pilotage de la sous-traitance — un espace sécurisé pour les
            entreprises et les équipes BSTP-CI.
          </p>
          <Stagger className="flex gap-3.5">
            {LOGIN_STATS.map((s) => (
              <StaggerItem key={s.label} className="bg-white/8 border border-white/16 rounded-xl px-4 py-3.5 flex-1">
                <div className="font-heading text-xl font-extrabold tabular-nums">{s.value}</div>
                <div className="text-[11px] text-[#c3c8e6] mt-1">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-[11.5px] text-[#a9b0d4]">
          <Icon name="ShieldCheck" size={15} />
          <span>Connexion sécurisée · MFA via Keycloak · Hébergement Côte d'Ivoire</span>
        </div>
      </motion.div>

      {/* Form panel */}
      <motion.div
        className="flex-1 flex flex-col bg-white overflow-y-auto"
        initial={{ opacity: 0, x: 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.08 }}
      >
        <div className="flex-1 flex items-center justify-center p-12">
          <form onSubmit={submit} className="w-full max-w-[380px]">
            <div className="inline-flex bg-panel border border-border rounded-[10px] p-[3px] mb-7">
              <button
                type="button"
                onClick={() => setSpace('entreprise')}
                className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer ${space === 'entreprise' ? 'bg-navy text-white' : 'text-muted'}`}
              >
                Espace Entreprise
              </button>
              <button
                type="button"
                onClick={() => setSpace('admin')}
                className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer ${space === 'admin' ? 'bg-navy text-white' : 'text-muted'}`}
              >
                Administration BSTP
              </button>
            </div>

            <h2 className="font-heading text-2xl font-extrabold tracking-tight mb-1.5">
              {space === 'entreprise' ? 'Bon retour' : 'Connexion administration'}
            </h2>
            <p className="text-[13.5px] text-muted mb-7">
              {space === 'entreprise'
                ? 'Connectez-vous avec votre NCC pour accéder à votre espace.'
                : 'Réservé aux agents et administrateurs BSTP-CI.'}
            </p>

            {space === 'entreprise' ? (
              <label className="flex flex-col gap-1.5 mb-4">
                <span className="text-[13px] font-semibold">Numéro NCC</span>
                <input placeholder="CI-2019-A-1847" className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] font-mono text-sm" />
              </label>
            ) : (
              <label className="flex flex-col gap-1.5 mb-4">
                <span className="text-[13px] font-semibold">Identifiant / e-mail</span>
                <input placeholder="k.traore@bstp.ci" className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm" />
              </label>
            )}

            <label className="flex flex-col gap-1.5 mb-3">
              <span className="text-[13px] font-semibold">Mot de passe</span>
              <input type="password" placeholder="••••••••••" className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] text-sm" />
            </label>

            <div className="flex items-center justify-between mb-5.5">
              <label className="flex items-center gap-2 text-[12.5px] text-[#4a5266]">
                <input type="checkbox" className="w-3.5 h-3.5" /> Se souvenir de moi
              </label>
              <a href="#" className="text-[12.5px] font-semibold">Mot de passe oublié ?</a>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-[10px] bg-navy text-white font-bold text-sm cursor-pointer hover:bg-navy-dark shadow-[0_4px_14px_-4px_rgba(31,42,107,.45)]"
            >
              Se connecter
            </button>

            {space === 'entreprise' && (
              <>
                <div className="flex items-center gap-3 my-5.5">
                  <div className="flex-1 h-px bg-[#f0f1f5]" />
                  <span className="text-[11.5px] text-faint">NOUVELLE ENTREPRISE</span>
                  <div className="flex-1 h-px bg-[#f0f1f5]" />
                </div>
                <button
                  type="button"
                  onClick={() => { onLogin(); navigate('/entreprise/inscription') }}
                  className="w-full py-3 rounded-[10px] border border-[#d6dae6] bg-white text-navy font-bold text-[13px] cursor-pointer hover:border-navy"
                >
                  Créer mon compte entreprise
                </button>
              </>
            )}

            <div className="mt-6.5 flex items-center gap-2 px-3.5 py-3 bg-navy-light rounded-[10px] text-xs text-navy">
              <Icon name="LockSimple" size={15} />
              <span>Vos identifiants sont protégés — authentification renforcée pour les comptes d'administration.</span>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  )
}
