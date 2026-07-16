import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon.jsx'

export default function Drawer({ open, onClose, width = 600, children }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 bg-[rgba(15,20,45,.45)] z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed top-0 right-0 h-screen bg-[#f7f8fb] z-51 shadow-[-12px_0_40px_rgba(16,24,64,.18)] overflow-y-auto p-6.5"
            style={{ width, maxWidth: '92vw' }}
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-end mb-2">
              <button
                onClick={onClose}
                className="w-8.5 h-8.5 border border-border bg-white rounded-[9px] cursor-pointer flex items-center justify-center"
              >
                <Icon name="X" size={16} />
              </button>
            </div>
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
