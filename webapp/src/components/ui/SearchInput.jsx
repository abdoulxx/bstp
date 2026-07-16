import Icon from './Icon.jsx'

export default function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="flex-1 min-w-[220px] flex items-center gap-2.5 bg-white border border-border rounded-[10px] px-3.5 py-2.5">
      <Icon name="MagnifyingGlass" size={16} color="#9aa1b4" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="flex-1 border-none outline-none bg-transparent text-[13.5px]"
      />
    </div>
  )
}
