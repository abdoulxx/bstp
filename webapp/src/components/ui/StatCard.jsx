import Card from './Card.jsx'
import CountUp from './CountUp.jsx'
import Icon from './Icon.jsx'

export default function StatCard({ icon, iconBg, iconColor, label, value, sub, subColor, onClick, chart, locked, onUnlock }) {
  return (
    <Card
      className={`p-4.5 relative overflow-hidden h-full flex flex-col ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2">
        {icon && (
          <div
            className="w-8 h-8 rounded-[9px] flex items-center justify-center mb-3"
            style={{ background: iconBg, color: iconColor }}
          >
            <Icon name={icon} size={16} />
          </div>
        )}
        {chart}
      </div>
      <div className="text-xs text-muted font-semibold mb-2">{label}</div>
      <div className="font-heading text-[26px] font-extrabold tracking-tight tabular-nums">
        <CountUp value={value} />
      </div>
      {sub && (
        <div className="text-[11.5px] mt-1" style={{ color: subColor || '#9aa1b4' }}>
          {sub}
        </div>
      )}
      {locked && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[rgba(255,247,238,.88)] backdrop-blur-[4px]">
          <span className="flex items-center gap-1.5 text-[11px] font-bold text-orange uppercase tracking-wide">
            <Icon name="LockSimple" size={13} /> Platinium
          </span>
          <button
            onClick={onUnlock}
            className="px-3.5 py-1.5 rounded-lg bg-orange text-white font-bold text-[11.5px] cursor-pointer"
          >
            Débloquer
          </button>
        </div>
      )}
    </Card>
  )
}
