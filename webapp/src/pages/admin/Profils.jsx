import { useState } from 'react'
import Card from '../../components/ui/Card.jsx'
import Badge from '../../components/ui/Badge.jsx'
import Icon from '../../components/ui/Icon.jsx'
import SearchInput from '../../components/ui/SearchInput.jsx'
import FilterPills from '../../components/ui/FilterPills.jsx'
import Drawer from '../../components/ui/Drawer.jsx'
import { Stagger, StaggerItem } from '../../components/ui/Stagger.jsx'
import { profils as seedProfils } from '../../data/admin.js'

const ROLES = ['Agent terrain', 'Administrateur fonctionnel', 'Administrateur technique', 'Direction Générale']
const ROLE_PERMISSIONS = {
  'Agent terrain': "Rapports de visite (ses visites assignées), consultation des dossiers en attente",
  'Administrateur fonctionnel': 'File de validation, back-office paiements, gestion des profils',
  'Administrateur technique': 'Exploitation des conteneurs, supervision, sauvegardes et restauration',
  'Direction Générale': 'Tableau de bord consolidé et KPI — accès en lecture seule',
}
const AVATAR_COLORS = ['#1f2a6b', '#3f9540', '#ef7d18', '#8e44ad', '#16a085', '#c0392b']
const STATUS_OPTIONS = ['Tous', 'Actif', 'Suspendu']
const ROLE_OPTIONS = ['Tous', ...ROLES]

const initials = (name) => name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase()
const emptyDraft = { name: '', role: ROLES[0], mail: '', mfa: true, active: true }

