import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../ui/Icon.jsx'

export default function Sidebar({ groupLabel, items, footer, topExtra }) {
  return (
    <aside className="w-64 shrink-0 bg-white border-r border-border flex flex-col overflow-y-auto p-3 shadow-[1px_0_3px_rgba(16,24,64,.04)] relative z-10">
      <div className="px-2.5 pt-1.5 pb-3 text-[11px] font-bold tracking-wide uppercase text-faint">
        {groupLabel}
      </div>
      {topExtra}
      <nav className="flex flex-col gap-0.5">
        {items.map((item) => (
          <NavLink key={item.to} to={item.to} className="relative">
            {({ isActive }) => (
              <div className="relative flex items-center gap-3 w-full h-10 px-3 rounded-[10px] cursor-pointer">
                {isActive && (
                  <motion.div
                    layoutId="nav-active-indicator"
                    className="absolute inset-0 bg-navy-light rounded-[10px]"
                    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                  />
                )}
                <span className={`relative z-10 flex items-center gap-3 flex-1 ${isActive ? 'text-navy' : 'text-[#4a5266]'}`}>
                  <Icon name={item.icon} size={19} className="w-5 shrink-0" />
                  <span className="flex-1 text-left text-[13.5px] font-semibold">{item.label}</span>
                  {item.badge && (
                    <span className="min-w-5 h-5 flex items-center justify-center rounded-full bg-orange text-white text-[11px] font-bold px-1.5">
                      {item.badge}
                    </span>
                  )}
                </span>
              </div>
            )}
          </NavLink>
        ))}
      </nav>
      <div className="flex-1" />
      {footer}
    </aside>
  )
}
