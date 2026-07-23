import { motion } from 'framer-motion'

export default function LoginFormPanel({ eyebrow, eyebrowColor, title, subtitle, onSubmit, identifierField, children, footer }) {
  return (
    <motion.div
      className="flex-1 flex flex-col bg-white overflow-y-auto"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.08 }}
    >
      <div className="flex-1 flex items-center justify-center p-12">
        <form onSubmit={onSubmit} className="w-full max-w-[380px]">
          <div className={`text-xs font-bold ${eyebrowColor} tracking-wide uppercase mb-1.5`}>{eyebrow}</div>
          <h2 className="font-heading text-2xl font-extrabold tracking-tight mb-1.5">{title}</h2>
          <p className="text-[13.5px] text-muted mb-7">{subtitle}</p>

          {identifierField}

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

          {children}
          {footer}
        </form>
      </div>
    </motion.div>
  )
}
