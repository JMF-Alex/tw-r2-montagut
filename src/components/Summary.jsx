import CompatibilityAlerts from './CompatibilityAlerts'
import { formatPrice } from '../utils/format'
import { VAT_RATE } from '../utils/pricing'

function Summary({ rows, totals, compatibility, onReset }) {
  const selectedCount = rows.filter((row) => row.item).length

  return (
    <aside id="summary" className="scroll-mt-4 rounded-xl bg-white p-5 shadow-sm lg:sticky lg:top-6">
      <div className="flex items-baseline justify-between">
        <h2 className="text-lg font-semibold">Summary</h2>
        <span className="text-sm text-slate-500">
          {selectedCount} of {rows.length} parts
        </span>
      </div>

      <ul className="mt-4 divide-y divide-slate-100">
        {rows.map(({ category, item }) => (
          <li key={category.id} className="flex items-start justify-between gap-3 py-2 text-sm">
            <div className="min-w-0">
              <p className="text-xs uppercase tracking-wide text-slate-400">{category.label}</p>
              <p className={item ? 'font-medium text-slate-800' : 'italic text-slate-400'}>
                {item ? item.name : 'Not selected'}
              </p>
            </div>
            {item && (
              <span className="shrink-0 font-medium text-slate-700">{formatPrice(item.price)}</span>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-3 text-xs text-slate-500">
        Estimated consumption:{' '}
        <span className="font-semibold">{compatibility.estimatedPower} W</span>
      </p>

      <div className="mt-3">
        <CompatibilityAlerts issues={compatibility.issues} />
      </div>

      <dl className="mt-4 space-y-1 border-t border-slate-200 pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-500">Subtotal</dt>
          <dd className="font-medium">{formatPrice(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">VAT ({Math.round(VAT_RATE * 100)}%)</dt>
          <dd className="font-medium">{formatPrice(totals.vat)}</dd>
        </div>
        <div className="flex justify-between pt-2 text-base">
          <dt className="font-semibold">Total</dt>
          <dd className="font-bold text-indigo-700">{formatPrice(totals.total)}</dd>
        </div>
      </dl>

      <button
        type="button"
        onClick={onReset}
        disabled={selectedCount === 0}
        className="mt-5 w-full rounded-md border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300 disabled:hover:bg-transparent"
      >
        Reset configuration
      </button>
    </aside>
  )
}

export default Summary
