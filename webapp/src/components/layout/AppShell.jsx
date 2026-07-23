import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import TopBar from './TopBar.jsx'
import Sidebar from './Sidebar.jsx'
import Icon from '../ui/Icon.jsx'
import AdminRoleSwitch from './AdminRoleSwitch.jsx'
import { entNav, admNav, admNavAgent } from '../../lib/nav.js'

export default function AppShell({ space, userName, userRole, onLogout }) {
  const location = useLocation()
  const items = space === 'entreprise' ? entNav : (userRole === 'Agent terrain' ? admNavAgent : admNav)

  const footer = (
    <div className="m-2 mt-3 p-3 rounded-xl bg-panel border border-border flex items-center gap-2.5">
      <div className="flex-1 min-w-0">
        <div className="text-[13px] font-bold leading-tight truncate">{userName}</div>
        <div className="text-[11px] text-muted mt-0.5 truncate">{userRole}</div>
      </div>
      <button
        onClick={onLogout}
        title="Déconnexion"
        className="w-7.5 h-7.5 shrink-0 rounded-lg border border-border bg-white flex items-center justify-center cursor-pointer hover:bg-orange-light hover:border-orange"
      >
        <Icon name="SignOut" size={15} color="#4a5266" />
      </button>
    </div>
  )

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <TopBar />
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          groupLabel={space === 'entreprise' ? 'Espace Entreprise' : 'Administration BSTP-CI'}
          items={items}
          footer={footer}
          topExtra={space === 'admin' ? <AdminRoleSwitch /> : null}
        />
        <main className="flex-1 overflow-y-auto bg-bg">
          <div className="mx-auto px-10 pt-7 pb-15" style={{ maxWidth: 1520 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
