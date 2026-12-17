import { formatPrice } from '../utils/format'

function MobileTotalBar({ total, selectedCount, partCount }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur lg:hidden">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">
            {selectedCount} of {partCount} parts · total with VAT
          </p>
          <p className="text-lg font-bold text-indigo-700">{formatPrice(total)}</p>
        </div>
        <a
          href="#summary"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          View summary
        </a>
      </div>
    </div>
  )
}

export default MobileTotalBar
