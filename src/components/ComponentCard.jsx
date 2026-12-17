import { formatPrice } from '../utils/format'

function ComponentCard({ item, selected, onSelect }) {
  const cardStyles = selected
    ? 'border-indigo-500 ring-2 ring-indigo-200 shadow-md'
    : 'border-slate-200 hover:border-indigo-300 hover:shadow-md'

  const buttonStyles = selected
    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
    : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'

  return (
    <article
      className={`flex flex-col rounded-lg border bg-white p-4 transition ${cardStyles}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold leading-tight">{item.name}</h3>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-sm font-semibold text-indigo-700">
          {formatPrice(item.price)}
        </span>
      </div>
      <dl className="mt-3 flex-1 space-y-1 text-sm">
        {Object.entries(item.specs).map(([label, value]) => (
          <div key={label} className="flex justify-between gap-2">
            <dt className="text-slate-500">{label}</dt>
            <dd className="text-right font-medium text-slate-700">{value}</dd>
          </div>
        ))}
      </dl>
      <button
        type="button"
        aria-pressed={selected}
        onClick={() => onSelect(item.id)}
        className={`mt-4 w-full rounded-md px-3 py-2 text-sm font-semibold transition ${buttonStyles}`}
      >
        {selected ? 'Selected' : 'Select'}
      </button>
    </article>
  )
}

export default ComponentCard
