import Card from '../../components/ui/Card.jsx'
import Badge from '../../components/ui/Badge.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { profils } from '../../data/admin.js'

export default function Profils() {
  return (
    <div>
      <div className="mb-5.5 flex items-start justify-between">
        <div>
          <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Gestion des profils</h1>
          <p className="mt-1.5 text-muted text-sm">Comptes internes, rôles (RBAC) et authentification renforcée (Keycloak).</p>
        </div>
        <button className="px-4 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer shadow-[0_4px_14px_-4px_rgba(31,42,107,.45)]">
          + Nouveau profil
        </button>
      </div>
      <Card className="overflow-hidden">
        <div className="grid gap-3 px-5 py-3.5 bg-panel border-b border-border text-[11px] font-bold text-faint uppercase tracking-wide"
          style={{ gridTemplateColumns: '1.8fr 1.6fr 1.8fr 1fr 1fr' }}>
          <span>Utilisateur</span><span>Rôle</span><span>E-mail</span><span>Sécurité</span><span>Statut</span>
        </div>
        <Stagger>
          {profils.map((p) => (
            <StaggerItem key={p.name} className="grid gap-3 px-5 py-3.5 border-b border-[#f0f1f5] items-center"
              style={{ gridTemplateColumns: '1.8fr 1.6fr 1.8fr 1fr 1fr' }}>
              <div className="flex items-center gap-3">
                <div className="w-9.5 h-9.5 rounded-[10px] text-white flex items-center justify-center font-bold text-[13px]" style={{ background: p.color }}>
                  {p.init}
                </div>
                <span className="text-[13.5px] font-bold">{p.name}</span>
              </div>
              <span className="text-[13px] text-[#4a5266]">{p.role}</span>
              <span className="text-[12.5px] text-muted font-mono">{p.mail}</span>
              <span>
                <Badge color={p.mfa ? '#2e7031' : '#9aa1b4'} bg={p.mfa ? '#eaf4ea' : '#f4f5f8'}>
                  {p.mfa ? 'MFA activé' : 'MFA inactif'}
                </Badge>
              </span>
              <span>
                <Badge color={p.active ? '#1f2a6b' : '#9aa1b4'} bg={p.active ? '#eef1fb' : '#f4f5f8'}>
                  {p.active ? 'Actif' : 'Suspendu'}
                </Badge>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </Card>
    </div>
  )
}
