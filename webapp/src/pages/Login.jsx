import { useNavigate } from 'react-router-dom'
import LoginHero from '../components/layout/LoginHero.jsx'
import LoginFormPanel from '../components/layout/LoginFormPanel.jsx'

export default function Login({ onLogin }) {
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    onLogin()
    navigate('/entreprise/dashboard')
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <LoginHero />
      <LoginFormPanel
        eyebrow="Espace Entreprise"
        eyebrowColor="text-orange"
        title="Bon retour"
        subtitle="Connectez-vous avec votre NCC pour accéder à votre espace."
        onSubmit={submit}
        identifierField={
          <label className="flex flex-col gap-1.5 mb-4">
            <span className="text-[13px] font-semibold">Numéro NCC</span>
            <input placeholder="CI-2019-A-1847" className="px-3.5 py-3 border border-[#d6dae6] rounded-[10px] font-mono text-sm" />
          </label>
        }
      >
        <div className="flex items-center gap-3 my-5.5">
          <div className="flex-1 h-px bg-[#f0f1f5]" />
          <span className="text-[11.5px] text-faint">NOUVELLE ENTREPRISE</span>
          <div className="flex-1 h-px bg-[#f0f1f5]" />
        </div>
        <button
          type="button"
          onClick={() => navigate('/entreprise/inscription')}
          className="w-full py-3 rounded-[10px] border border-[#d6dae6] bg-white text-navy font-bold text-[13px] cursor-pointer hover:border-navy"
        >
          Enregistrer mon entreprise
        </button>
      </LoginFormPanel>
    </div>
  )
}
