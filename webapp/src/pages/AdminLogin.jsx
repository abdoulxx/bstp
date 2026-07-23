import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../components/ui/Icon.jsx'

function CropMark({ corner }) {
  const pos = {
    'top-left': 'top-5 left-5 border-t border-l',
    'top-right': 'top-5 right-5 border-t border-r',
    'bottom-left': 'bottom-5 left-5 border-b border-l',
    'bottom-right': 'bottom-5 right-5 border-b border-r',
  }[corner]
  return <div className={`absolute w-6 h-6 border-[#3a4470] ${pos}`} />
}

export default function AdminLogin({ onLogin }) {
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    onLogin()
    navigate('/admin/dashboard')
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{
        backgroundColor: '#10173f',
        backgroundImage:
          'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    >
      <CropMark corner="top-left" />
      <CropMark corner="top-right" />
      <CropMark corner="bottom-left" />
      <CropMark corner="bottom-right" />

      <div className="absolute top-8 left-10 text-[10.5px] font-mono text-[#8891c2] tracking-wide hidden md:block">
        DATA HUB — BSTP-CI
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white relative"
        style={{ width: 420, maxWidth: '92vw', border: '1px solid #d6dae6' }}
      >
        <div className="flex items-center gap-3 px-7 py-4 bg-navy">
          <img src="/bstp-logo.png" alt="BSTP-CI" className="h-8 w-auto block" />
          <div className="flex-1 flex flex-col leading-tight">
            <span className="font-heading font-extrabold text-[13px] text-white tracking-tight">DATA HUB</span>
            <span className="text-[9.5px] text-[#a9b0d4] uppercase tracking-wide font-semibold">Administration</span>
          </div>
        </div>
        <div className="h-1 bg-orange" />

        <div className="p-8">
          <h2 className="font-heading text-xl font-extrabold tracking-tight mb-1.5">Connexion administration</h2>
          <p className="text-[13px] text-muted mb-6">Réservé aux agents et administrateurs BSTP-CI.</p>

          <form onSubmit={submit}>
            <label className="flex flex-col gap-1.5 mb-4">
              <span className="text-[11px] font-bold font-mono uppercase tracking-wide text-muted">Identifiant / e-mail</span>
              <input placeholder="k.traore@bstp.ci" className="px-3.5 py-3 border border-[#d6dae6] text-sm" />
            </label>

            <label className="flex flex-col gap-1.5 mb-3">
              <span className="text-[11px] font-bold font-mono uppercase tracking-wide text-muted">Mot de passe</span>
              <input type="password" placeholder="••••••••••" className="px-3.5 py-3 border border-[#d6dae6] text-sm" />
            </label>

            <div className="flex items-center justify-between mb-5.5">
              <label className="flex items-center gap-2 text-[12.5px] text-[#4a5266]">
                <input type="checkbox" className="w-3.5 h-3.5" /> Se souvenir de moi
              </label>
              <a href="#" className="text-[12.5px] font-semibold">Mot de passe oublié ?</a>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-navy text-white font-bold text-sm cursor-pointer hover:bg-navy-dark flex items-center justify-center gap-2"
            >
              Se connecter <Icon name="CaretRight" size={15} />
            </button>
          </form>

          <div className="mt-5 flex items-center gap-2 px-3.5 py-3 bg-navy-light text-xs text-navy">
            <Icon name="LockSimple" size={15} />
            <span>Authentification renforcée (MFA) obligatoire pour les comptes d'administration.</span>
          </div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 right-10 text-[10.5px] font-mono text-[#8891c2] tracking-wide hidden md:block">
        BSTP-CI © 2026
      </div>
    </div>
  )
}
