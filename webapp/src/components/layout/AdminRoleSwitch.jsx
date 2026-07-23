import { useAdminData } from '../../context/AdminDataContext.jsx'

export default function AdminRoleSwitch() {
  const { adminProfile, updateAdminProfile } = useAdminData()
  const isAgent = adminProfile.role === 'Agent terrain'

  const setRole = (role) => {
    if (adminProfile.role !== role) updateAdminProfile({ role })
  }

  return (
    <div className="mx-2.5 mb-3 flex bg-panel border border-border rounded-[10px] p-[3px]">
      <button
        onClick={() => setRole('Administrateur fonctionnel')}
        className={`flex-1 py-1.5 rounded-lg text-[12px] font-bold cursor-pointer transition-colors ${!isAgent ? 'bg-navy text-white' : 'text-muted'}`}
      >
        Vue Admin
      </button>
      <button
        onClick={() => setRole('Agent terrain')}
        className={`flex-1 py-1.5 rounded-lg text-[12px] font-bold cursor-pointer transition-colors ${isAgent ? 'bg-navy text-white' : 'text-muted'}`}
      >
        Vue Agent
      </button>
    </div>
  )
}