export default function Profils() {
  const [profils, setProfils] = useState(
    seedProfils.map((p, i) => ({ ...p, id: `p${i}` }))
  )
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('Tous')
  const [statusFilter, setStatusFilter] = useState('Tous')
  const [selectedId, setSelectedId] = useState(null) // profile id, or 'new'
  const [draft, setDraft] = useState(emptyDraft)
  const [resetSentAt, setResetSentAt] = useState({}) // id -> timestamp
  const [confirmDelete, setConfirmDelete] = useState(false)

  const filtered = profils.filter((p) => {
    const needle = search.trim().toLowerCase()
    const matchesSearch = !needle || `${p.name} ${p.mail}`.toLowerCase().includes(needle)
    const matchesRole = roleFilter === 'Tous' || p.role === roleFilter
    const matchesStatus = statusFilter === 'Tous' || (statusFilter === 'Actif') === p.active
    return matchesSearch && matchesRole && matchesStatus
  })

  const selected = selectedId && selectedId !== 'new' ? profils.find((p) => p.id === selectedId) : null
  const isCreating = selectedId === 'new'

  const openCreate = () => { setDraft(emptyDraft); setSelectedId('new'); setConfirmDelete(false) }
  const openEdit = (p) => { setDraft({ name: p.name, role: p.role, mail: p.mail, mfa: p.mfa, active: p.active }); setSelectedId(p.id); setConfirmDelete(false) }
  const close = () => { setSelectedId(null); setConfirmDelete(false) }

  const saveDraft = () => {
    if (!draft.name.trim() || !draft.mail.trim()) return
    if (isCreating) {
      const id = `p${Date.now()}`
      const color = AVATAR_COLORS[profils.length % AVATAR_COLORS.length]
      setProfils((list) => [...list, { id, init: initials(draft.name), color, ...draft }])
    } else {
      setProfils((list) => list.map((p) => (p.id === selectedId ? { ...p, ...draft, init: initials(draft.name) } : p)))
    }
    close()
  }

  const toggleActive = (id) => setProfils((list) => list.map((p) => (p.id === id ? { ...p, active: !p.active } : p)))
  const sendReset = (id) => setResetSentAt((r) => ({ ...r, [id]: '10/07/2026 · 14:32' }))
  const deleteProfile = (id) => { setProfils((list) => list.filter((p) => p.id !== id)); close() }

  return (
    <div>
      <div className="mb-5.5 flex items-start justify-between">
        <div>
          <div className="text-xs font-bold text-green tracking-wide uppercase mb-1.5">Administration BSTP-CI</div>
          <h1 className="font-heading text-2xl font-extrabold tracking-tight m-0">Gestion des profils</h1>
          <p className="mt-1.5 text-muted text-sm">Comptes internes, rôles (RBAC) et authentification renforcée (Keycloak).</p>
        </div>
        <button
          onClick={openCreate}
          className="px-4 py-2.5 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer shadow-[0_4px_14px_-4px_rgba(31,42,107,.45)]"
        >
          + Nouveau profil
        </button>
      </div>

      <div className="flex items-center gap-3 mb-3.5 flex-wrap">
        <SearchInput value={search} onChange={setSearch} placeholder="Rechercher un utilisateur, un e-mail…" />
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="px-3.5 py-2.5 border border-border rounded-[10px] text-[13px] bg-white text-[#4a5266]">
          {ROLE_OPTIONS.map((r) => <option key={r}>{r}</option>)}
        </select>
        <FilterPills options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} />
      </div>

      <Card className="overflow-hidden mb-5">
        <div className="grid gap-3 px-5 py-3.5 bg-panel border-b border-border text-[11px] font-bold text-faint uppercase tracking-wide"
          style={{ gridTemplateColumns: '1.8fr 1.6fr 1.8fr 1fr 1fr' }}>
          <span>Utilisateur</span><span>Rôle</span><span>E-mail</span><span>Sécurité</span><span>Statut</span>
        </div>
        <Stagger>
          {filtered.map((p) => (
            <StaggerItem
              key={p.id}
              onClick={() => openEdit(p)}
              className="grid gap-3 px-5 py-3.5 border-b border-[#f0f1f5] items-center cursor-pointer hover:bg-panel"
              style={{ gridTemplateColumns: '1.8fr 1.6fr 1.8fr 1fr 1fr' }}
            >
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
        {filtered.length === 0 && (
          <div className="py-10 px-5 text-center text-faint">
            <Icon name="ShieldCheck" size={26} className="mx-auto" />
            <div className="mt-2 text-[13px] font-semibold">Aucun profil ne correspond à ces filtres.</div>
          </div>
        )}
      </Card>

      <Card className="p-5.5">
        <h3 className="font-heading text-[15px] font-bold mb-3.5">Rôles & permissions (RBAC)</h3>
        <div className="grid grid-cols-2 gap-4">
          {ROLES.map((r) => (
            <div key={r} className="flex gap-3">
              <div className="w-8 h-8 rounded-[9px] bg-navy-light text-navy flex items-center justify-center shrink-0">
                <Icon name="ShieldCheck" size={16} />
              </div>
              <div>
                <div className="text-[13px] font-bold">{r}</div>
                <div className="text-[12px] text-muted mt-0.5">{ROLE_PERMISSIONS[r]}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Drawer open={!!selectedId} onClose={close}>
        <Card className="p-6">
          <h3 className="font-heading text-[17px] font-bold mb-5">
            {isCreating ? 'Nouveau profil' : 'Modifier le profil'}
          </h3>

          <label className="flex flex-col gap-1.5 mb-3.5">
            <span className="text-[13px] font-semibold">Nom complet</span>
            <input
              value={draft.name}
              onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
              placeholder="K. Traoré"
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm"
            />
          </label>

          <label className="flex flex-col gap-1.5 mb-3.5">
            <span className="text-[13px] font-semibold">Rôle</span>
            <select
              value={draft.role}
              onChange={(e) => setDraft((d) => ({ ...d, role: e.target.value }))}
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm bg-white"
            >
              {ROLES.map((r) => <option key={r}>{r}</option>)}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 mb-4">
            <span className="text-[13px] font-semibold">E-mail</span>
            <input
              type="email"
              value={draft.mail}
              onChange={(e) => setDraft((d) => ({ ...d, mail: e.target.value }))}
              placeholder="k.traore@bstp.ci"
              className="px-3.5 py-2.5 border border-[#d6dae6] rounded-[10px] text-sm font-mono"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-3 border-t border-[#f0f1f5]">
            <div>
              <div className="text-[13px] font-semibold">Authentification renforcée (MFA)</div>
              <div className="text-[11.5px] text-muted mt-0.5">Obligatoire pour les comptes d'administration.</div>
            </div>
            <input
              type="checkbox"
              checked={draft.mfa}
              onChange={(e) => setDraft((d) => ({ ...d, mfa: e.target.checked }))}
              className="w-4.5 h-4.5"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-3 border-t border-[#f0f1f5] mb-5">
            <div>
              <div className="text-[13px] font-semibold">Compte actif</div>
              <div className="text-[11.5px] text-muted mt-0.5">Un compte suspendu ne peut plus se connecter.</div>
            </div>
            <input
              type="checkbox"
              checked={draft.active}
              onChange={(e) => setDraft((d) => ({ ...d, active: e.target.checked }))}
              className="w-4.5 h-4.5"
            />
          </label>

          <button
            onClick={saveDraft}
            className="w-full py-3 border-none bg-navy text-white rounded-[10px] font-bold text-[13px] cursor-pointer shadow-[0_4px_14px_-4px_rgba(31,42,107,.45)]"
          >
            {isCreating ? 'Créer le profil' : 'Enregistrer les modifications'}
          </button>

          {!isCreating && selected && (
            <>
              <div className="h-px bg-[#f0f1f5] my-5" />

              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <div className="text-[13px] font-semibold">Mot de passe</div>
                  {resetSentAt[selected.id] && (
                    <div className="text-[11.5px] text-green mt-0.5">Lien envoyé le {resetSentAt[selected.id]}</div>
                  )}
                </div>
                <button
                  onClick={() => sendReset(selected.id)}
                  className="px-3.5 py-2 border border-[#d6dae6] bg-white rounded-lg font-semibold text-[12.5px] cursor-pointer"
                >
                  Réinitialiser
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 mb-5">
                <div className="text-[13px] font-semibold">{selected.active ? 'Suspendre ce compte' : 'Réactiver ce compte'}</div>
                <button
                  onClick={() => toggleActive(selected.id)}
                  className="px-3.5 py-2 border border-[#d6dae6] bg-white rounded-lg font-semibold text-[12.5px] cursor-pointer"
                >
                  {selected.active ? 'Suspendre' : 'Réactiver'}
                </button>
              </div>

              {!confirmDelete ? (
                <button
                  onClick={() => setConfirmDelete(true)}
                  className="w-full py-2.5 border border-red text-red bg-white rounded-[10px] font-bold text-[13px] cursor-pointer"
                >
                  Supprimer le profil
                </button>
              ) : (
                <div className="flex gap-2.5">
                  <button
                    onClick={() => setConfirmDelete(false)}
                    className="flex-1 py-2.5 border border-[#d6dae6] bg-white rounded-[10px] font-semibold text-[13px] cursor-pointer"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={() => deleteProfile(selected.id)}
                    className="flex-1 py-2.5 border-none bg-red text-white rounded-[10px] font-bold text-[13px] cursor-pointer"
                  >
                    Confirmer la suppression
                  </button>
                </div>
              )}
            </>
          )}
        </Card>
      </Drawer>
    </div>
  )
}
