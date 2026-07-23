export default function Pagination({ page, pageCount, onChange }) {
  if (pageCount <= 1) return null
  return (
    <div className="flex items-center justify-between px-5 py-3.5 border-t border-[#f0f1f5]">
      <span className="text-[12px] text-muted">Page {page} sur {pageCount}</span>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onChange(page - 1)}
          disabled={page === 1}
          className="px-3.5 py-1.5 border border-[#d6dae6] bg-white rounded-lg font-semibold text-[12.5px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-navy"
        >
          ← Précédent
        </button>
        <button
          onClick={() => onChange(page + 1)}
          disabled={page === pageCount}
          className="px-3.5 py-1.5 border border-[#d6dae6] bg-white rounded-lg font-semibold text-[12.5px] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:border-navy"
        >
          Suivant →
        </button>
      </div>
    </div>
  )
}
