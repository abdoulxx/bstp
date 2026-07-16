export default function FilterPills({ options, value, onChange }) {
  return (
    <div className="flex bg-panel border border-border rounded-[10px] p-[3px]">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-3.5 py-1.5 rounded-lg text-[12.5px] font-bold cursor-pointer transition-colors ${
            value === opt ? 'bg-navy text-white' : 'text-muted bg-transparent'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}
