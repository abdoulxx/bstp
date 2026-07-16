export default function Badge({ children, color, bg, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11.5px] font-bold ${className}`}
      style={{ color, background: bg }}
    >
      {children}
    </span>
  )
}
