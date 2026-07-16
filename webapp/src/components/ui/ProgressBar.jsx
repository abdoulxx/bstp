import { motion } from 'framer-motion'

export default function ProgressBar({ pct, color = 'linear-gradient(90deg,#1f2a6b,#3a4bb0)', height = 10 }) {
  return (
    <div className="rounded-full bg-[#eef0f4] overflow-hidden" style={{ height }}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: color }}
        initial={{ width: 0 }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  )
}
