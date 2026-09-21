export default function Maintenance() {
  return (
    <div className="h-screen w-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-[480px] text-center">
        <img src="/bstp-logo.png" alt="BSTP-CI" className="h-16 w-auto mx-auto mb-6" />
        <div className="text-xs font-bold text-orange tracking-widest uppercase mb-3">BSTP-CI DATA HUB</div>
        <h1 className="font-heading text-2xl font-extrabold text-navy mb-3">Site en cours de construction</h1>
        <p className="text-[14px] text-muted leading-relaxed">
          Cette plateforme est actuellement en cours de développement. Merci de votre patience, elle sera bientôt disponible.
        </p>
      </div>
    </div>
  )
}
