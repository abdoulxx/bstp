import { useNavigate } from 'react-router-dom'

export default function TopBar({ space }) {
  const navigate = useNavigate()
  return (
    <header className="h-16 shrink-0 bg-white border-b border-border shadow-[0_1px_3px_rgba(16,24,64,.05)] flex items-center gap-5 px-6 z-20">
      <div className="flex items-center gap-3 min-w-65">
        <img src="/bstp-logo.png" alt="BSTP-CI" className="h-10 w-auto block" />
        <div className="flex flex-col leading-tight">
          <span className="font-extrabold text-[15px] text-navy tracking-tight">DATA HUB</span>
          <span className="text-[10px] text-muted font-semibold tracking-wide uppercase">Observatoire BSTP-CI</span>
        </div>
      </div>

      <div className="flex-1" />

      <div className="flex bg-panel border border-border rounded-[10px] p-[3px]">
        <button
          onClick={() => navigate('/entreprise/dashboard')}
          className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer transition-colors ${
            space === 'entreprise' ? 'bg-navy text-white' : 'text-muted'
          }`}
        >
          Espace Entreprise
        </button>
        <button
          onClick={() => navigate('/admin/dashboard')}
          className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer transition-colors ${
            space === 'admin' ? 'bg-navy text-white' : 'text-muted'
          }`}
        >
          Administration BSTP
        </button>
      </div>
    </header>
  )
}
