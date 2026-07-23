import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Icon from '../../components/ui/Icon.jsx'
import { useAdminData } from '../../context/AdminDataContext.jsx'
import { ROLES } from '../../data/admin.js'

export default function Parametres() {
  const { adminProfile, updateAdminProfile, changePassword } = useAdminData()

  const [profileDraft, setProfileDraft] = useState({ name: adminProfile.name, email: adminProfile.email, role: adminProfile.role })
  const [profileSaved, setProfileSaved] = useState(false)

  const [pwd, setPwd] = useState({ current: '', next: '', confirm: '' })
  const [pwdMessage, setPwdMessage] = useState(null) // { ok, text }

  const saveProfile = () => {
    updateAdminProfile(profileDraft)
    setProfileSaved(true)
  }

  const submitPassword = () => {
    if (!pwd.current || !pwd.next) {
      setPwdMessage({ ok: false, text: 'Veuillez renseigner le mot de passe actuel et le nouveau.' })
      return
    }
    if (pwd.next !== pwd.confirm) {
      setPwdMessage({ ok: false, text: 'Les deux mots de passe ne correspondent pas.' })
      return
    }
    const result = changePassword(pwd.current, pwd.next)
    if (result.ok) {
      setPwdMessage({ ok: true, text: 'Mot de passe mis à jour avec succès.' })
      setPwd({ current: '', next: '', confirm: '' })
    } else {
      setPwdMessage({ ok: false, text: result.error })
    }
  }

  return (
    <div>
      <div className="mb-5.5">
        <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
        <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Paramètres</h1>
        <p className="mt-1.5 text-muted text-sm">Informations de votre compte.</p>
      </div>

      <Card className="p-5.5 mb-5">
        <h3 className="font-heading text-[15px] font-bold mb-4">Mon compte</h3>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">Nom complet</span>
            <input
              value={profileDraft.name}
              onChange={(e) => { setProfileDraft((d) => ({ ...d, name: e.target.value })); setProfileSaved(false) }}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">E-mail</span>
            <input
              type="email"
              value={profileDraft.email}
              onChange={(e) => { setProfileDraft((d) => ({ ...d, email: e.target.value })); setProfileSaved(false) }}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm font-mono"
            />
          </label>
          <label className="flex flex-col gap-1.5 col-span-2">
            <span className="text-[13px] font-semibold">Rôle</span>
            <select
              value={profileDraft.role}
              onChange={(e) => { setProfileDraft((d) => ({ ...d, role: e.target.value })); setProfileSaved(false) }}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm bg-white"
            >
              {ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
            <span className="text-[11.5px] text-muted">Détermine le tableau de bord et le menu affichés (RBAC).</span>
          </label>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={saveProfile}
            className="px-4 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
          >
            Enregistrer
          </button>
          {profileSaved && (
            <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-green">
              <Icon name="CheckCircle" size={15} /> Profil mis à jour
            </span>
          )}
        </div>
      </Card>

      <Card className="p-5.5">
        <h3 className="font-heading text-[15px] font-bold mb-1">Changer le mot de passe</h3>
        <p className="mb-4 text-[12.5px] text-muted">Authentification renforcée recommandée pour les comptes d'administration (MFA via Keycloak).</p>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">Mot de passe actuel</span>
            <input
              type="password"
              value={pwd.current}
              onChange={(e) => setPwd((d) => ({ ...d, current: e.target.value }))}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">Nouveau mot de passe</span>
            <input
              type="password"
              value={pwd.next}
              onChange={(e) => setPwd((d) => ({ ...d, next: e.target.value }))}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold">Confirmer le nouveau mot de passe</span>
            <input
              type="password"
              value={pwd.confirm}
              onChange={(e) => setPwd((d) => ({ ...d, confirm: e.target.value }))}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm"
            />
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={submitPassword}
            className="px-4 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
          >
            Mettre à jour le mot de passe
          </button>
          {pwdMessage && (
            <span className={`inline-flex items-center gap-1.5 text-[12.5px] font-semibold ${pwdMessage.ok ? 'text-green' : 'text-red'}`}>
              <Icon name={pwdMessage.ok ? 'CheckCircle' : 'Warning'} size={15} /> {pwdMessage.text}
            </span>
          )}
        </div>
      </Card>
    </div>
  )
}
