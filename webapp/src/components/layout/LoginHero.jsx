import { motion } from 'framer-motion'
import Icon from '../ui/Icon.jsx'
import { Stagger, StaggerItem } from '../ui/Stagger.jsx'

const LOGIN_STATS = [
  { value: '2 847', label: 'entreprises référencées' },
  { value: '38 400', label: 'emplois recensés' },
  { value: '5', label: 'régions couvertes' },
]

export default function LoginHero() {
  return (
    <motion.div
      className="login-hero relative w-[46%] min-w-[420px] text-white flex flex-col justify-between p-13 overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(150deg,rgba(31,42,107,.72),rgba(16,23,63,.78)), url('/hand-handshake.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="relative z-10 flex items-center gap-3">
        <img src="/bstp-logo.png" alt="BSTP-CI" className="h-12 w-auto block" />
        <div className="flex flex-col leading-tight">
          <span className="font-extrabold text-[21px] tracking-tight">DATA HUB</span>
          <span className="text-[11.5px] text-[#c3c8e6] font-semibold tracking-wide uppercase">Observatoire BSTP-CI</span>
        </div>
      </div>

      <div className="relative z-10">
        <h1 className="font-heading text-[32px] font-extrabold tracking-tight leading-[1.25] mb-3.5">
          Le guichet unique de la sous-traitance en Côte d'Ivoire
        </h1>
        <p className="text-[14.5px] text-[#c3c8e6] leading-relaxed max-w-[420px] mb-7">
          Pour un répertoire d'entreprises labellisées, fiable et à jour : recensement, validation terrain,
          perfectionnement et pilotage de la sous-traitance pour tous les secteurs économiques en Côte d'Ivoire.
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
  )
}
