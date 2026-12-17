import { formatPrice } from '../utils/format'

function ComponentCard({ item }) {
  return (
    <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-300 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold leading-tight">{item.name}</h3>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-sm font-semibold text-indigo-700">
          {formatPrice(item.price)}
        </span>
      </div>
      <dl className="mt-3 space-y-1 text-sm">
        {Object.entries(item.specs).map(([label, value]) => (
          <div key={label} className="flex justify-between gap-2">
            <dt className="text-slate-500">{label}</dt>
            <dd className="text-right font-medium text-slate-700">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

export default ComponentCard
